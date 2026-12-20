"""يدوّر أحدث صور ويكيميديا كومنز لكل اسم (رخص حرة)، ويرتبها بتاريخ التصوير.
python commons_recent.py "Pep Guardiola" [--n 40] [--min 2023]"""
import sys, json, urllib.parse, urllib.request, re
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'video-tools/1.0 (commons-recent)'}
def get(params):
    import time, urllib.error
    for k in range(6):
        try:
            req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(6 * (k + 1))
    raise SystemExit('429: Commons rate limit')
def search(q, n=40, mn=2023):
    d = get({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': f'{q} filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': n,
             'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1600})
    out = []
    for p in (d.get('query', {}).get('pages', {}) or {}).values():
        ii = (p.get('imageinfo') or [{}])[0]; md = ii.get('extmetadata', {})
        dt = (md.get('DateTimeOriginal', {}).get('value') or md.get('DateTime', {}).get('value') or '')
        y = re.search(r'(19|20)\d\d', re.sub('<[^>]+>', '', dt)); y = int(y.group(0)) if y else 0
        lic = re.sub('<[^>]+>', '', md.get('LicenseShortName', {}).get('value', ''))
        art = re.sub('<[^>]+>', '', md.get('Artist', {}).get('value', ''))[:40]
        if y >= mn and ii.get('width', 0) >= 1000:
            out.append((y, re.sub('<[^>]+>', '', dt)[:19], ii.get('width'), ii.get('height'), lic, art, p['title'], ii.get('thumburl') or ii.get('url')))
    return sorted(out, reverse=True)
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    q = sys.argv[1]; n = int(sys.argv[sys.argv.index('--n') + 1]) if '--n' in sys.argv else 40; mn = int(sys.argv[sys.argv.index('--min') + 1]) if '--min' in sys.argv else 2023
    rows = search(q, n, mn)
    print(f'== {q}: {len(rows)} نتيجة من {mn} وأحدث')
    for r in rows[:6]: print(f'  {r[1]:<19} {r[2]}x{r[3]:<5} {r[4]:<14} {r[5]:<28} {r[6][5:70]}')
