# Paints the portrait in coarse brush strokes on the stave: python3 code/studio/strokes.py [where to save]
# Starts from content/images/stamp-ink.png, which stamp.py makes from the photo (red: ink, green: outline), and from the stave of lines.cjs.
# Needs opencv-python-headless, numpy and Pillow. Strokes follow the shapes; the eyes and the mouth get a finer brush, otherwise the smile is lost.
import cv2,numpy as np,sys
from PIL import Image
L='content/images/lines/'; k=cv2.imread('content/images/stamp-ink.png'); out=sys.argv[1] if len(sys.argv)>1 else L+'stamp'; stave=L+'stave'; Wd=20; U=2
ink=k[...,2]; sil=k[...,1]
def parts(m,keep):   # without specks and pinholes
    m=(m>110).astype(np.uint8)
    for v in (1,0):
        n,lb,st,_=cv2.connectedComponentsWithStats((m==v).astype(np.uint8),connectivity=4)
        for i in range(1,n):
            if st[i,4]<keep: m[lb==i]=1-v
    return m
ink=parts(ink,150); sil=parts(cv2.morphologyEx(sil,cv2.MORPH_CLOSE,np.ones((9,9))),900)
def paint(mask,wmax,wmin,seed,grow,shades,eyes=True):
    rng=np.random.default_rng(seed); H,W=mask.shape
    f=cv2.GaussianBlur(mask.astype(np.float32),(0,0),2.5)
    D=cv2.distanceTransform(mask,cv2.DIST_L2,5)
    b=cv2.GaussianBlur(mask.astype(np.float32),(0,0),6); gx,gy=cv2.Sobel(b,5,1,0),cv2.Sobel(b,5,0,1)
    J=[cv2.GaussianBlur(x,(0,0),11) for x in (gx*gx,gx*gy,gy*gy)]
    th=.5*np.arctan2(2*J[1],J[0]-J[2])+np.pi/2
    c=np.zeros((H*U,W*U),np.float32); done=np.zeros((H,W),np.float32); lum=np.zeros((H*U,W*U),np.float32)
    ys,xs=np.nonzero(mask); order=rng.permutation(len(xs)); order=order[np.argsort(-np.minimum(D[ys[order],xs[order]],wmax/2).round())]
    for q in order:
        x0,y0=float(xs[q]),float(ys[q])
        if done[ys[q],xs[q]]>0: continue
        fine=eyes and (325<y0<415 and 450<x0<752 or 505<y0<612 and 522<x0<690); w=float(np.clip(2*D[ys[q],xs[q]]*(.9 if fine else 1.15)+(0 if fine else grow),4 if fine else wmin,9 if fine else wmax)); L=rng.uniform(3.5,7)*w
        P=[(x0,y0)]
        for s in (1,-1):
            x,y=x0,y0; a=th[int(y),int(x)]; d=np.array([np.cos(a),np.sin(a)])*s; l=0
            while l<L/2:
                x+=d[0]*2;y+=d[1]*2;l+=2
                xi,yi=int(round(x)),int(round(y))
                if not(0<=xi<W and 0<=yi<H) or f[yi,xi]<.5: break
                a=th[yi,xi]; e=np.array([np.cos(a),np.sin(a)]); e=e if e@d>0 else -e; d=.75*d+.25*e; d/=np.hypot(*d)
                P.append((x,y)) if s==1 else P.insert(0,(x,y))
        P=np.array(P)
        if len(P)<3: a=th[int(y0),int(x0)]; u=np.array([np.cos(a),np.sin(a)])*w*.35; P=np.array([P[0]-u,P[0],P[0]+u])
        T=np.gradient(P,axis=0); T/=np.hypot(T[:,0],T[:,1])[:,None]+1e-6; N=np.stack([-T[:,1],T[:,0]],1)
        cv2.polylines(done,[np.round(P).astype(np.int32)],False,1,max(1,int(w*.62)))
        n=max(4,int(w/2.6)); tone=rng.uniform(0,1)
        for j in range(n):
            o=(j/(n-1)-.5)*w*.9; t=int(rng.integers(0,1+max(1,int(len(P)*.14)))); e=len(P)-int(rng.integers(0,1+max(1,int(len(P)*.14))))
            Q=P[t:e]+N[t:e]*o
            if len(Q)<2: continue
            ext=(Q[-1]-Q[0])/(np.hypot(*(Q[-1]-Q[0]))+1e-6)*rng.uniform(0,0 if fine else w*.18); Q=np.vstack([Q[:1]-ext,Q,Q[-1:]+ext])
            p=[np.round(Q*U*8).astype(np.int32)]; th_=max(1,int(round(w/n*rng.uniform(1.15,1.75)*U)))
            cv2.polylines(c,p,False,1.,th_,cv2.LINE_AA,3); cv2.polylines(lum,p,False,float(np.clip(tone*.6+rng.uniform(0,.4),0,1)),th_,cv2.LINE_AA,3)
    c,lum=[cv2.resize(x,(W,H),interpolation=cv2.INTER_AREA) for x in (c,lum)]
    lum=lum/np.maximum(c,.01); A,B=[np.array(s,np.float32) for s in shades]
    return c,A+(B-A)*lum[...,None]
zone=cv2.GaussianBlur(cv2.dilate(sil,np.ones((27,27))).astype(np.float32),(0,0),1.5)
# on a dark page the light parts are painted, otherwise the face would look like a negative; the same strokes of ink are left out of them
dark_,dc=paint(ink,Wd,6,7,2,((64,0,112),(104,42,160)))
m=((sil>0)&(ink==0)).astype(np.uint8); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,9))); m[858:]=0
m=parts(m*255,300); m=(cv2.dilate(m,np.ones((9,9)))&sil)
light,lc=paint(m,Wd*1.3,9,7,0,((186,154,224),(224,204,245)),False)
light=light*(1-dark_)
for name,a,c in (('',dark_,dc),('-dark',light,lc)):
    s=np.asarray(Image.open(f'{stave}{name}.webp').convert('RGBA')).astype(np.float32); sa=s[...,3]/255*(1-np.clip(zone,0,1))
    A=a+sa*(1-a); C=(c*a[...,None]+s[...,:3]*(sa*(1-a))[...,None])/np.maximum(A,1e-4)[...,None]
    Image.fromarray(np.dstack([np.clip(C,0,255),np.clip(A,0,1)*255]).astype(np.uint8)).save(f'{out}{name}.webp',quality=88)
