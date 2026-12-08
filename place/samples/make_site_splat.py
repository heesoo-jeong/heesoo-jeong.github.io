# Synthetic "site scan" as an antimatter15 .splat (32 B/splat): pos f32x3, scale f32x3, rgba u8x4, rot u8x4 (w,x,y,z)
import numpy as np, sys
rng = np.random.default_rng(3)
P=[];S=[];C=[];A=[]
def add(pos, scale, col, a=255):
    pos=np.asarray(pos,np.float32); n=len(pos)
    P.append(pos); S.append(np.broadcast_to(np.asarray(scale,np.float32),(n,3)).copy())
    col=np.clip(np.asarray(col,np.float32),0,255); C.append(np.broadcast_to(col,(n,3)).copy()); A.append(np.full(n,a,np.uint8))
def jitter(c, amt, n): return np.asarray(c,np.float32)+rng.normal(0,amt,(n,3))
# ground paving 1m tiles with joints, x -25..40, z -40..22
sp=.27
xs,zs=np.meshgrid(np.arange(-25,40,sp),np.arange(-40,22,sp)); xs=xs.ravel()+rng.uniform(-.05,.05,xs.size); zs=zs.ravel()+rng.uniform(-.05,.05,zs.size)
inlot=(xs>0)&(xs<18)&(zs>-18)&(zs<0)
tile=(np.floor(xs)+np.floor(zs)*7)%5
base=np.stack([190+tile*4,186+tile*4,176+tile*3],1)
joint=(np.abs(xs-np.round(xs))<.06)|(np.abs(zs-np.round(zs))<.06)
base[joint]=[115,105,92]
base[inlot]=[135,125,108]
col=base+rng.normal(0,7,(xs.size,1))
add(np.stack([xs,np.zeros_like(xs),zs],1), [sp*.75,.01,sp*.75], col)
def box(x0,x1,z0,z1,h,wall,floor=3.3):
    sp=.25
    def face(u0,u1,fixed,axis):
        us,ys=np.meshgrid(np.arange(u0,u1,sp),np.arange(0,h,sp)); us=us.ravel();ys=ys.ravel()
        fl=(ys%floor)/floor; bay=(us-u0)%3.2/3.2
        win=(fl>.2)&(fl<.75)&(bay>.22)&(bay<.78)
        col=np.tile(np.asarray(wall,np.float32),(us.size,1))+rng.normal(0,6,(us.size,1))
        col[win]=np.array([55,62,74])+rng.normal(0,10,(win.sum(),1))
        col*=(0.92 if axis=='x' else 1.0)
        if axis=='x': pos=np.stack([np.full_like(us,fixed),ys,us],1); sc=[.01,sp*.75,sp*.75]
        else: pos=np.stack([us,ys,np.full_like(us,fixed)],1); sc=[sp*.75,sp*.75,.01]
        add(pos,sc,col)
    face(z0,z1,x0,'x'); face(z0,z1,x1,'x'); face(x0,x1,z0,'z'); face(x0,x1,z1,'z')
    us,vs=np.meshgrid(np.arange(x0,x1,.4),np.arange(z0,z1,.4))
    add(np.stack([us.ravel(),np.full(us.size,h),vs.ravel()],1),[.3,.01,.3],[120,114,106])
box(-16,-1.5,-24,-4,13.2,[203,191,174])
box(21,33,-26,-1,19.8,[216,212,204])
box(1,19,-36,-22,9.9,[185,165,143])
box(-25,-17,-40,-6,16.5,[196,192,184])
def tree(x,z,h):
    n=300; t=np.stack([x+rng.normal(0,.06,n),rng.uniform(0,h*.6,n),z+rng.normal(0,.06,n)],1); add(t,[.08,.15,.08],[75,58,44])
    n=2500; d=rng.normal(0,1,(n,3)); d/=np.linalg.norm(d,axis=1,keepdims=True); r=h*.25*rng.uniform(.6,1,(n,1))
    c=np.array([x,h*.72,z])+d*r*np.array([1,.85,1]); g=rng.uniform(.7,1.15,(n,1))
    add(c,[.18,.18,.18],np.array([70,104,56])*g)
tree(-4.5,4.5,6.5);tree(21,3,6);tree(-10,-2,6);tree(-3,-3,5)
n=200; add(np.stack([-1.5+rng.normal(0,.02,n),rng.uniform(0,5,n),3+rng.normal(0,.02,n)],1),[.05,.12,.05],[30,30,30])
pos=np.concatenate(P);sc=np.concatenate(S);col=np.concatenate(C).astype(np.uint8);a=np.concatenate(A)
# make it look like a raw scan: arbitrary scale + tilt so the user must align it
k=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
pos*=k; sc*=k
rec=np.zeros(len(pos),dtype=[('p','<f4',3),('s','<f4',3),('c','u1',4),('r','u1',4)])
rec['p']=pos;rec['s']=sc;rec['c'][:,:3]=col;rec['c'][:,3]=a;rec['r']=[255,128,128,128]
rec.tofile(sys.argv[1]); print(len(pos), 'splats', rec.nbytes/1e6,'MB')
