# M1(27초)에서 앞부분만 쓰고 M2(결말 10초)를 이어 src/JOIN.mp4로. 사용: python3 edit.py → python3 build5.py
import cv2,subprocess,numpy as np
# (파일, 시작, 끝, 확대, 가운데x, 가운데y)
SEG=[('src/M1.mp4',.4,13.5,1.0,.5,.5),('src/M1.mp4',15.0,19.0,1.22,.60,.60),('src/M2.mp4',.3,10.0,1.0,.5,.5)]
W,H=1080,1920; f=24; p=None; n=[]
for s,a,b,z,x,y in SEG:
    c=cv2.VideoCapture(s); f=c.get(5); i=0; k=0
    if p is None: p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {f} -i - -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p v.mp4'.split(),stdin=subprocess.PIPE)
    while True:
        ok,im=c.read()
        if not ok: break
        t=i/f; i+=1
        if not a-1e-6<=t<b-1e-6: continue
        h,w=im.shape[:2]; m=W/w*z; tx=min(max(x*w*m-W/2,0),w*m-W); ty=min(max(y*h*m-H/2,0),h*m-H)
        o=cv2.warpAffine(im,np.float32([[m,0,-tx],[0,m,-ty]]),(W,H),flags=cv2.INTER_LANCZOS4)
        p.stdin.write(cv2.addWeighted(o,1.3,cv2.GaussianBlur(o,(0,0),1.8),-.3,0).tobytes()); k+=1
    n.append(k/f)
p.stdin.close(); p.wait()
ins=[];fc=''
for k,(s,a,b,*_) in enumerate(SEG):
    ins+=['-i',s]; fc+=f"[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={b-a-.05:.3f}:d=0.05[a{k}];"
fc+=''.join(f'[a{k}]' for k in range(len(SEG)))+f'concat=n={len(SEG)}:v=0:a=1[a]'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-i','v.mp4','-filter_complex',fc,'-map',f'{len(SEG)}:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','256k','src/JOIN.mp4'],check=True)
print(n,sum(n))
