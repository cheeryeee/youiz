from pathlib import Path
import json, subprocess as sp

root=Path(__file__).resolve().parents[1]
src=Path('C:/Users/Administrator/Downloads/Generic PnP Monitor (Area) 2026-12-13 11.20 AM.mp4')
dest=root/'public/segment7'
dest.mkdir(exist_ok=True)
# Speech timing comes from segment7-captions.json. Every source is from the
# user-provided recording; short UI pages hold their final frame without loops.
rows=[
 dict(id='intro',from_=0,to=2.4,ranges=[[.4,2.8]],note='WorkBuddy 主界面'),
 dict(id='buddy',from_=5.94,to=16.86,ranges=[[26.0,27.8],[34.5,38.4]],note='全应用检索入口 接 Buddy One 账号关联弹窗'),
 dict(id='consent',from_=23.64,to=26.26,ranges=[[38.4,39.7]],note='Buddy One 授权规则 关联之前核对'),
 dict(id='wechat',from_=26.26,to=32.98,ranges=[[58.0,64.72]],note='助理页 微信助理入口'),
 dict(id='memory',from_=52.12,to=61.6,ranges=[[15.5,19.7]],note='记忆设置入口 云端记忆和本地记忆'),
 dict(id='models',from_=64.96,to=66.5,ranges=[[54.0,55.54]],note='模型设置入口 此镜头仅用于第五项模型引入'),
 dict(id='modelList',from_=66.5,to=69.86,ranges=[[2.4,5.7]],note='复用上一段主对话模型下拉实录 展示实际列表及倍率 未演示完成切换'),
]
for row in rows:
    count=round(row['to']*30)-round(row['from_']*30)
    args=['ffmpeg','-v','error','-y']
    filters=[]
    source=src if row['id']!='modelList' else src.parent/'Generic PnP Monitor (Area) 2026-12-12 03.14 PM.mp4'
    width=1734 if row['id']!='modelList' else 1920
    for i,(a,b) in enumerate(row['ranges']):
        args+=['-ss',str(a),'-t',str(b-a),'-i',str(source)]
        crop='' if row['id']!='modelList' else 'crop=2688:1512:480:500,'
        filters.append(f'[{i}:v]{crop}fps=30,scale={width}:1080,setsar=1,setpts=PTS-STARTPTS[p{i}]')
    filters+=[''.join(f'[p{i}]' for i in range(len(row['ranges'])))+f'concat=n={len(row["ranges"])}:v=1:a=0,tpad=stop_mode=clone:stop_duration=15[v]']
    name='recording-'+row['id']+'.mp4'
    args+=['-filter_complex',';'.join(filters),'-map','[v]','-an','-frames:v',str(count),'-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',str(dest/name)]
    sp.run(args,check=True)
    meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(source)]))['streams'][0]
    row.update(file=name,frames=count,fromFrame=round(row.pop('from_')*30),toFrame=round(row['to']*30),sourceFilename=source.name,sourceWidth=meta['width'],sourceHeight=meta['height'],width=width,height=1080,playbackRate=1,loop=False)
    if row['id']=='modelList':row['crop']=[480,500,2688,1512]
    print(row['id'],count,flush=True)
(root/'projects/segment7-recording-map.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf8')
