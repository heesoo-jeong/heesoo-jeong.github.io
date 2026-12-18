import numpy as np,sys,os
from PIL import Image,ImageFilter
from scipy import ndimage as ndi
B=np.load('/tmp/work/B.npy')
Bf=np.asarray(Image.fromarray(B.astype(np.float32)).resize((1920,1200),Image.BILINEAR))
yy=np.linspace(0,1,1200)[:,None]
def cut(name,out):
    I=np.asarray(Image.open(f'/home/user/heesoo-jeong.github.io/moly/orbit/{name}.webp').convert('RGB')).astype(np.float32)
    m=np.asarray(Image.open(f'/tmp/work/masks/{name}.png')).astype(np.float32)/255
    solid=ndi.binary_fill_holes(m>0.35)
    solid=ndi.binary_opening(solid,iterations=2)
    # soft edge: keep model's soft alpha at the border, full inside filled holes
    m2=np.clip((m-0.35)/0.5,0,1)
    a=np.where(solid,np.maximum(m2,ndi.binary_erosion(solid,iterations=4)*1.0),0)
    a=np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32)/255
    lum=I.mean(2)
    sh=np.clip((Bf-lum)/Bf-0.035,0,1)*1.9
    sh*=np.clip((yy-0.5)/0.08,0,1)            # only on the floor
    sh=np.clip(sh,0,0.8)
    A=a+sh*(1-a)
    F=np.clip((I-(1-a)[...,None]*Bf[...,None])/np.maximum(a,0.15)[...,None],0,255)  # take the grey floor out of edge pixels
    C=F*(a/np.maximum(A,1e-4))[...,None]       # shadow part is black
    rgba=np.dstack([np.clip(C,0,255),A*255]).astype(np.uint8)
    Image.fromarray(rgba,'RGBA').save(out,quality=82,method=4)
if __name__=='__main__':
    for n in sys.argv[1:]: cut(n,f'/tmp/work/{n}.webp')
