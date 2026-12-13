from pathlib import Path
import json,subprocess as sp
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parents[1];P=ROOT/'public/revision'
q=json.loads((ROOT/'src/segment6-quotes.json').read_text(encoding='utf8'))
font=lambda n:ImageFont.truetype(str(ROOT/'public/fonts/misans/MiSans-Heavy.otf'),n)
def doc(name,label,content):
 im=Image.new('RGB',(1300,560),'#ffffff');d=ImageDraw.Draw(im)
 d.text((55,35),label,font=font(34),fill='#6a7079')
 size=46 if len(content)<100 else 43
 lines=[]
 for part in content.split('\n'):
  line=''
  for c in part:
   if d.textlength(line+c,font=font(size))>1180:lines.append(line);line=c
   else:line+=c
  if line and line[0] in '。，；：！？' and lines:
   lines[-1]+=line
  else:lines.append(line)
 assert len(lines)*(size+15)<440,(name,lines)
 d.multiline_text((55,112),'\n'.join(lines),font=font(size),spacing=15,fill='#17191e')
 im.save(P/('doc-'+name+'.png'))
for name,label in [('person','01_逐字稿.md · 人名原文'),('model','01_逐字稿.md · 模型名原文'),('point','01_逐字稿.md · 原话'),('idea','02_内容摘要.md · 个人观点'),('example','01_逐字稿.md · 举例'),('action','01_逐字稿.md · 明确提出的行动'),('focus','02_内容摘要.md · 判断依据')]:doc(name,label,q[name])
doc('cli','CodeBuddy Code · 指令示例','列出这个项目的启动步骤\n\n命令行工具的能力范围单独确认')
doc('inputs','本次复盘的输入文件','视频资料.csv\n资料来源.md\n02_内容摘要.md')
doc('demo','样例作品数据.csv · 演示数据','网页资料收集教程    播放 1200    赞 36    藏 60\nAI工具案例展示        播放 2600    赞 78    藏 26\n口播整理流程            播放 900      赞 18    藏 9')
doc('missing','当前演示表没有这些字段','发布时间    未记录\n投流记录    未记录\n\n下次复盘补齐后 再作比较')
doc('schedule','每周复盘 · 使用条件','先手动完成一次\n确认输出有用\n再考虑设成每周运行')
doc('loop','复盘记录 · 下一期继续对照','保留本周输入和输出\n记录核对后的数字和建议\n下一期带着记录再比较')
doc('reading','本期参考教程','Leaf 整理的 WorkBuddy 教程\n\n原文链接已放在视频预览页')
# User's genuine WorkBuddy mascot from the supplied screenshot; no invented logo.
Image.open(ROOT/'public/workbuddy.png').crop((1161,305,1241,359)).save(P/'workbuddy-icon.png')
movie=next(Path('C:/Users/Administrator/Desktop/WorkBuddy演示').glob('12月11日*.mp4'))
for name,at,dt in [('source-name',4.82,2.1),('source-example',39.42,4.1),('source-action',223.34,3.3)]:
 sp.run(['ffmpeg','-v','error','-y','-ss',str(at),'-i',str(movie),'-t',str(dt),'-an','-vf','scale=1344:756,fps=30','-c:v','libx264','-preset','fast','-crf','17','-g','30',str(P/(name+'.mp4'))],check=True)
print('Actual document excerpts and original narrated video clips prepared',flush=True)
