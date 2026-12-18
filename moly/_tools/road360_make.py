import sys;sys.path.insert(0,'/tmp/ph')
from gp import render
for a in range(24):
    render(-90+15*a,150).save(f'/home/user/heesoo-jeong.github.io/moly/road360/b_{a:02d}.webp',quality=78,method=5)
