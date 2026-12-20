import json,os,re
from PIL import Image, ImageFilter, ImageDraw
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=json.load(open(os.path.join(ROOT,'work','caps_words.json'),encoding='utf-8'))
T=lambda i: W[i]['vs']
FULL=[0,100,1920,880]
# (anchor word idx, frame, focus rect, spot rect or None)
SH=[
 (19,'d_apps',[150,40,1550,700],None),(30,'d_apps',[100,40,1000,460],[205,85,110,45]),
 (33,'d_create_name',[420,150,1080,380],[460,258,985,46]),(36,'d_create_name',[420,150,1080,380],[460,370,985,40]),
 (38,'d_uc_ads',[440,180,1000,700],None),(41,'d_uc_ads',[440,180,1000,700],[480,255,750,70]),
 (42,'d_uc_leads',[440,200,1000,640],[480,420,750,85]),(44,'d_uc_wa',[440,300,1000,620],[480,732,750,85]),
 (45,'d_usecases_app',[100,200,1500,650],[155,450,1295,100]),
 (46,'d_basic',[60,30,1500,700],None),(54,'d_basic',[300,250,1200,450],[810,362,632,60]),
 (57,'d_basic',[300,250,1200,450],[810,472,632,60]),(62,'d_basic',[300,250,1200,450],[810,362,632,170]),
 (64,'b_sys_top',[0,40,1920,880],None),(74,'b_sys_top',[700,40,1220,700],[1505,258,315,45]),
 (76,'b_sys_top',[0,40,1300,640],[38,95,100,42]),
 (78,'b_add0',[600,180,700,420],None),(83,'b_add_name',[600,180,700,420],[740,340,425,52]),
 (86,'b_add_roledd',[600,180,700,420],[740,436,425,125]),(88,'b_add_admin',[600,180,700,420],[740,436,425,48]),
 (89,'b_add_name',[600,180,700,420],[740,340,425,52]),(95,'b_sys',[700,100,1220,600],[1240,170,250,75]),
 (96,'b_sys',[0,40,1920,880],None),(100,'b_menu',[300,120,1250,500],[490,272,120,36]),
 (104,'b_assign_pages',[480,170,960,620],[928,350,268,56]),(106,'b_assign_ads',[480,170,960,620],[928,350,268,56]),
 (108,'b_assign_apps',[480,170,960,620],[928,350,268,56]),(110,'b_assign_ig',[480,170,960,620],[928,350,268,56]),
 (112,'b_assign_wa',[480,170,960,620],[928,350,268,56]),(113,'b_sys_full',[700,150,1150,850],[1180,430,300,560]),
 (116,'b_sys',[0,40,1920,880],None),(119,'b_sys',[400,100,1100,500],[695,178,95,48]),
 (122,'b_tok_app',[520,150,880,640],[562,240,580,48]),(124,'b_tok_exp',[520,150,880,640],[960,255,185,75]),
 (128,'b_tok_perm_bm2',[520,150,880,700],[565,495,570,110]),(133,'b_tok_perm_pg2',[520,150,880,700],[565,500,570,280]),
 (134,'b_tok_perm_ig2',[520,150,880,700],[565,505,570,200]),(135,'b_tok_perm_bm2',[520,150,880,700],[565,572,570,35]),
 (136,'b_tok_perm_ig2',[520,150,880,700],[560,720,95,45]),
 (138,'a_meta_top',[300,40,1300,700],None),(147,'a_meta_top',[300,40,1300,560],[565,115,760,200]),
 (151,'a_meta_top',[300,40,1300,560],[1100,135,240,40]),(154,'a_meta_form2',[300,500,1300,560],[630,990,700,70]),
 (159,'a_meta_form2',[300,200,1300,560],[630,365,700,70]),
 (163,'b_ds',[0,40,1920,880],None),(173,'b_ds',[600,40,1320,600],[1170,88,320,45]),(178,'b_ds',[0,40,1300,600],[38,95,100,42]),
 (180,'b_ds_add',[560,150,780,620],[640,290,620,50]),(182,'b_assign_ds',[480,170,960,620],[928,350,268,56]),
 (185,'a_site',[200,40,1500,700],None),(188,'a_site',[200,40,1500,500],[280,120,1110,95]),
 (192,'a_mysite2',[300,300,1300,700],[400,405,1105,60]),(194,'a_mysite2',[300,450,1300,620],[400,658,1105,60]),
 (196,'a_mysite2',[300,500,1300,560],[400,868,1105,62]),(198,'a_mysite2',[300,300,1300,600],[400,488,1105,115]),
 (210,'a_media',[300,40,1400,700],None),(213,'a_media',[300,40,1400,700],[675,250,290,290]),
 (218,'a_item',[300,400,1300,700],[570,1005,780,65]),
 (221,'a_pub1',[400,100,1100,800],None),(224,'a_pub1',[400,100,1100,800],[605,155,700,300]),
 (226,'a_pub1',[400,100,1100,800],[605,480,700,315]),
]
# تغطيات يدوية إضافية (إحداثيات CSS 1920x1080) — فوق التغطيات التلقائية من json وقت التصوير
BLUR={'b_ds':[[1290,672,200,45]],'b_tok_perm_bm2':[[565,312,575,112]],'b_tok_perm_pg2':[[565,312,575,112]],'b_tok_perm_ig2':[[565,312,575,112]]}
OLD_STARTS={'intro':0,'h1':19,'s1':24,'h2':46,'s2':49,'h3':64,'s3':68,'h4':96,'s4':99,'h5':116,'s5':119,'h6':138,'s6':143,'h7':163,'s7':166,'h8':185,'s8':188,'h9':210,'s9':212,'out':235}
NEW_STARTS={}
for i,x in enumerate(W): NEW_STARTS.setdefault(x['sec'],i)
def remap(i):
    sec=max((k for k in OLD_STARTS if OLD_STARTS[k]<=i), key=lambda k: OLD_STARTS[k])
    return sec, i-OLD_STARTS[sec]
PERM_F=[520,420,880,400]
SH2=[]
for i,k,f,sp in SH:
    sec,off=remap(i)
    if sec in ('h6','s6'): continue
    if k in ('b_tok_perm_bm2','b_tok_perm_pg2','b_tok_perm_ig2'): f=PERM_F
    SH2.append((sec,off,k,f,sp))
SH2+=[
 ('h6',0,'a_mkt2',[0,40,1920,880],None),
 ('s6',4,'a_mkt2',[600,40,1320,600],[1695,160,220,66]),
 ('s6',6,'a_mkt2',[250,560,1300,520],[552,898,285,156]),
 ('s6',9,'a_meta_form2',[300,200,1300,560],[630,365,700,70]),
 ('s6',14,'a_meta_form2',[300,400,1300,560],[630,620,700,70]),
 ('s6',16,'a_meta_form2',[300,560,1300,500],[630,805,700,70]),
 ('s6',18,'a_meta_form2',[300,600,1300,480],[630,990,700,70]),
 ('s6',21,'a_meta_top',[300,40,1300,560],[565,115,760,200]),
 ('h10',0,'pdf_table',[0,0,1920,1080],None),
 ('s10',0,'pdf_prompt',[0,60,1920,960],[95,244,1730,680]),
 ('s10',4,'pdf_table',[150,300,1620,760],[1405,383,318,639]),
 ('s10',11,'pdf_table',[150,300,1620,760],[197,383,1525,81]),
 ('s10',12,'pdf_table',[150,300,1620,760],[197,464,1525,81]),
 ('s10',14,'pdf_table',[150,300,1620,760],[197,941,1525,81]),
 ('s10',17,'cc1',[40,60,1840,760],[66,326,1788,438]),
 ('s10',20,'cc2',[40,240,1840,700],None),
 ('s10',22,'cc2',[40,240,1840,700],[60,648,1700,150]),
 ('s10',24,'cc2',[40,240,1840,700],[60,755,1600,48]),
 ('s10',26,'a_mysite2',[300,300,1300,600],[400,488,1105,115]),
]
SH2.sort(key=lambda r: NEW_STARTS[r[0]]+r[1])
shots=[{'t':round(T(NEW_STARTS[sec]+off)-0.12,3),'k':k,'focus':f,'spot':sp} for sec,off,k,f,sp in SH2]
for a,b in zip(shots,shots[1:]): assert a['t']<b['t'],(a,b)
# steps
heads=[NEW_STARTS[h] for h in ('h1','h2','h3','h4','h5','h6','h7','h8','h9','h10')]
titles=['أنشئ تطبيق في ميتا','إعدادات التطبيق','أضف مستخدم نظام','عيّن الأصول','أنشئ الرمز','اربط في Any Business','أنشئ البيكسل','صفحة موقعي','انشر','البرومبتات الجاهزة']
steps=[{'n':n+1,'t':round(T(i)-0.15,3),'title':titles[n]} for n,i in enumerate(heads)]
OUT=round(T(NEW_STARTS['out'])-0.25,3)
# caption chunks: split on punctuation, max 8 words, never across sections
words=[{'w':x['w'],'s':x['vs'],'e':x['ve'],'sec':x['sec']} for x in W]
words[0]['s']=max(words[0]['s'],0.6)
# phrases split at punctuation (never across sections), long phrases halved, short ones merged (<=8 words)
phr=[];cur=[]
for i,x in enumerate(words):
    cur.append(i)
    if i+1==len(words) or words[i+1]['sec']!=x['sec'] or re.search(r'[،.:؟!]$',x['w']):
        phr.append(cur);cur=[]
sp=[]
for ph in phr:
    if len(ph)>9:
        mid=len(ph)//2
        cand=[k for k in range(max(2,mid-2),min(len(ph)-2,mid+3)) if words[ph[k]]['w'] in ('إذا','وين','عشان')]
        h=cand[0] if cand else (len(ph)+1)//2; sp+= [ph[:h],ph[h:]]
    else: sp.append(ph)
merged=[]
for ph in sp:
    if merged and words[ph[0]]['sec']==words[merged[-1][0]]['sec'] and (len(merged[-1])+len(ph)<=8 or (len(ph)<=2 and len(merged[-1])+len(ph)<=10)):
        merged[-1]=merged[-1]+ph
    else: merged.append(ph)
# forward-merge a leading tiny chunk (<=2 words) into the next one of the same section
fm=[];skip=False
for j,c in enumerate(merged):
    if skip: skip=False; continue
    if len(c)<=2 and j+1<len(merged) and words[c[0]]['sec']==words[merged[j+1][0]]['sec'] and len(c)+len(merged[j+1])<=10 and (not fm or words[fm[-1][0]]['sec']!=words[c[0]]['sec']):
        fm.append(c+merged[j+1]); skip=True
    else: fm.append(c)
merged=fm
caps=[]
for j,c in enumerate(merged):
    s=words[c[0]]['s']-0.08
    nxt=words[merged[j+1][0]]['s']-0.08 if j+1<len(merged) else words[c[-1]]['e']+0.6
    e=min(nxt, words[c[-1]]['e']+0.9)
    caps.append({'s':round(s,3),'e':round(e,3),'w':[{'w':words[i]['w'],'s':words[i]['s'],'e':words[i]['e']} for i in c]})
END=round(words[-1]['e']+2.2,2)
plan={'shots':shots,'steps':steps,'outro':OUT,'caps':caps,'end':END,'introEnd':steps[0]['t']}
dst=os.path.expanduser(r'~/AppData/Local/AIVideoEditor/studio/src/videos/AnyMetaTutorial/plan.json')
os.makedirs(os.path.dirname(dst),exist_ok=True)
json.dump(plan,open(dst,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
# blurred frames (HQ shots are 3840x2160 = CSS x2)
SAFE=os.path.join(ROOT,'work','hq_safe'); os.makedirs(SAFE,exist_ok=True)
for k in sorted({s['k'] for s in shots}):
    im=Image.open(os.path.join(ROOT,'work','hq',k+'.png')).convert('RGB')
    rects=[r[:4] for r in json.load(open(os.path.join(ROOT,'work','hq',k+'.json')))] if os.path.exists(os.path.join(ROOT,'work','hq',k+'.json')) else []
    rects+=BLUR.get(k,[])
    for x,y,w,h in rects:
        box=(int((x-6)*2),int((y-4)*2),int((x+w+6)*2),int((y+h+4)*2))
        box=(max(0,box[0]),max(0,box[1]),min(3840,box[2]),min(2160,box[3]))
        reg=im.crop(box).filter(ImageFilter.GaussianBlur(18))
        reg=Image.blend(reg,Image.new('RGB',reg.size,(205,210,214)),0.35); im.paste(reg,box)
    im.save(os.path.join(SAFE,k+'.jpg'),quality=93)
print('frames',len({s['k'] for s in shots}))
print('shots',len(shots),'caps',len(caps),'end',END,'outro',OUT)
print('longest caption chunk', max(len(c['w']) for c in caps))
