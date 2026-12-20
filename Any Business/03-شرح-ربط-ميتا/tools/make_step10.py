# شاشات الخطوة 10: صفحات البرومبتات من الدليل (PDF) + شاشتين Claude Code — كلها 3840x2160 (CSS 1920x1080 ×2)
import fitz, os, json, subprocess
from PIL import Image, ImageDraw, ImageFilter
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HQ=os.path.join(ROOT,'work','hq')
PDF=r'C:/Users/DELL/Downloads/دليل-ربط-ميتا-Any-Business.pdf'
d=fitz.open(PDF)
def canvas_from(page, clip, zoom, off, name):
    pix=d[page].get_pixmap(matrix=fitz.Matrix(zoom,zoom), clip=fitz.Rect(*clip), alpha=False)
    im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
    cv=Image.new('RGB',(3840,2160),(233,238,240))
    sh=Image.new('RGBA',(im.width+80,im.height+80),(0,0,0,0)); ImageDraw.Draw(sh).rectangle((40,40,im.width+40,im.height+40),fill=(0,0,0,60))
    sh=sh.filter(ImageFilter.GaussianBlur(22)); cv.paste(sh,(off[0]-40,off[1]-30),sh)
    cv.paste(im,off); cv.save(os.path.join(HQ,name+'.png')); return im.size
# table (page 22): clip y 30..365, x 30..565
z1=2000/335; s1=canvas_from(21,(30,30,565,365),z1,(int((3840-535*z1)/2),80),'pdf_table')
# prompt 2 (page 23): clip y 195..436
z2=3600/535; s2=canvas_from(22,(30,195,565,436),z2,(120,int((2160-241*z2)/2)),'pdf_prompt')
print('pdf canvases',s1,s2)
