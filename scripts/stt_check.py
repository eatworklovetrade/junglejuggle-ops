import sys,json
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[1],device='cpu',compute_type='int8')
for p in sys.argv[2:]:
    import subprocess,numpy as np
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='ko',word_timestamps=True,beam_size=5,vad_filter=False)
    ws=[]
    for s in segs:
        for w in s.words: ws.append(f"{w.start:.2f}-{w.end:.2f}{w.word}")
    print(p.split('/')[-1],'|',' '.join(ws),flush=True)
