import bpy,numpy as np
im=bpy.data.images.load('/tmp/bl/tex/alps_field_4k.hdr'); W,H=im.size
a=np.array(im.pixels[:],dtype=np.float32).reshape(H,W,4)
y0,y1,x0,x1=1026,1088,926,956   # top-origin rows/cols of the wooden stand
r0,r1=H-y1,H-y0
a[r0:r1,x0:x1]=a[r0:r1,x0+32:x1+32]
im.pixels[:]=a.ravel(); im.filepath_raw='/tmp/bl/tex/alps_field_4k_clean.hdr'; im.file_format='HDR'; im.save()
print(W,H)
