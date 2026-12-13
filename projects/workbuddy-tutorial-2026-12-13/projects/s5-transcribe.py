from pathlib import Path
import subprocess,json,numpy as np
from faster_whisper import WhisperModel
audio=subprocess.check_output(['ffmpeg','-v','error','-i','C:/Users/Administrator/Downloads/4音频.MP3','-ar','16000','-ac','1','-f','f32le','-'])
model=WhisperModel('medium',device='cpu',compute_type='int8',cpu_threads=6,local_files_only=True)
words=[]
for s in model.transcribe(np.frombuffer(audio,dtype='float32'),language='zh',beam_size=3,word_timestamps=True,initial_prompt='简体中文，电脑操控，Windows，处理器，WorkBuddy，浏览器操控，屏幕识别，消耗明细。')[0]:
    print(round(s.start,2),round(s.end,2),s.text,flush=True)
    words.extend([[round(w.start,2),round(w.end,2),w.word] for w in s.words])
    Path('projects/segment5-words.json').write_text(json.dumps(words,ensure_ascii=False),encoding='utf8')
