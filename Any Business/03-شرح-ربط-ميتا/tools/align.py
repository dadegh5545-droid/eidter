import json,re,difflib,sys
CANON=[
("intro","تبي تنشر على فيسبوك وإنستغرام من مكان واحد؟ في هذا الفيديو بنربط حسابات ميتا مع Any Business، خطوة بخطوة."),
("h1","واحد، أنشئ تطبيق في ميتا."),
("s1","أول شي، ادخل على ميتا للمطوّرين واضغط إنشاء تطبيق. اكتب اسم التطبيق وإيميل التواصل، واختار حالات الاستخدام: الإعلانات، والعملاء المحتملين، وواتساب، وإنستغرام."),
("h2","اثنان، إعدادات التطبيق."),
("s2","من إعدادات التطبيق الأساسية، حط رابط سياسة الخصوصية، ورابط حذف البيانات من موقعك، واحفظ التغييرات."),
("h3","ثلاثة، أضف مستخدم نظام."),
("s3","الحين افتح إعدادات حافظة الأعمال، ومن مستخدمي النظام اضغط إضافة. وافق على سياسة عدم التمييز، واكتب اسم المستخدم، واختار صلاحية Admin. وإذا رفضت ميتا الاسم، جرّب اسم ثاني."),
("h4","أربعة، عيّن الأصول."),
("s4","بعدها اضغط تعيين الأصول، واختار صفحة الفيسبوك، والحساب الإعلاني، والتطبيق، وحساب إنستغرام، وحساب واتساب، وأعطه التحكم الكامل."),
("h5","خمسة، أنشئ الرمز."),
("s5","اضغط إنشاء رمز، واختار تطبيقك، وحدد مدة الرمز. بعدين اختار الصلاحيات: إدارة النشاط التجاري، والصفحات، وإنستغرام، وواتساب. وانسخ الرمز."),
("h6","ستة، اربط في Any Business."),
("s6","ارجع لـ Any Business، ومن التسويق افتح ربط ميتا. الصق رمز مستخدم النظام، واكتب معرّف التطبيق وسر التطبيق، ومعرّف النشاط التجاري. وبعدها يطلع لك: متصل."),
("h7","سبعة، أنشئ البيكسل."),
("s7","عشان تعرف مين يزور موقعك، أنشئ بيكسل: من مجموعات البيانات ووحدات البيكسل اضغط إضافة، اكتب الاسم، وعيّنه لمستخدم النظام."),
("h8","ثمانية، صفحة موقعي."),
("s8","وفي صفحة موقعي، حط رابط موقعك ومعرّف البيكسل، واضغط حفظ. وAny Business يقول لك إذا كود البيكسل مركّب في موقعك ولا لا."),
("h9","تسعة، انشر."),
("s9","وخلاص! اختار أي صورة من مكتبتك، واضغط انشر هذا، وحدد وين تنشرها: فيسبوك أو إنستغرام، منشور أو قصة. منشور واحد على كل حساباتك."),
("h10","عشرة، البرومبتات الجاهزة."),
("s10","انسخ البرومبت من الدليل، وبدّل كل خانة بين القوسين ببيانات العميل: المستودع، ورابط الموقع، ورقم البيكسل. وبعدين عطه Claude Code، وهو يفتح Draft PR، وإنت تدمجه. وبعد الدمج، Any Business يتأكد إن البيكسل مركّب في موقعك."),
("out","Any Business. اربط حساباتك، وانشر من مكان واحد."),
]
VO_OFF=0.4  # voice_v2.wav مركّب ومقصوص مسبقًا
def vt(t):  # voice_v2 time -> video time
    return VO_OFF+t
def norm(w):
    w=w.lower(); w=re.sub(r'[ً-ْـ]','',w); w=re.sub(r'[،,.\?؟:!؛"«»]','',w)
    w=w.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ة','ه').replace('ى','ي')
    w=w.replace('بيكسل','بكسل').replace('لـ','ل')
    return w
toks=[]
for sec,txt in CANON:
    for w in txt.split(): toks.append({'w':w,'sec':sec})
d=json.load(open('words_v2.json',encoding='utf-8'))
W=[(s['offsets']['from']/1000,s['offsets']['to']/1000,s['text'].strip()) for s in d['transcription'] if s['text'].strip()]
# drop spoken section labels
W=[x for x in W if norm(x[2]) not in ('لمقدمه','المقدمه','الختام')]
a=[norm(t['w']) for t in toks]; b=[norm(x[2]) for x in W]
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
        for k in range(i2-i1): toks[i1+k]['s'],toks[i1+k]['e']=W[j1+k][0],W[j1+k][1]; toks[i1+k]['m']=tag
    elif tag=='replace':
        s,e=W[j1][0],W[j2-1][1]; n=i2-i1
        for k in range(n): toks[i1+k]['s']=s+(e-s)*k/n; toks[i1+k]['e']=s+(e-s)*(k+1)/n; toks[i1+k]['m']='spread'
        print('SPREAD',[t['w'] for t in toks[i1:i2]],'<-',[x[2] for x in W[j1:j2]])
    elif tag=='delete': print('MISSING',[t['w'] for t in toks[i1:i2]])
    elif tag=='insert': print('EXTRA whisper',[x[2] for x in W[j1:j2]])
# fill missing by interpolation
i=0
while i<len(toks):
    if 's' in toks[i]: i+=1; continue
    j=i
    while j<len(toks) and 's' not in toks[j]: j+=1
    p=toks[i-1]['e'] if i>0 else 0
    q=toks[j]['s'] if j<len(toks) else p+0.4*(j-i)
    if q-p<0.2*(j-i): p=max(0,q-0.35*(j-i))   # ضيق: خذ مساحة قبل الكلمة اللي بعدها
    n=j-i
    for k in range(n): toks[i+k]['s']=p+(q-p)*k/n; toks[i+k]['e']=p+(q-p)*(k+1)/n; toks[i+k]['m']='interp'
    i=j
# whisper word ends often run into pauses; clamp e to next start
for i in range(len(toks)-1): toks[i]['e']=min(toks[i]['e'],toks[i+1]['s'])
for t in toks: t['vs']=round(vt(t['s']),3); t['ve']=round(vt(t['e']),3)
json.dump(toks,open('caps_words.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
nonexact=[(t['w'],t['m']) for t in toks if t['m']!='equal']
print('tokens',len(toks),'whisper',len(W),'non-exact',len(nonexact)); print(nonexact)
for sec in ('intro','h1','h2','h3','h4','h5','h6','h7','h8','h9','h10','out'):
    t=next(x for x in toks if x['sec']==sec); print(sec, t['w'], t['vs'])
print('last', toks[-1]['w'], toks[-1]['ve'])
