from PIL import Image
import glob,numpy as np
i=Image.open(glob.glob('KUDI*png')[0]).convert('L')
a=np.clip((200-np.array(i,dtype=float))/125,0,1)
j=Image.new('RGBA',i.size,'#402b1d')
j.putalpha(Image.fromarray((a*255).astype('uint8')))
j.crop(j.getbbox()).save('public/logo.webp',lossless=True)
Image.fromarray(np.random.randint(0,255,(180,180),dtype='uint8')).save('public/grain.png')
i=Image.open('art/photos.png')
for k in range(9):
 x,y=k%3*418,k//3*418
 i.crop((x+3,y+3,x+415,y+415)).save(f'public/{k}.webp',quality=90)
import cv2,math
src=np.array(Image.open('art/master.png').convert('RGBA'))
print(src.shape,src[0,0])
src[:,:,3][src[:,:,3]<20]=0
S=900
y,x=np.indices((S,S),dtype=np.float32)*1254/S
def smooth(t):
 t=np.clip(t,0,1)
 return t*t*(3-2*t)
for n in range(120):
 t=n/119
 a=.17*(1-smooth(t/.36))+.04*smooth((t-.88)/.12)
 b=65*(1-smooth(t/.42))
 w=smooth((550-x)/155)
 u=smooth((x-904)/180)
 X=x-140*a*w+w*((x-408)*(math.cos(a)-1)-(y-415)*math.sin(a))-u*b*.45
 Y=y+w*((y-415)*(math.cos(a)-1)+(x-408)*math.sin(a))+u*b
 for ex,ey in [(731,188),(809,219)]:
  Y+=.94*np.exp(-((x-ex)/26)**4-((y-ey)/11)**2)*((y-ey)-.38*(x-ex))*math.exp(-((n-22)/2)**2)
 frame=cv2.remap(src,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR)
 Image.fromarray(frame).save(f'public/frames/{n}.webp',quality=83,method=2)
