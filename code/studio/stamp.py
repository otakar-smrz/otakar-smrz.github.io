# Turns a cut-out photo into the stamped portrait: python3 code/studio/stamp.py <photo with transparent background>
# Edges and dark areas become one ink (extended difference of Gaussians), then the print is worn and tilted.
# Needs opencv-python-headless, numpy and Pillow. Positions are fitted to the photo of 2026-12. Keep the photo out of this repository.
import cv2,numpy as np,sys
from PIL import Image
k=cv2.imread(sys.argv[1],cv2.IMREAD_UNCHANGED);k=cv2.resize(k,(1000,1000),interpolation=cv2.INTER_CUBIC)
al=k[...,3]/255.
g=cv2.cvtColor(k[...,:3],cv2.COLOR_BGR2GRAY)
g=np.where(al>.5,g,255).astype(np.uint8)
g=cv2.createCLAHE(2.0,(4,4)).apply(cv2.bilateralFilter(g,15,40,15)).astype(np.float32)/255
g=g*al+(1-al)
def xdog(s,p,eps,phi=12):
    a=cv2.GaussianBlur(g,(0,0),s);b=cv2.GaussianBlur(g,(0,0),s*1.6)
    d=(1+p)*a-p*b
    t=np.where(d>eps,1,1+np.tanh(phi*(d-eps)))
    t=cv2.GaussianBlur(t.astype(np.float32),(0,0),s*.7)
    return (t<.55).astype(np.float32)
yy,xx=np.mgrid[:1000,:1000].astype(np.float32)
m=xdog(5.5,8,.43)
fine=xdog(3.4,10,.40)
eye=((yy>335)&(yy<405)&(((xx>345)&(xx<490))|((xx>540)&(xx<680))))
m=np.where(eye,fine,m)
# outline of ears, beard and shoulders, where the photo is bright
al=cv2.GaussianBlur(al.astype(np.float32),(0,0),6)
wob=cv2.GaussianBlur(np.random.default_rng(2).normal(size=(1000,1000)).astype(np.float32),(0,0),30);wob/=wob.std()
rim=(al>.5)&(cv2.erode((al>.5).astype(np.uint8),cv2.getStructuringElement(2,(13,13)))==0)&(wob>-.75)&(yy<905)&(yy>300)
m=np.maximum(m,rim.astype(np.float32))
n,lb,st,_=cv2.connectedComponentsWithStats((m>.5).astype(np.uint8))
for i in range(1,n):
    if st[i,4]<170: m[lb==i]=0
# imperfect print
rng=np.random.default_rng(11)
def noise(s): a=cv2.GaussianBlur(rng.normal(size=(1000,1000)).astype(np.float32),(0,0),s); return a/a.std()
m=cv2.GaussianBlur(m.astype(np.float32),(0,0),3)+noise(3)*.05+noise(1.5)*.03
ink=(m>.5).astype(np.float32)
press=noise(75)*.5+(xx-520)/900*.5-(yy-450)/1500
wear=noise(2.2)*.75+noise(6)*.55+press*.75
ink*=1-(wear>1.75)
ink=cv2.GaussianBlur(ink,(0,0),.9)*np.clip(.95-.07*press+.03*noise(12),.78,1)
M=cv2.getRotationMatrix2D((500,500),3.5,.97)
ink=cv2.warpAffine(ink,M,(1000,1000),flags=cv2.INTER_CUBIC)
sil=cv2.warpAffine(al,M,(1000,1000)); sil=np.clip((sil-.45)/.1,0,1)
# join it with the stave, whose lines stop at the outline: python3 code/studio/stamp.py <photo> [indigo|golden]
def place(a):
    b=np.zeros((1000,1440),np.float32); b[60:938,158:1036]=cv2.resize(a,(878,878),interpolation=cv2.INTER_AREA); return b
P,Q=place(np.clip(ink,0,1)),place(sil)
stave=np.asarray(Image.open('content/images/lines/stave.webp').convert('RGBA')).astype(np.float32)[...,3]/255
stave=stave*(1-np.clip(cv2.GaussianBlur(cv2.dilate(Q,np.ones((15,15))),(0,0),2),0,1))
# on a dark page the light parts are printed, otherwise the face would look like a negative; the shoulders fray out
Y=np.mgrid[:1000,:1440][0]; streak=cv2.GaussianBlur(rng.normal(size=(1000,1440)).astype(np.float32),(0,0),sigmaX=60,sigmaY=3); streak/=streak.std()
light=np.clip(Q-P,0,1)*cv2.GaussianBlur((Y+streak*26<835).astype(np.float32),(0,0),1.2)
golden='golden' in sys.argv; out=sys.argv[3] if len(sys.argv)>3 else 'content/images/lines/stamp'
for name,face,cf,cl in (('',P,(242,148,0) if golden else (75,0,130),(75,0,130)),('-dark',light,(255,185,61) if golden else (203,176,234),(203,176,234))):
    a=np.maximum(face,stave)[...,None]; c=np.where((face>stave)[...,None],cf,cl)
    Image.fromarray(np.dstack([c,a*255]).astype(np.uint8)).save(f'{out}{name}.webp',quality=88)
