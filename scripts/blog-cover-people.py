import sys,cv2,numpy as np,json,os
from PIL import Image
from rembg import remove,new_session
s=new_session('isnet-general-use');casc=cv2.CascadeClassifier('/tmp/haar.xml')
L=[l.strip() for l in open('list.txt') if l.strip()]
meta=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
for i,p in enumerate(L):
  k='p%02d'%(i+1)
  if k in meta: continue
  im=Image.open(p).convert('RGB'); sc=1600/max(im.size); im=im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS)
  out=np.array(remove(im,session=s,post_process_mask=True))
  a=out[...,3]; m=(a>40).astype(np.uint8); n,lab,st,_=cv2.connectedComponentsWithStats(m,8); big=1+np.argmax(st[1:,cv2.CC_STAT_AREA])
  keep=(lab==big).astype(np.uint8)
  # fill interior holes (white coats on white)
  ff=keep.copy(); h,w=ff.shape; msk=np.zeros((h+2,w+2),np.uint8); cv2.floodFill(ff,msk,(0,0),2); holes=(ff==0)
  a=np.where(keep>0,a,0); a=np.where(holes,255,a).astype(np.uint8); out[...,3]=a
  g=cv2.cvtColor(np.ascontiguousarray(out[...,:3]),cv2.COLOR_RGB2GRAY)
  f=casc.detectMultiScale(g,1.1,6,minSize=(50,50))
  if len(f)==0: print('noface',k,os.path.basename(p)); meta[k]=None; json.dump(meta,open('meta.json','w')); continue
  x,y,fw,fh=max(f,key=lambda r:r[2]*r[3])
  top=np.where(a.max(1)>40)[0].min(); y0=max(top-int(.1*fw),0); y1=min(int(y+fh+2.9*fw),a.shape[0])
  crop=out[y0:y1]; xs=np.where(crop[...,3].max(0)>40)[0]; x0=xs.min(); crop=crop[:,x0:xs.max()+1]
  gg=cv2.convertScaleAbs(cv2.cvtColor(np.ascontiguousarray(crop[...,:3]),cv2.COLOR_RGB2GRAY),alpha=1.1,beta=-6)
  img=Image.fromarray(np.dstack([gg,gg,gg,crop[...,3]]),'RGBA'); sc=800/img.height
  img=img.resize((int(img.width*sc),800),Image.LANCZOS); img.save(f'{k}.webp',quality=82)
  meta[k]=[round(img.width/img.height,4), round((x+fw/2-x0)/crop.shape[1],4), os.path.basename(p)]
  json.dump(meta,open('meta.json','w')); print('ok',k,flush=True)
