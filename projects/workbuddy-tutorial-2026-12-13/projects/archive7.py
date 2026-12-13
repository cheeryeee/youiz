from pathlib import Path
s=Path('projects/archive-segment6.mjs').read_text(encoding='utf8')
s=s[:s.index('const files=')]+"""const files=[
['audio','tutorial-narration-06','六项功能与内容复盘口播','C:/Users/Administrator/Downloads/6音频.MP3','6音频.MP3'],
...['wechat','memory','models'].map((id,i)=>['video','settings-'+id,['微信助理入口','记忆设置','模型列表'][i],base+'/'+id+'.mp4','Generic PnP Monitor (Area) 2026-12-13 11.20 AM.mp4'])
];
"""+s[s.index('const paths='):]
s=s[:s.index('const web=')]+s[s.index('const remote='):]
s=s.replace('segment6','segment7').replace('MAT-20261212','MAT-20261213').replace('录音转文档','六项功能').replace('内容摘要','设置').replace('audio-request','settings-wechat').replace('narration-05','narration-06').replace('任务录屏裁剪或CSV原文摘录，人名以原片为准','原始设置录屏片段').replace("'2026-12-12'","'2026-12-13'")
Path('projects/archive-segment7.mjs').write_text(s,encoding='utf8')
