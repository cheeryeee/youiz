from pathlib import Path
import json,subprocess
import numpy as np
from faster_whisper import WhisperModel
R=Path(__file__).resolve().parents[1]
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4,local_files_only=True)
rows=[]
for offset,length in [(60,65),(125,65),(190,65),(255,65),(320,65),(385,34)]:
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-ss',str(offset),'-i',r'C:/Users/Administrator/Downloads/12月14日.MP3','-t',str(length),'-ar','16000','-ac','1','-f','f32le','-']),np.float32)
 segments,_=m.transcribe(x,language='zh',beam_size=5,word_timestamps=True,initial_prompt='WorkBuddy B站 浏览器操控 电脑操控 Windows 系统摘要 逐字稿 Buddy One 腾讯文档 腾讯会议 ima CodeBuddy Code Codex Claude Code 定时任务 记忆 模型 消耗明细 内容复盘 样例数据')
 for s in segments:
  rows.append({'start':round(s.start+offset,3),'end':round(s.end+offset,3),'text':s.text,'words':[{'word':w.word,'start':round(w.start+offset,3),'end':round(w.end+offset,3)} for w in s.words]})
  (R/'projects/full-retake-transcript.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),'utf-8')
  print(f'{s.start+offset:.2f}-{s.end+offset:.2f} {s.text}',flush=True)
