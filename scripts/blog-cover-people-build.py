import cv2,numpy as np,json,re,os
from PIL import Image
R='/home/claude/affinitycore-rcm';casc=cv2.CascadeClassifier('/tmp/haar.xml')
Q=json.load(open('Q.json'));d=json.load(open(f'{R}/src/data/blog-covers.json'));o=json.load(open('/tmp/order.json'))
topic={s:re.search(r'tcv__topic"[^>]*>([^<]+)<',open(f'{R}/out/blog/{s}/index.html').read()).group(1).replace('&amp;','&') for s in o}
ptopic={d['articles'][s]['person']:topic[s] for s in o}
kindof={'Denials':'denials','A/R':'ar','Billing':'claim','Coding':'codes','Specialties':'codes','Compliance':'check','Credentialing':'check','Prior auth':'check','Practice management':'check','Company guides':'ranked'}
OLD='denials coding practice company billing ar compliance priorauth credentialing specialties'.split()
def order(p):
  p=np.array(p,float);c=p.mean(0);p=p[np.argsort(np.arctan2(p[:,1]-c[1],p[:,0]-c[0]))];return np.roll(p,-np.argmin(p.sum(1)),0)
meta={}
for k in sorted(set(ptopic)):
  src=f'/home/claude/thumbs/cut/{k}.png' if k in OLD else f'full/{k}.png'
  im=np.array(Image.open(src).convert('RGBA'));a=im[...,3]
  prm=(1.1,6,(60,60)) if k in OLD else (1.1,6,(50,50))
  g=cv2.cvtColor(np.ascontiguousarray(im[...,:3]),cv2.COLOR_RGB2GRAY)
  x,y,w,h=max(casc.detectMultiScale(g,prm[0],prm[1],minSize=prm[2]),key=lambda r:r[2]*r[3])
  top=np.where(a.max(1)>40)[0].min();y0=max(top-int(.1*w),0);y1o=min(int(y+h+2.9*w),a.shape[0])
  xs=np.where(a[y0:y1o].max(0)>40)[0];x0o=xs.min();so=800/(y1o-y0)
  gg=cv2.convertScaleAbs(g,alpha=1.1,beta=-6).astype(np.float32);rgb=np.dstack([gg,gg,gg])
  if k in Q:
    kind,pts=Q[k];P=order(pts)/so+[x0o,y0];c=P.mean(0);P=c+(P-c)*0.97
    wq=np.linalg.norm(P[1]-P[0]);hq=np.linalg.norm(P[3]-P[0]);ori='p' if hq>wq else 'l'
    gk=kindof[ptopic[k]];gr=np.array(Image.open(f'/home/claude/screens/{gk}-{ori}.png').convert('RGB')).astype(np.float32)
    gh,gw=gr.shape[:2];M=cv2.getPerspectiveTransform(np.float32([[0,0],[gw,0],[gw,gh],[0,gh]]),np.float32(P))
    H,W=a.shape;warp=cv2.warpPerspective(gr,M,(W,H),flags=cv2.INTER_AREA)
    poly=np.zeros((H,W),np.uint8);cv2.fillPoly(poly,[P.astype(np.int32)],255)
    tone=(g<95) if kind=='dark' else (g>165);ks=max(3,int(5/so*0.6)|1)
    m=((poly>0)&tone).astype(np.uint8)*255;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((ks,ks),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    m=cv2.GaussianBlur(m,(3,3),0).astype(np.float32)[...,None]/255;rgb=rgb*(1-m)+warp*0.96*m
  rows=np.where(a.max(1)>40)[0];y1=rows.max()+1
  cols=np.where(a[y0:y1].max(0)>40)[0];x0,x1=cols.min(),cols.max()+1
  crop=np.dstack([np.clip(rgb,0,255).astype(np.uint8),a])[y0:y1,x0:x1]
  img=Image.fromarray(crop,'RGBA');s=min(130/w,1600/img.height,1)
  img=img.resize((int(img.width*s),int(img.height*s)),Image.LANCZOS);img.save(f'{R}/public/blog/cover/people/{k}.webp',quality=84)
  meta[k]=[round(img.width/img.height,4),round((x+w/2-x0)/(x1-x0),4),round(w/(x1-x0),4)]
  print(k,meta[k],img.size,flush=True)
json.dump(meta,open('meta2.json','w'))
