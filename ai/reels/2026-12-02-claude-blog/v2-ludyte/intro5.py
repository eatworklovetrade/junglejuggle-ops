# 0~5초 훅: 밤샘 블로거 → 카메라가 노트북 하얀 빈 문서로 계속 다가가고, 그 하얀 화면이 화면 전체를 덮는 순간 흑백 화면
import numpy as np, subprocess
from PIL import Image, ImageFilter
FPS=30; D=5.0; W,H=1080,1920; T0=4.55; CX,CY=540,800
sm=lambda a,b,x: (lambda v: v*v*(3-2*v))(min(1,max(0,(x-a)/(b-a))))
p=subprocess.Popen(['ffmpeg','-nostdin','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','14','-pix_fmt','yuv420p','lud/intro5.mp4'],stdin=subprocess.PIPE)
N=int(D*FPS)
for i in range(N):
    t=i/FPS; n=min(119,int((0.3+t*0.94)*24))
    img=Image.open(f'hk/f{n:03d}.png').convert('RGB')
    if t>=T0:
        u=min(1,(t-T0)/(D-1/FPS-T0))
        s=1+0.25*u*u  # 카메라가 하던 대로 계속 다가감
        cw,ch=W/s,H/s; cx=CX*min(1,u*1.5)+W/2*(1-min(1,u*1.5)); cy=CY*min(1,u*1.5)+H/2*(1-min(1,u*1.5))
        x0=min(max(cx-cw/2,0),W-cw); y0=min(max(cy-ch/2,0),H-ch)
        img=img.crop((x0,y0,x0+cw,y0+ch)).resize((W,H),Image.BICUBIC)
        a=np.asarray(img).astype(np.float32); lum=a.mean(2)
        br=np.clip((lum-150)/60,0,1)
        bl=np.asarray(Image.fromarray((br*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(20+90*u))).astype(np.float32)/255
        a=np.clip(a*(1+1.6*u*u),0,255)
        b=np.clip(bl*(0.5+1.6*u),0,1)[...,None]*255
        a=255-(255-a)*(255-b)/255
        a=a+(255-a)*sm(0.6,1,u)
        if i==N-1: a[:]=255
    else:
        a=np.asarray(img).astype(np.float32)
    p.stdin.write(np.clip(a,0,255).astype(np.uint8).tobytes())
p.stdin.close();p.wait();print('ok')
