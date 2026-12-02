import trimesh, numpy as np, cv2, json
D='/home/claude/dl/bp/assets/BodyParts3D_data/stl/'
c=np.array([0,-60.0,1150.0])
S=10 # px por cm
W,H=700,1680
def tf(v): return np.stack([v[:,0]-c[0],v[:,2]-c[2],-(v[:,1]-c[1])],1)/10
def mask_of(ids, back=False):
    m=np.zeros((H,W),np.uint8)
    for i in ids:
        mesh=trimesh.load(D+f'FMA{i}.stl'); v=tf(mesh.vertices)
        x=v[:,0]*(-1 if back else 1)
        px=np.stack([(x+35)*S,(51-v[:,1])*S],1).astype(np.int32)
        cv2.fillPoly(m,[px[f] for f in mesh.faces],255) if len(mesh.faces)<400000 else None
    return m
def zmean(ids):
    return float(np.mean([tf(trimesh.load(D+f'FMA{i}.stl').vertices)[:,2].mean() for i in ids]))
VX=lambda px: 480+(px/S-35)*4.5
VY=lambda py: 18+(49.2-(51-py/S))*4.5
def path_from_mask(m, eps=1.2, close_k=5, min_area=80):
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close_k,close_k),np.uint8))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    d=''
    for cn in cs:
        if cv2.contourArea(cn)<min_area: continue
        ap=cv2.approxPolyDP(cn,eps,True)[:,0,:]
        pts=[f'{VX(x):.1f} {VY(y):.1f}' for x,y in ap]
        d+='M'+' L'.join(pts)+' Z '
    return d.strip()
ORG={'lungR':[7333,7337,7383],'lungL':[7370,7371],'heart':[7274],'liver':[7197],'gallbladder':[7202],'stomach':[7148],'spleen':[7196],
 'kidneys':[7204,7205],'adrenals':[15629,15630],'ureters':[15571,15572],'bladder':[15900],'rectum':[14544],'esophagus':[7131],'trachea':[7394],
 'smallint':[7206,7207,7208],'appendix':[14542],'prostate':[9600],'diaphragm':[13295],'pancduct':[10419],'eye':[12513],'thyrcart':[55099]}
out={}
for k,ids in ORG.items():
    m=mask_of(ids)
    if k=='pancduct': m=cv2.dilate(m,np.ones((25,25),np.uint8))
    if k=='diaphragm':
        # borde superior de la cúpula
        ys=[];
        for x in range(W):
            col=np.where(m[:,x]>0)[0]
            if len(col): ys.append((x,col.min()))
        ys=ys[::6]
        out[k]={'d':'M'+' L'.join(f'{VX(x):.1f} {VY(y):.1f}' for x,y in ys),'z':0}
        continue
    eps=0.8 if k in('ureters','appendix','eye','adrenals','gallbladder') else 1.4
    out[k]={'d':path_from_mask(m,eps=eps,min_area=20),'z':zmean(ids)}
    ys,xs=np.where(m>0); out[k]['c']=[round(VX(xs.mean()),1),round(VY(ys.mean()),1)]
    out[k]['bb']=[round(VX(xs.min()),1),round(VY(ys.min()),1),round(VX(xs.max()),1),round(VY(ys.max()),1)]
# piel
for side in ['f','b']:
    m=(cv2.imread(f'/tmp/sk_m{side}.png',0)>127).astype(np.uint8)*255
    out['skin_'+side]={'d':path_from_mask(m,eps=0.9,close_k=3,min_area=1000)}
    # brazo y pierna (lado izquierdo del observador)
    if side=='f':
        arm=m.copy(); arm[:, int((-16.5+35)*S):]=0; arm[:int((51-35)*S),:]=0
        out['arm']={'d':path_from_mask(arm,eps=1.2,min_area=500)}
        leg=m.copy(); leg[:, int((35)*S):]=0; leg[:int((51+30)*S),:]=0
        out['leg']={'d':path_from_mask(leg,eps=1.2,min_area=500)}
json.dump(out,open('/home/claude/build/organs2d.json','w'))
for k,v in out.items(): print(k, v.get('c'), v.get('bb'), round(v.get('z',0),1), len(v['d']))
# pelvis (huesos coxales) y ciático
pel=mask_of([16586,16587]); out['pelvis']={'d':path_from_mask(pel,eps=1.4,min_area=200)}
m=(cv2.imread('/tmp/sk_mf.png',0)>127)
pts=[];lat=[]
for ycm in np.arange(-31,-112,-3):
    py=int((51-ycm)*S); row=np.where(m[py, int(35*S):])[0]
    if len(row)==0: continue
    xs=row+int(35*S)
    # pierna derecha del observador: primer tramo continuo desde la línea media
    seg=[xs[0]]
    for x in xs[1:]:
        if x-seg[-1]>2: break
        seg.append(x)
    cx=(seg[0]+seg[-1])/2; w=seg[-1]-seg[0]
    pts.append((VX(cx-0.05*w),VY(py))); lat.append((VX(cx+0.22*w),VY(py)))
knee=[i for i,(x,y) in enumerate(pts) if y>=536][0]
main=' L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)
per=' L'.join(f'{x:.1f} {y:.1f}' for x,y in [pts[knee]]+lat[knee+2:knee+10])
out['sciatic']={'d':f'M{main} M{per}'}
json.dump(out,open('/home/claude/build/organs2d.json','w'))
print('knee',pts[knee], 'pelvis',len(out['pelvis']['d']))
# recortes del brazo y la pierna siguiendo axila e ingle (coordenadas del viewBox -> px)
PX=lambda X:(X-480)/4.5*S+35*S
PY=lambda Y:(51-(49.2-(Y-18)/4.5))*S
mf=(cv2.imread('/tmp/sk_mf.png',0)>127).astype(np.uint8)*255
arm=mf.copy(); poly=np.array([[PX(412),PY(120)],[PX(404),PY(252)],[PX(404),PY(780)],[PX(700),PY(780)],[PX(700),PY(0)],[PX(412),PY(0)]],np.int32)
cv2.fillPoly(arm,[poly],0); arm[:int(PY(120)),:]=0
out['arm']={'d':path_from_mask(arm,eps=1.2,min_area=500)}
leg=mf.copy(); poly=np.array([[PX(300),PY(0)],[PX(300),PY(352)],[PX(396),PY(348)],[PX(480),PY(406)],[PX(480),PY(780)],[PX(700),PY(780)],[PX(700),PY(0)]],np.int32)
cv2.fillPoly(leg,[poly],0)
out['leg']={'d':path_from_mask(leg,eps=1.2,min_area=500)}
# centro de cada riñón y suprarrenal por separado
for k,ids in [('kidneyR',[7204]),('adrenalR',[15629])]:
    m=mask_of(ids); ys,xs=np.where(m>0); out[k]={'c':[round(VX(xs.mean()),1),round(VY(ys.mean()),1)]}
json.dump(out,open('/home/claude/build/organs2d.json','w'))
js='// Generado con tools/organs2d.py a partir de BodyParts3D (CC BY-SA 2.1 JP). Coordenadas del viewBox del mapa.\nexport const BODY = '+json.dumps({k:v['d'] for k,v in out.items() if 'd' in v})+';\nexport const CENTERS = '+json.dumps({k:v['c'] for k,v in out.items() if 'c' in v})+';\n'
open('/home/claude/site/js/body-data.js','w').write(js)
print(out['kidneyR'],out['adrenalR'], len(js))
