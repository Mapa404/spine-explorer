import os, trimesh, numpy as np, cv2, json, fast_simplification as fs
sk=trimesh.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','.fonts-local','skin.glb'), force='mesh')
v,f=fs.simplify(sk.vertices.astype(np.float32),sk.faces.astype(np.int64),target_reduction=0.55)
m=trimesh.Trimesh(v,f,process=True); V=m.vertices; F=m.faces; N=m.vertex_normals
x,y,z=V[:,0],V[:,1],V[:,2]; ax=np.abs(x)
print(len(F), V.min(0).round(1), V.max(0).round(1))
lab=np.full(len(V),'',dtype=object)
# regiones
arm=(ax>16.5)&(y<19)&(y>-52)
leg=(y<-37)&~arm
head=(y>28)&~arm
neck=(y>23)&(y<=28)&~arm
torso=~(arm|leg|head|neck)
# --- cabeza ---
# centro de la cabeza en z
hz=np.median(z[head])
front=z>hz-1.5
lab[head&~front]='C2'
fh=head&front
lab[fh&(y>40.5)]='V1'; lab[fh&(y<=40.5)&(y>35)]='V2'; lab[fh&(y<=35)]='V3'
lab[head&front&(ax>6.5)&(y<33)]='C2'   # ángulo de la mandíbula
lab[neck]='C3'
# --- tronco ---
zc_t=np.median(z[torso&(y>-20)&(y<10)])
fr=np.clip((z-zc_t+6)/12,0,1)  # 1 adelante, 0 atrás
yadj=y-6*(1-fr)                 # las franjas de atrás van más arriba
lvl=4+(4.8-yadj)/3.63
t=torso.copy()
lab[t&(y>17)]='C4'
tt=t&(y<=17)
for i in range(2,13):
    lab[tt&(lvl>=i-0.5)&(lvl<i+0.5)&(lab=='')]=f'T{i}'
lab[tt&(lvl<1.5)&(lab=='')]='C4'
# debajo de T12
low=tt&(lvl>=12.5)&(lab=='')
lab[low&(fr>0.5)]='L1'
back=low&(fr<=0.5)
blv=12.5+(lvl-12.5)
lab[back&(lvl<13.8)]='L1'; lab[back&(lvl>=13.8)&(lvl<15)]='L2'; lab[back&(lvl>=15)&(y>-27)]='L3'
glut=back&(lab=='')
lab[glut&(ax<1.8)&(y<-33)]='S4'
lab[glut&(ax<7)&(lab=='')]='S3'
lab[glut&(lab=='')&(y>-31)]='L3'
lab[glut&(lab=='')]='S2'
lab[torso&(lab=='')]='L1'
# --- brazos ---
def local(mask, coord, bins):
    cx=np.zeros(len(V)); cz=np.zeros(len(V)); r=np.ones(len(V))
    for s in [-1,1]:
        mm=mask&(np.sign(x)==s)
        for a,b in zip(bins[:-1],bins[1:]):
            sel=mm&(coord>=b)&(coord<a) if a>b else mm&(coord>=a)&(coord<b)
            if sel.sum()<5: continue
            cx[sel]=ax[sel].mean(); cz[sel]=z[sel].mean(); r[sel]=max(1e-3,(ax[sel].max()-ax[sel].min())/2)
    return (ax-cx)/r, z-cz
ub=np.arange(19,-53,-2.0)
u,dz=local(arm,y,list(ub))
A=arm
upper=A&(y>-8.6); fore=A&(y<=-8.6)&(y>-35.7); hand=A&(y<=-35.7)
lab[upper&(u>-0.25)]='C5'; lab[upper&(u<=-0.25)&(y>2)]='T2'; lab[upper&(u<=-0.25)&(y<=2)]='T1'
lab[fore&(u>0.3)]='C6'
lab[fore&(u<-0.3)&(y>-22)]='T1'; lab[fore&(u<-0.3)&(y<=-22)]='C8'
mid=fore&(u>=-0.3)&(u<=0.3)
lab[mid&(dz<0)]='C7'; lab[mid&(dz>=0)&(u>=0)]='C6'; lab[mid&(dz>=0)&(u<0)&(y>-22)]='T1'; lab[mid&(dz>=0)&(u<0)&(y<=-22)]='C8'
lab[hand&(u>0.2)]='C6'; lab[hand&(u<=0.2)&(u>=-0.25)]='C7'; lab[hand&(u<-0.25)]='C8'
# --- piernas ---
lb=np.arange(-37,-117,-2.0)
ul,dzl=local(leg,y,list(lb))
L=leg
thigh=L&(y>-68.6); calf=L&(y<=-68.6)&(y>-107); foot=L&(y<=-107)
h=(-37-y)/31.6
tf=thigh&(dzl>=0); tb=thigh&(dzl<0)
lab[tf&(h<0.18)]='L1'; lab[tf&(h>=0.18)&(h<0.6)]='L2'; lab[tf&(h>=0.6)]='L3'
lab[tf&(ul<-0.55)&(h<0.6)]='L2'
lab[tb]='S2'; lab[tb&(ul<-0.3)&(h<0.25)]='S3'; lab[tb&(ul>0.55)]='L5'
lab[tb&(ul>0.55)&(h<0.5)]='L2'
cf=calf&(dzl>=-0.5); cb=calf&(dzl<-0.5)
lab[cf&(ul<-0.05)]='L4'; lab[cf&(ul>=-0.05)]='L5'
lab[cb&(ul>0.1)]='S1'; lab[cb&(ul<=0.1)]='S2'; lab[cb&(y<-95)]='S1'
lab[cb&(ul<-0.6)&(y>-95)]='L4'
sole=foot&(N[:,1]<-0.5)
lab[foot&(ul<-0.35)]='L4'; lab[foot&(ul>=-0.35)&(ul<=0.45)]='L5'; lab[foot&(ul>0.45)]='S1'
lab[sole&(ul>=0)]='S1'; lab[sole&(ul<0)]='L5'
lab[foot&(dzl<-3)]='S1'  # talón
lab[lab=='']='T6'
# --- render ---
NAMES=sorted(set(lab))+['T1x']
idx={n:i+1 for i,n in enumerate(NAMES)}
S=10; W,H=700,1680
facelab=np.array([max(set(lab[f_]),key=list(lab[f_]).count) for f_ in F])
ftor=torso[F].sum(1)>=2
fz=z[F].mean(1)
def trunk_rule(X,Y,Z,fr):
    ax=np.abs(X); L=np.full(X.shape,'',dtype=object)
    yadj=Y-6*(1-fr); lvl=4+(4.8-yadj)/3.63
    L[Y>17]='C4'
    for i in range(2,13): L[(Y<=17)&(lvl>=i-0.5)&(lvl<i+0.5)]=f'T{i}'
    L[(Y<=17)&(lvl<1.5)]='C4'
    low=(Y<=17)&(lvl>=12.5)
    L[low&(fr>0.5)]='L1'
    b=low&(fr<=0.5)
    L[b&(lvl<13.8)]='L1'; L[b&(lvl>=13.8)&(lvl<15)]='L2'; L[b&(lvl>=15)&(Y>-27)]='L3'
    g=b&(lvl>=15)&(Y<=-27)
    L[g&((ax/2.2)**2+((Y+36)/3.5)**2<1)]='S4'
    L[g&(L=='')&((ax/7.5)**2+((Y+34.5)/6.5)**2<1)]='S3'
    L[g&(L=='')&(Y>-31)]='L3'
    L[g&(L=='')]='S2'
    L[L=='']='L1'
    return L
out={}; labels={}
for side in ['f','b']:
    sg=1 if side=='f' else -1
    img=np.zeros((H,W),np.uint8); reg=np.zeros((H,W),np.uint8); zb=np.zeros((H,W),np.float32)
    order=np.argsort((z*sg)[F].mean(1))
    P=np.stack([(x*sg+35)*S,(51-y)*S],1)
    for fi in order:
        pts=P[F[fi]].astype(np.int32)
        cv2.fillConvexPoly(img,pts,idx[facelab[fi]]); cv2.fillConvexPoly(reg,pts,2 if ftor[fi] else 1)
        cv2.fillConvexPoly(zb,pts,float(fz[fi]))
    body=img>0
    # trunk per pixel
    tm=reg==2
    zs=cv2.GaussianBlur(zb*tm,(0,0),12)/np.maximum(cv2.GaussianBlur(tm.astype(np.float32),(0,0),12),1e-3)
    yy,xx=np.nonzero(tm)
    X=(xx/S-35)*sg; Y=51-yy/S; Z=zs[yy,xx]
    fr=np.clip((Z-zc_t+6)/12,0,1)
    TL=trunk_rule(X,Y,Z,fr)
    img[yy,xx]=[idx[t] for t in TL]
    stack=np.stack([cv2.GaussianBlur((img==i).astype(np.float32),(0,0),6) for i in range(1,len(NAMES)+1)])
    img=np.where(body,stack.argmax(0)+1,0).astype(np.uint8)
    cv2.imwrite(f'/tmp/derm_{side}.png',img*7)
    VX=lambda px: 480+(px/S-35)*4.5
    VY=lambda py: 18+(49.2-(51-py/S))*4.5
    paths={}; lbl={}
    for n,i in idx.items():
        mk=(img==i).astype(np.uint8)*255
        cs,_=cv2.findContours(mk,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        d=''
        for c in cs:
            if cv2.contourArea(c)<40: continue
            ap=cv2.approxPolyDP(c,1.2,True)[:,0,:]
            d+='M'+' L'.join(f'{VX(a):.1f} {VY(b):.1f}' for a,b in ap)+'Z'
        if d:
            paths[n]=d
            dt=cv2.distanceTransform(mk,cv2.DIST_L2,5); yy_,xx_=np.unravel_index(dt.argmax(),dt.shape)
            lbl[n]=[round(VX(xx_),1),round(VY(yy_),1),round(float(dt.max())*0.45,1)]
    out[side]=paths; labels[side]=lbl
import os
dst=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','derm-data.js')
open(dst,'w').write('// Generado por tools/dermatomes2d.py desde la piel de BodyParts3D (CC BY-SA 2.1 JP). Límites aproximados.\nexport const DERM = '+json.dumps(out,separators=(',',':'))+';\nexport const DERM_LBL = '+json.dumps(labels,separators=(',',':'))+';\n')
print({k:sorted(v) for k,v in out.items()})
