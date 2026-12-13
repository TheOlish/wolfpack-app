import cv2, numpy as np, sys
from PIL import Image
def cut(src,dst):
    im=cv2.imread(src,cv2.IMREAD_COLOR)[:,:,::-1].astype(np.float32)
    L=im.mean(axis=2)
    bright=(L>195).astype(np.uint8)
    n,lab=cv2.connectedComponents(bright,connectivity=4)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    # zones de fond enfermées (entre un bras et le corps) : blanc pur, grandes
    wh=((im.min(axis=2)>246)&(~bg)).astype(np.uint8)
    n2,lab2,st,_=cv2.connectedComponentsWithStats(wh,connectivity=4)
    for k in range(1,n2):
        if st[k,cv2.CC_STAT_AREA]>1500:
            reg=lab2==k
            ring=cv2.dilate(reg.astype(np.uint8),np.ones((9,9),np.uint8)).astype(bool)&~reg
            if im[ring].min(axis=1).mean()>200: continue  # entouré de clair = fourrure blanche, on garde
            bg|=reg
    a=np.clip(np.max((255-im)/255.0,axis=2)*1.6,0,1)
    alpha=np.where(bg,a,1.0).astype(np.float32)
    alpha=np.where(bg,cv2.GaussianBlur(alpha,(3,3),0),1.0)
    col=im.copy();m=bg&(alpha>0.02)
    for c in range(3):
        ch=col[:,:,c];ch[m]=np.clip((ch[m]-255*(1-alpha[m]))/alpha[m],0,255)
    rgba=np.dstack([col,alpha*255]).clip(0,255).astype(np.uint8);rgba[alpha<0.04,3]=0
    ys,xs=np.where(rgba[:,:,3]>20)
    crop=Image.fromarray(rgba[ys.min():ys.max()+1,xs.min():xs.max()+1])
    s=min(376/crop.width,376/crop.height)
    crop=crop.resize((max(1,round(crop.width*s)),max(1,round(crop.height*s))),Image.LANCZOS)
    out=Image.new('RGBA',(384,384),(0,0,0,0));out.alpha_composite(crop,((384-crop.width)//2,384-crop.height));out.save(dst)
if __name__=='__main__':
    U='/mnt/user-data/uploads/'
    G=['1bcd996c','e02d0d04','477f0c3b','ed623e46','c3d00370']
    P=['c5358f51','0ff53c89','9e79ef49','5777446d','05a0d02d']
    for name,ids in (('gorille',G),('panthere',P)):
        for i,k in enumerate(ids): cut(U+k+'-image.png',f'creatures/{name}{i}.png')
    for i in range(5): cut(f'dar_src/s{i}.jpg',f'creatures/paresseux{i}.png') if False else None
    row=Image.new('RGBA',(384*5,384*2),(22,24,26,255))
    for r,name in enumerate(('gorille','panthere')):
        for i in range(5): row.alpha_composite(Image.open(f'creatures/{name}{i}.png'),(384*i,384*r))
    row.convert('RGB').resize((960,384)).save('/tmp/gp.png')
