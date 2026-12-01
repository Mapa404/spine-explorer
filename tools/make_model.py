import trimesh, numpy as np, json, fast_simplification as fs, sys
D='/home/claude/dl/bp/assets/BodyParts3D_data/stl/'
V=[('C1',12519),('C2',12520),('C3',12521),('C4',12522),('C5',12523),('C6',12524),('C7',12525),('T1',9165),('T2',9187),('T3',9209),('T4',9248),('T5',9922),('T6',9945),('T7',9968),('T8',9991),('T9',10014),('T10',10037),('T11',10059),('T12',10081),('L1',13072),('L2',13073),('L3',13074),('L4',13075),('L5',13076)]
DISC=[('C2-C3',25058),('C3-C4',13896),('C4-C5',13897),('C5-C6',13898),('C6-C7',13899),('C7-T1',13900),('T1-T2',10458),('T2-T3',13495),('T3-T4',13500),('T4-T5',13501),('T5-T6',13502),('T6-T7',13503),('T7-T8',13504),('T8-T9',13505),('T9-T10',13506),('T10-T11',13507),('T11-T12',13508),('T12-L1',13509),('L1-L2',16033),('L2-L3',16034),('L3-L4',16035),('L4-L5',16036),('L5-S1',16037)]
RIBS=[7857,7882,7909,7957,8066,8175,8229,8283,8364,8445,8531,8533,7987,8012,8039,8148,8093,8202,8256,8310,8391,8472,8532,8534]
CTX=[('occipital',52735,6000),('hip_r',16586,5000),('hip_l',16587,5000),('sternum',7487,1500),('femur_r',24474,3000),('femur_l',24475,3000)]
# reference center: midpoint of spine
allz=[]
def load(i): return trimesh.load(D+f'FMA{i}.stl')
def dec(m,target):
    if len(m.faces)<=target: return m
    r=1-target/len(m.faces)
    v,f=fs.simplify(m.vertices.astype(np.float32),m.faces.astype(np.int64),target_reduction=r)
    return trimesh.Trimesh(v,f,process=True)
center=np.array([0,-60.0,1150.0])
def tf(v): # mm source -> scene units (cm), Y up, Z anterior
    p=v-center
    return np.stack([p[:,0],p[:,2],-p[:,1]],1)/10.0
scene=trimesh.Scene(); meta={'vertebrae':[],'discs':[],'context':[]}
def add(name,m,target):
    m=dec(m,target)
    if name.startswith('femur'):
        # keep proximal part only
        z=m.vertices[:,2]; keep=np.all(z[m.faces]>z.max()-120,axis=1); m=trimesh.Trimesh(m.vertices,m.faces[keep]); m.remove_unreferenced_vertices()
    m.vertices=tf(m.vertices); m.fix_normals()
    scene.add_geometry(m,node_name=name,geom_name=name)
    return m
for n,i in V:
    raw=load(i); v=raw.vertices; s=v[np.abs(v[:,0])<3]; ys=np.sort(s[:,1]); g=np.diff(ys); k=np.argmax(g)
    cy=(ys[k]+ys[k+1])/2; b=raw.bounds
    # body center: anterior part
    body=v[v[:,1]<ys[k]]; bc=body.mean(0) if len(body) else raw.centroid
    canal=np.array([0,cy,bc[2]])
    m=add(n,raw,3500 if n[0]!='T' else 3000)
    meta['vertebrae'].append({'id':n,'center':tf(raw.centroid[None])[0].round(2).tolist(),'body':tf(bc[None])[0].round(2).tolist(),'canal':tf(canal[None])[0].round(2).tolist(),'zmin':round(float((b[0,2]-center[2])/10),2),'zmax':round(float((b[1,2]-center[2])/10),2)})
sac=load(16202); add('S',sac,9000)
sb=sac.bounds; meta['sacrum']={'bounds':[tf(sb[0][None])[0].round(2).tolist(),tf(sb[1][None])[0].round(2).tolist()],'centroid':tf(sac.centroid[None])[0].round(2).tolist()}
# sacral canal: sample slices
sv=sac.vertices; pts=[]
for z in np.linspace(sb[1,2]-8,sb[0,2]+15,8):
    sl=sv[(np.abs(sv[:,2]-z)<4)&(np.abs(sv[:,0])<4)]
    if len(sl)<4: continue
    ys=np.sort(sl[:,1]); g=np.diff(ys); k=np.argmax(g)
    pts.append([0,(ys[k]+ys[k+1])/2,z])
    # anterior surface y
meta['sacrum']['canal']=tf(np.array(pts)).round(2).tolist()
ant=[]
for z in np.linspace(sb[1,2]-15,sb[0,2]+12,6):
    sl=sv[(np.abs(sv[:,2]-z)<4)&(np.abs(np.abs(sv[:,0])-22)<6)]
    if len(sl): ant.append([22,sl[:,1].min(),z])
meta['sacrum']['anterior']=tf(np.array(ant)).round(2).tolist()
for n,i in DISC:
    raw=load(i); add('D_'+n,raw,1200); meta['discs'].append({'id':n,'center':tf(raw.centroid[None])[0].round(2).tolist()})
for idx,i in enumerate(RIBS): add(f'rib_{idx}',load(i),900)
for n,i,t in CTX:
    raw=load(i); add(n,raw,t); 
oc=load(52735); meta['occipital']={'bottom':round(float((oc.bounds[0,2]-center[2])/10),2)}
scene.export('/home/claude/build/spine.glb')
json.dump(meta,open('/home/claude/build/landmarks.json','w'),indent=0)
print('ok')

# Puntos extra: punta del sacro, borde superior del sacro y foramen magno
m=json.load(open('/home/claude/build/landmarks.json'))
sv=load(16202).vertices; tip=sv[sv[:,2]<sv[:,2].min()+6].mean(0); top=sv[sv[:,2]>sv[:,2].max()-15].mean(0)
m['sacrum']['tip']=tf(tip[None])[0].round(2).tolist(); m['sacrum']['top']=tf(top[None])[0].round(2).tolist()
oc=load(52735).vertices; fm=oc[np.abs(oc[:,0])<15]; fm=fm[fm[:,2]<fm[:,2].min()+12]
m['occipital']['foramen']=tf(fm.mean(0)[None])[0].round(2).tolist()
json.dump(m,open('/home/claude/build/landmarks.json','w'))
