# 해설 음성(Qwen3-TTS 1.7B, Sohee). 대본 전체를 한 번에 읽혀 목소리 높이를 고르게 한다. 사용: /tmp/qv/bin/python tts_qwen.py 대본.txt 결과앞이름 [개수]
# 준비: python3 -m venv --system-site-packages /tmp/qv && /tmp/qv/bin/pip install qwen-tts soundfile
import torch,soundfile as sf,sys
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice",device_map="cpu",dtype=torch.bfloat16,attn_implementation="sdpa")
t=open(sys.argv[1]).read().strip()
for i in range(int(sys.argv[3]) if len(sys.argv)>3 else 3):
    torch.manual_seed(11+i*7)
    w,sr=m.generate_custom_voice(text=t,language="Korean",speaker="Sohee",temperature=.7,top_p=.9,instruct="차분하고 자신감 있는 과학 다큐멘터리 해설자. 처음부터 끝까지 같은 낮은 톤과 같은 크기로, 조금 빠르고 또렷하게.")
    sf.write(f"{sys.argv[2]}{i}.wav",w[0],sr); print(i,len(w[0])/sr,flush=True)
