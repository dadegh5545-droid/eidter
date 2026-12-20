"""ينزّل ملفات كومنز بالعنوان (بعرض 2000) ويكتب CREDITS.txt. python commons_get.py <out> key=File:Title ..."""
import sys, json, urllib.parse, urllib.request, re, os, time
API = 'https://commons.wikimedia.org/w/api.php'; UA = {'User-Agent': 'video-tools/1.0 (commons-get)'}
out = sys.argv[1]; os.makedirs(out, exist_ok=True); cred = []
for arg in sys.argv[2:]:
    key, title = arg.split('=', 1)
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 2000})
    for k in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(API + '?' + q, headers=UA), timeout=40) as r: d = json.load(r); break
        except Exception as e: time.sleep(6 * (k + 1))
    p = list(d['query']['pages'].values())[0]; ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
    url = ii.get('thumburl') or ii['url']; ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or '.jpg'
    dst = os.path.join(out, key + ext)
    for k in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r, open(dst, 'wb') as f: f.write(r.read()); break
        except Exception as e: time.sleep(6 * (k + 1))
    clean = lambda s: re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', s or '')).strip()
    line = f"{key}: {title} — {clean(md.get('Artist', {}).get('value'))} — {clean(md.get('LicenseShortName', {}).get('value'))} — {clean(md.get('DateTimeOriginal', {}).get('value'))[:20]}"
    cred.append(line); print('✓', line); time.sleep(2)
open(os.path.join(out, 'CREDITS.txt'), 'a', encoding='utf-8').write('\n'.join(cred) + '\n')
