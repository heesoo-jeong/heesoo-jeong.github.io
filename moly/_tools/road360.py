import numpy as np,sys
from PIL import Image
from scipy.ndimage import map_coordinates
P=np.asarray(Image.open('/tmp/ph/orbita.jpg').convert('RGB'))
PH,PW=P.shape[:2]
F=1318.5            # px focal at half res (hFOV 40 over 960)
def render(az_deg,off_deg,D=7.2,pitch=-12,ydep=5.7,hp=1.7,Rg=40,out=(1152,1200)):
    w,h=out
    dep=np.radians(-pitch+ydep); Hc=D*np.tan(dep)
    az=np.radians(az_deg); C=np.array([D*np.cos(az),D*np.sin(az),Hc])
    fwd=np.array([-np.cos(az),-np.sin(az),0.0]); up0=np.array([0,0,1.0]); right=np.cross(fwd,up0)
    p=np.radians(pitch); f2=fwd*np.cos(p)+up0*np.sin(p); u2=np.cross(right,f2)
    xs=np.arange(w)-w/2+0.5; ys=np.arange(h)-h/2+0.5   # frame centre at bg centre
    X,Y=np.meshgrid(xs,ys)
    d=f2[None,None,:]*F+right[None,None,:]*X[...,None]-u2[None,None,:]*Y[...,None]
    d/=np.linalg.norm(d,axis=2,keepdims=True)
    t=np.where(d[...,2]<-1e-6,-C[2]/np.minimum(d[...,2],-1e-6),np.inf)
    Pg=C+d*np.where(np.isfinite(t),t,0)[...,None]
    v=Pg-np.array([0,0,hp]); r=np.hypot(Pg[...,0],Pg[...,1])
    g=(np.isfinite(t)&(r<Rg))[...,None]
    v=np.where(g,v,d)
    lon=np.radians(off_deg)-np.arctan2(v[...,1],v[...,0]); lat=np.arctan2(v[...,2],np.hypot(v[...,0],v[...,1]))
    uu=(lon/(2*np.pi)+0.5)%1*PW; vv=(0.5-lat/np.pi)*PH
    o=np.dstack([map_coordinates(P[...,c],[vv,uu],order=1,mode='wrap') for c in range(3)])
    return Image.fromarray(o)
