import sys, subprocess, json, numpy as np
vid, plan = sys.argv[1], sys.argv[2]
w, h = 270, 480
raw = subprocess.run(['ffmpeg','-v','error','-i',vid,'-vf',f'scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
F = np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(np.float32)
win = np.outer(np.hanning(h),np.hanning(w))
def shift(a,b):
    A=np.fft.fft2((a-a.mean())*win); B=np.fft.fft2((b-b.mean())*win)
    R=A*np.conj(B); R/=np.abs(R)+1e-9; r=np.fft.ifft2(R).real
    y,x=np.unravel_index(np.argmax(r),r.shape)
    # sub-pixel parabola
    def sp(c,m,p): d=(m-2*c+p); return 0 if d==0 else 0.5*(m-p)/d
    yy=y+sp(r[y,x],r[(y-1)%h,x],r[(y+1)%h,x]); xx=x+sp(r[y,x],r[y,(x-1)%w],r[y,(x+1)%w])
    if yy>h/2: yy-=h
    if xx>w/2: xx-=w
    return xx,yy
S=np.array([shift(F[i+1],F[i]) for i in range(len(F)-1)])*4   # بكسل بمقياس 1080
d=json.load(open(plan,encoding='utf8')); t=0; fps=30
print(f"{'shot':22s} {'from':>6s}  jitter(px)  max-step(px)")
for s in d['plan']:
    a=int(round(t*fps))+1; b=int(round((t+s['dur'])*fps))-1; t+=s['dur']
    seg=S[a:b]
    if len(seg)<5: continue
    k=np.ones(5)/5
    sm=np.stack([np.convolve(seg[:,i],k,mode='same') for i in range(2)],1)
    jit=np.sqrt(((seg-sm)[2:-2]**2).sum(1).mean())
    print(f"{s['name']:22s} {t-s['dur']:6.2f}  {jit:9.2f}  {np.abs(seg).max():10.1f}")
