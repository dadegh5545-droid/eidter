"""يطلّع صورة المقال الرئيسية (og:image) وتاريخ النشر، وينزّل الصورة بأعلى دقة متاحة.
python -I og_image.py <html_dir> <img_dir> key=url ..."""
import sys, os, re, urllib.request, html as H, time
hd, idir = sys.argv[1], sys.argv[2]; os.makedirs(hd, exist_ok=True); os.makedirs(idir, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept-Language': 'en'}
def fetch(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r: return r.read()
def meta(s, prop):
    m = re.search(r'<meta[^>]+(?:property|name)=["\']' + re.escape(prop) + r'["\'][^>]+content=["\']([^"\']+)', s) or re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']' + re.escape(prop) + r'["\']', s)
    return H.unescape(m.group(1)) if m else ''
def hi(u):
    u = re.sub(r'/(\d{3,4})x(\d{3,4})/', '/1600x900/', u) if '365dm.com' in u else u
    if 'espncdn.com' in u: u = re.sub(r'([?&])w=\d+', r'\1w=1920', u) if 'w=' in u else u
    if 'assets.goal.com' in u: u = re.sub(r'\?.*$', '', u) + '?auto=webp&format=pjpg&width=1920&quality=90'
    return u
for arg in sys.argv[3:]:
    k, u = arg.split('=', 1)
    try:
        s = fetch(u).decode('utf-8', 'replace'); open(os.path.join(hd, k + '.html'), 'w', encoding='utf-8').write(s)
        img = meta(s, 'og:image'); pub = meta(s, 'article:published_time') or meta(s, 'datePublished') or (re.search(r'"datePublished"\s*:\s*"([^"]+)"', s) or [None, ''])[1]
        alt = meta(s, 'og:image:alt')
        if not img: print('✗', k, 'no og:image'); continue
        url = hi(img); data = fetch(url)
        ext = '.webp' if data[:4] == b'RIFF' else '.png' if data[:4] == b'\x89PNG' else '.jpg'
        open(os.path.join(idir, k + ext), 'wb').write(data)
        print(f'✓ {k:<14} {pub[:10]:<11} {len(data)//1024:>5}KB  {url[:90]}  | {alt[:70]}')
    except Exception as e: print('✗', k, type(e).__name__, str(e)[:80])
    time.sleep(1.5)
