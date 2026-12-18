import bpy,math,sys,os
from mathutils import Vector
T='/tmp/bl/tex/'
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
ANG=[int(a) for a in args[0].split(',')] if args else [2]
SAMPLES=int(args[1]) if len(args)>1 else 32
SCALE=int(args[2]) if len(args)>2 else 100
HROT=float(args[3]) if len(args)>3 else 0.0
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
# ---------- materials
def pbr(name,base,scale,tint=None,rough_mul=1.0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links
    bs=N['Principled BSDF']
    tc=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale,1/scale,1/scale)
    L.new(tc.outputs['Position'],mp.inputs['Vector'])
    def img(f,col):
        t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+f); t.image.colorspace_settings.name='sRGB' if col else 'Non-Color'
        L.new(mp.outputs['Vector'],t.inputs['Vector']); return t
    d=img(base+'_diff.jpg',True)
    if tint:
        mix=N.new('ShaderNodeMix'); mix.data_type='RGBA'; mix.blend_type='MULTIPLY'; mix.inputs['Factor'].default_value=1
        L.new(d.outputs['Color'],mix.inputs[6]); mix.inputs[7].default_value=tint; L.new(mix.outputs[2],bs.inputs['Base Color'])
    else: L.new(d.outputs['Color'],bs.inputs['Base Color'])
    r=img(base+'_rough.jpg',False); mr=N.new('ShaderNodeMath'); mr.operation='MAXIMUM'; mr.inputs[1].default_value=0.8; L.new(r.outputs['Color'],mr.inputs[0]); L.new(mr.outputs[0],bs.inputs['Roughness'])
    n=img(base+'_nor.jpg',False); nm=N.new('ShaderNodeNormalMap'); L.new(n.outputs['Color'],nm.inputs['Color']); L.new(nm.outputs['Normal'],bs.inputs['Normal'])
    return m
def flat(name,col,rough=0.6,metal=0.0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=col; b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return m
M_asph=pbr('asphalt','asphalt_04',2.0,tint=(0.62,0.62,0.63,1))
M_asph.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0.25
M_grass=pbr('grass','leafy_grass',2.0)
M_white=flat('paint_w',(0.62,0.62,0.6,1),0.7); M_yel=flat('paint_y',(0.6,0.45,0.08,1),0.7)
M_conc=flat('concrete',(0.3,0.3,0.29,1),0.9); M_steel=flat('steel',(0.62,0.63,0.65,1),0.35,1.0)

def box(name,x0,x1,y0,y1,z0,z1,mat):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2))
    o=bpy.context.object; o.name=name; o.scale=(x1-x0,y1-y0,z1-z0); o.data.materials.append(mat); return o
LX=600
M_ground=bpy.data.materials.new('ground'); M_ground.use_nodes=True; gn=M_ground.node_tree.nodes; gl=M_ground.node_tree.links
for n in list(gn): gn.remove(n)
geo=gn.new('ShaderNodeNewGeometry'); sub=gn.new('ShaderNodeVectorMath'); sub.operation='SUBTRACT'; sub.inputs[1].default_value=(0,0,1.7)
gm=gn.new('ShaderNodeMapping'); gm.inputs['Rotation'].default_value=(0,0,math.radians(HROT))
ge=gn.new('ShaderNodeTexEnvironment'); ge.image=bpy.data.images.load(T+'alps_field_4k_clean.hdr', check_existing=True)
em=gn.new('ShaderNodeEmission'); out=gn.new('ShaderNodeOutputMaterial')
gl.new(geo.outputs['Position'],sub.inputs[0]); gl.new(sub.outputs[0],gm.inputs['Vector']); gl.new(gm.outputs['Vector'],ge.inputs['Vector']); gl.new(ge.outputs['Color'],em.inputs['Color']); gl.new(em.outputs[0],out.inputs['Surface'])
# ---------- ground and road (road along X, car on lane centre y=0)
box('grass',-3000,3000,-3000,3000,-0.12,-0.02,M_ground)
box('road_a',-LX,LX,-4.8,6.4,-0.02,0.0,M_asph)        # outer shoulder + 2 lanes + inner shoulder
box('road_b',-LX,LX,7.0,18.2,-0.02,0.0,M_asph)        # opposite carriageway
# markings
def line(y,w,mat,dash=None):
    if dash is None: box('l',-LX,LX,y-w/2,y+w/2,0,0.004,mat); return
    on,off=dash; x=-LX
    while x<LX: box('d',x,x+on,y-w/2,y+w/2,0,0.004,mat); x+=on+off
line(-1.8,0.15,M_white); line(1.8,0.15,M_white,(8,12)); line(5.4,0.15,M_yel)
line(8.0,0.15,M_yel); line(11.6,0.15,M_white,(8,12)); line(15.2,0.15,M_white)
# median: concrete barrier (jersey-ish, stacked boxes)
box('med1',-LX,LX,6.4,7.0,0,0.08,M_conc); box('med2',-LX,LX,6.5,6.9,0.08,0.3,M_conc); box('med3',-LX,LX,6.58,6.82,0.3,0.85,M_conc)
# guardrails (W-beam approximated as two rails) both outer sides
def guardrail(y,side):
    box('rail',-LX,LX,y-0.03,y+0.03,0.55,0.85,M_steel)
    box('railb',-LX,LX,y-0.06*side-0.02,y-0.06*side+0.02,0.62,0.78,M_steel)
    x=-LX
    while x<LX: box('post',x,x+0.15,y+0.06*side,y+0.06*side+0.12,0,0.85,M_steel); x+=4
guardrail(-5.4,-1); guardrail(18.8,1)
# ---------- trees and shrubs (Poly Haven CC0 models), instanced along both verges
import random
random.seed(7)
def load(path,name):
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=path)
    objs=[o for o in bpy.data.objects if o not in before]
    col=bpy.data.collections.new(name)
    for o in objs:
        for c in o.users_collection: c.objects.unlink(o)
        col.objects.link(o)
    # bounds -> height
    zs=[ (o.matrix_world@Vector(c)).z for o in objs if o.type=='MESH' for c in o.bound_box]
    return col,max(zs)-min(zs)
tree,th=load('/tmp/bl/models/tree_small_02/tree_small_02_1k.gltf','tree')
shrub,sh=load('/tmp/bl/models/shrub_04/shrub_04_1k.gltf','shrub')
print('heights',th,sh)
def inst(col,h,x,y,target):
    e=bpy.data.objects.new('i',None); e.instance_type='COLLECTION'; e.instance_collection=col
    k=target/h; e.scale=(k,k,k); e.location=(x,y,-0.02); e.rotation_euler=(0,0,random.uniform(0,6.28)); sc.collection.objects.link(e)
for side,(y0,y1) in [(1,(22,70)),(-1,(-70,-13))]:
    x=-220
    while x<220:
        x+=random.uniform(5,13); inst(tree,th,x,random.uniform(y0,y1),random.uniform(5.5,9))
    x=-220
    while x<220:
        x+=random.uniform(3,7); inst(shrub,sh,x,(20.5+random.uniform(0,3)) if side>0 else (-7.5-random.uniform(0,3)),random.uniform(0.8,1.6))
# ---------- world
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; N=w.node_tree.nodes; L=w.node_tree.links
env=N.new('ShaderNodeTexEnvironment'); env.image=bpy.data.images.load(T+'alps_field_4k_clean.hdr')
tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(HROT))
L.new(tc.outputs['Generated'],mp.inputs['Vector']); L.new(mp.outputs['Vector'],env.inputs['Vector']); L.new(env.outputs['Color'],N['Background'].inputs['Color'])
# ---------- render
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True
sc.render.resolution_x=1152; sc.render.resolution_y=1200; sc.render.resolution_percentage=SCALE
sc.view_settings.view_transform='AgX'; sc.view_settings.look='None'
sc.render.image_settings.file_format='PNG'
cam=bpy.data.cameras.new('c'); cam.sensor_fit='HORIZONTAL'; cam.sensor_width=36; cam.lens=36*1318.5/1152; cam.clip_end=5000
co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co
D=7.2; P=-12; Hc=D*math.tan(math.radians(-P+5.72))
for a in ANG:
    az=math.radians(-90+15*(a-2))
    co.location=(D*math.cos(az),D*math.sin(az),Hc)
    co.rotation_euler=(math.radians(90+P),0,az+math.pi/2)
    sc.render.filepath=f'/tmp/bl/out/b_{a:02d}.png'
    bpy.ops.render.render(write_still=True)
