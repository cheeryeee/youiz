import hashlib
import json
import subprocess
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
FFMPEG='C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe'
RATE=48000
def decode(path):
    raw=subprocess.check_output([FFMPEG,'-v','error','-i',str(path),'-f','f32le','-ar',str(RATE),'-ac','2','pipe:1'])
    return np.frombuffer(raw,dtype='<f4').reshape(-1,2).astype(np.float64)
def db(a):
    return float(20*np.log10(max(np.sqrt(np.mean(a*a)),1e-12)))

voice=decode(ROOT/'public/segment4-narration.wav')
effects=np.zeros_like(voice)
events=[(0,'card-touch',.045)]+[(210,'glass-tap',.045)]*3
events += [(320,'soft-card',.045),(367,'ui-tick',.045),(407,'ui-tick',.045),(467,'ui-tick',.045),
 (509,'card-touch',.045),(605,'text-tap',.045),(676,'text-tap',.035),(746,'text-air',.035),
 (860,'card-touch',.045),(1057,'soft-card',.045),(1066,'ui-tick',.045),(1151,'ui-tick',.045),(1262,'ui-tick',.045),
 (1433,'card-slide',.035),(1547,'card-slide',.035),(1625,'card-slide',.035),(1701,'text-tap',.03)]
records=[]
cache={}
for frame,sound,level in events:
    source=ROOT/'public/sfx'/('card-'+sound+'.wav')
    if sound not in cache:cache[sound]=decode(source)
    gain=level*.35
    start=round(frame/30*RATE)
    count=min(len(cache[sound]),len(voice)-start)
    effects[start:start+count]+=cache[sound][:count]*gain
    records.append({'frame':frame,'sound':sound,'gain':gain,'sha256':hashlib.sha256(source.read_bytes()).hexdigest()})
block=960
active=np.repeat(np.sqrt(np.mean(voice[:len(voice)//block*block].reshape(-1,block,2)**2,axis=(1,2)))>10**(-45/20),block)
active=np.pad(active,(0,len(voice)-len(active)))
checks=[]
for frame in sorted(set(e[0] for e in events)):
    start=round(frame/30*RATE)
    end=min(len(voice),start+round(.5*RATE))
    mask=active[start:end]
    if not mask.any():continue
    v=db(voice[start:end][mask]);s=db(effects[start:end][mask]);margin=v-s
    checks.append({'frame':frame,'voice_dbfs':v,'summed_sfx_dbfs':s,'margin_db':margin})
report={'events':records,'checks':checks,'minimum_margin_db':min(c['margin_db'] for c in checks),
 'all_pass_12db':all(c['margin_db']>=12 for c in checks),'mixed_peak_dbfs':20*np.log10(max(np.max(np.abs(voice+effects)),1e-12)),
 'native_sound_ownership':'Native effects preserved; RecedeStack owns and suppresses child effects; no duplicate manual effect for native action',
 'music':False,'voice_source_speed':1}
(ROOT/'projects/segment4-sfx-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
assert report['all_pass_12db'] and report['mixed_peak_dbfs']<-1
print(json.dumps({k:v for k,v in report.items() if k not in ['events','checks']},ensure_ascii=False),flush=True)

scenes=[
 ('instruction',0,210,'去B站找三条教程','UI-MediaFrame','真实任务指令','UI-GlassCard','真实材料优先'),
 ('fields',210,320,'标题','UI-GlassCard','建议字段并列','UI-SubtopicCards / UI-OptionSelectCard','并列字段在标题一词弹出 不在前一句停顿中叠加'),
 ('scope',320,509,'我限定它','UI-SubtopicCards','范围数量时间逐项点亮','UI-GlassCard / UI-CameraFlight','条件有逐项说明但无操作飞行'),
 ('result',509,605,'屏幕里看到什么','UI-MediaFrame','实际Excel结果','UI-GlassCard / UI-RecedeStack','真实结果保留实际四列'),
 ('browser',605,860,'扩展连好以后','UI-StitchPlate','讲解标签组和鼠标关系','UI-CameraFlight / UI-ChromeCard','单条说明分两次更新且没有软件UI实拍'),
 ('links',860,1057,'检查生成的表格','UI-MediaFrame','真实原链接列','UI-SubtopicCards / UI-GlassCard','展示原链接同时注明作者时间未展示'),
 ('checks',1057,1433,'遇到验证码','UI-SubtopicCards','验证码缺数字广告三项检查','UI-OptionSelectCard / UI-GlassCard','每项有实际处理动作并依次点亮'),
 ('closing',1433,1786,'这次先收三条','UI-RecedeStack','小样本到复用到交付条件','UI-CameraFlight / UI-GlassCard','沿用上一句层层承接不额外拉长动画'),
]
manifest={'audio':'3音频.MP3','frames':1786,'fps':30,'sourceSpeed':1,'scenes':[
 {'id':i,'from':a,'to':b,'trigger':t,'component':c,'action':action,'alternatives':alts,'reason':why,
 'import':'../components/ui-kit/'+c.removeprefix('UI-')+'.tsx'} for i,a,b,t,c,action,alts,why in scenes],
 'gaps':['No live Bilibili search footage','No tab-group or independent-mouse demonstration','No source-page click-through','Actual recorded table has no author or collection timestamp'],
 'facts':['Actual output is XLSX','Actual recorded columns are 标题 点赞 播放 原链接','Requested fuller fields are requirements, not fabricated completed data'],
 'archivedAudio':'MAT-20261212-workbuddy-tutorial-narration-03',
 'materialsCommit':'00148bfe37dcb517ebf45a746e728486d25ef2c3'}
captions=json.loads((ROOT/'src/segment4-captions.json').read_text(encoding='utf-8-sig'))
manifest['sentences']=[{**caption,'scene':next(scene['id'] for scene in manifest['scenes']
    if scene['from']<=round(caption['start']*manifest['fps'])<scene['to'])} for caption in captions]
(ROOT/'projects/segment4-shot-map.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# 浏览器操控逐句动作表','', '原速59.1151秒，1786帧含12帧结尾。顶部标题、背景、字幕和字体沿用库规范。','',
 '|时间|触发词|实际组件及源码|画面动作|候选与取舍|','|---|---|---|---|---|']
for i,a,b,t,c,action,alts,why in scenes:
    lines.append(f'|{a/30:.2f}–{b/30:.2f}|{t}|{c} components/ui-kit/{c.removeprefix("UI-")}.tsx|{action}|{alts}；{why}|')
lines+=['','缺口：实拍没有搜索过程、标签组与鼠标并行、回源点击，以及作者/采集时间。本段用已登记的讲解卡表达要求，不模拟软件操作。','',
 '原卡候选实际演示、源码和源图裁剪证据见 segment4-shot-candidates.md；每个细分字幕时点见 src/segment4-captions.json，关键触发词见 segment4-audio-audit.json。']
(ROOT/'projects/segment4-timeline.md').write_text('\n'.join(lines),encoding='utf-8')
