from pathlib import Path
import subprocess as sp,json,csv,re,shutil
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[1];O=R/'public/full-retake';O.mkdir(exist_ok=True)
SRC=Path('C:/Users/Administrator/Desktop/WorkBuddy演示'); F=R/'public/fonts/misans/MiSans-Heavy.otf'
font=lambda s:ImageFont.truetype(str(F),s)
def wrap(text,size,width):
 lines=[]
 for part in text.split('\n'):
  line=''
  for c in part:
   if ImageDraw.Draw(Image.new('RGB',(1,1))).textlength(line+c,font=font(size))>width:lines.append(line);line=c
   else:line+=c
  lines.append(line)
 return '\n'.join(lines)
def doc(name,title,text,tag='真实文件摘录',size=38):
 im=Image.new('RGB',(1920,1080),'#f6f7f9');d=ImageDraw.Draw(im)
 d.rectangle((0,0,1920,102),fill='#e9ecf0');d.text((65,30),title,font=font(32),fill='#30343b')
 d.text((65,132),tag,font=font(26),fill='#7c602c')
 d.multiline_text((95,205),wrap(text,size,1720),font=font(size),fill='#20242d',spacing=22)
 im.save(O/(name+'.png'))
doc('sources','资料来源.md','\n'.join((SRC/'资料来源.md').read_text('utf-8-sig').splitlines()[4:19]),size=30)
doc('summary','系统摘要.md',(SRC/'系统摘要.md').read_text('utf-8-sig'),size=42)
doc('summary-meaning','02_内容摘要.md','二 个人观点\n\n用最前沿的大模型 出来的不一定就是最好的作品\n成品取决于人的审美和能力 AI 只能兜住下限\n\n不用刻意追求一键生成\n最重要的是提升个人能力和审美\n\n以上为原文件中的个人观点摘录',size=42)
doc('transcript-point','01_逐字稿.md','你用最前沿的大模型\n你出来的不一定就是最好的作品\n\n逐字稿原话\n对照摘要时保留原意',size=46)
doc('todo','03_待办.csv','第 3 条\n\n有不会的问题可私信大勇或在评论区留言\n大勇会一一回答\n\n负责人  大勇（回答） 提问者未提及\n日期  未提及\n来源时间  03:00–03:48',size=40)
doc('unmentioned','03_待办.csv','第 2 条\n\n提升个人能力和审美 不刻意追求一键生成\n\n负责人  未提及\n日期  未提及\n\n缺少的信息不能补成已确定的安排',size=42)
doc('files','录音整理的四份文件','01_逐字稿.md\n\n02_内容摘要.md\n\n03_待办.csv\n\n04_待确认.md',tag='用户已提供的真实文件',size=48)
doc('example','01_逐字稿.md','比如说\n一个 AI 设计师用 AI 去做一个 IP\n\n这是举例\n对照摘要时也保留举例的边界',size=46)
doc('cli','CodeBuddy Code · 命令行工具','适用人群\n已经使用 Codex 或 Claude Code 的开发者\n\n通过命令给工具分配开发任务\n\n桌面 WorkBuddy 与命令行工具\n功能范围需要分开确认',tag='口播补充说明 不是终端执行记录',size=44)
doc('schedule','定时任务 · 核对清单','先手动跑通一个具体任务\n\n再设定每天或每周的运行时间\n\n检查运行记录 成功与失败 输出文件\n\n微信收结果需要绑定后单独验证',tag='操作说明 当前没有运行成功的实录',size=43)
doc('demo','样例作品数据.csv','标题                           播放量    点赞    收藏\n\n网页资料收集教程         1200         36        60\nAI工具案例展示              2600         78        26\n口播整理流程                    900         18          9',tag='演示数据 不是真实账号运营结果',size=40)
doc('rates','内容复盘.md · 指标计算','点赞率 = 点赞数 ÷ 播放量 × 100%\n收藏率 = 收藏数 ÷ 播放量 × 100%\n\n网页资料收集教程     点赞率 3%     收藏率 5%\nAI工具案例展示          点赞率 3%     收藏率 1%\n口播整理流程                点赞率 2%     收藏率 1%\n\n样例只包含三条记录 结论范围也只有这三条',tag='演示数据 按样例表计算 不是 WorkBuddy 执行记录',size=39)
doc('topics','下周选题.csv · 候选示意','1 浏览器资料收集：怎样核对来源\n   依据 样例收藏率较高  素材 原网页与表格\n   验证 真实发布后记录收藏率\n\n2 一个 AI 工具任务从输入到交付\n   依据 样例播放量较高  素材 完整任务实录\n   验证 与同类内容对照\n\n3 录音转文档的三个核对点\n   依据 待确认内容需要核对  素材 原音频与逐字稿\n   验证 看观众是否能按步骤完成',tag='演示候选 未经真实账号数据验证',size=32)
doc('review-inputs','本次内容复盘的输入','样例作品数据.csv\n\n视频资料.csv 与 资料来源.md\n\n02_内容摘要.md\n\n每个候选选题写明 依据 素材 验证方法',tag='演示流程说明',size=45)
doc('facts','内容复盘.md · 事实与推测','数据事实\n样例中的资料收集教程 收藏率为 5%\n\n推测\n详细步骤可能更适合被收藏\n\n待验证\n增加真实作品记录后 再比较同类选题',tag='演示数据 推测不能写成已证实结论',size=45)
doc('missing','内容复盘.md · 缺少的信息','发布时间     未记录\n投流记录     未记录\n\n无法据此判断几点发布最好\n不能把播放量差别全归因于选题\n\n下次复盘补齐字段',tag='演示表的已知边界',size=45)
doc('actions','复盘建议 · 改成具体动作','空泛建议\n继续优化 保持更新\n\n具体动作示例\n补录一次 从表格返回来源网页的核对过程\n下一条教程保留相同统计口径 对照收藏率',tag='演示建议 实际发布效果待验证',size=44)
doc('reference','本期参考教程','Leaf 整理的 WorkBuddy 教程\n\nhttps://x.com/leaf_sanren/status/2127711989682295062\n\n本片按用户的电脑与已有实录演示\n设置入口和费用以实际界面为准',tag='参考链接',size=34)
# Actual collected CSV rendered without impersonating a software result screen.
rows=list(csv.DictReader((SRC/'视频资料.csv').open(encoding='utf-8-sig')))
txt=''
for i,row in enumerate(rows):
 txt+=f"{i+1}  {row['UP主']}   播放量 {row['页面显示的播放量']}\n{row['标题'][:43]}\n{row['视频链接']}\n\n"
doc('csv','视频资料.csv',txt,tag='真实采集文件 采集时间 2026-12-12 15:52:41',size=30)
# Safe raw settings clips: recording annotations are not fake controls.
raw=Path('D:/youiz-materials/videos/MAT-20261213-workbuddy-settings-source.mp4')
for name,at,dt in [('buddy',34.5,5.2),('search',21,6.8),('memory',15.5,4.2),('wechat',58,7),('models',54,3.5)]:
 sp.run(['ffmpeg','-v','error','-y','-ss',str(at),'-i',str(raw),'-t',str(dt),'-an','-vf','scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30','-c:v','libx264','-preset','ultrafast','-crf','18',str(O/(name+'.mp4'))],check=True)
# Outro from the previously approved component, once only.
old=R/'out/WorkBuddy-closing-1080p.mp4'
info=json.loads(sp.check_output(['ffprobe','-v','error','-show_format','-of','json',str(old)]));start=float(info['format']['duration'])-5
sp.run(['ffmpeg','-v','error','-y','-ss',str(start),'-i',str(old),'-t','5','-c:v','libx264','-preset','ultrafast','-crf','18','-c:a','pcm_s16le',str(O/'outro.mov')],check=True)
print('Real document excerpts, marked demo review sheets, settings clips and approved outro prepared',flush=True)
