from pathlib import Path
import subprocess as sp,json,shutil
from PIL import Image,ImageFilter
import numpy as np
D=Path('C:/Users/Administrator/Downloads')
src=next(D.glob('*Area*12-13*11.20*.mp4'))
def run(*a): sp.run(['ffmpeg','-y','-v','error',*map(str,a)],check=True)
def ts(t):
 n=round(t*100);return f'0:{n//6000:02}:{n//100%60:02}.{n%100:02}'
end=103.466667
caps="""0 接下来这六项
1.9 先把用途说清楚
3.6 按自己工作选择
5.94 第一项 Buddy One
7.8 资料已经放在腾讯文档
10.1 腾讯会议 ima 这些产品里
12.7 可以关联自己的账号
14.45 再跨产品检索
16.86 结果要看来源
18.45 想让它往文档里写内容
20.9 就得另外开对应的连接器
23.64 账号关联前先看清当前页面的规则
26.26 第二项是微信派活
28.5 绑定助理后
29.7 可以在微信里给电脑上的 Buddy 发任务
32.98 前提是电脑开着联网
34.6 Buddy 也正在运行
36.28 发完任务还要看它有没有完成
39.24 第三项定时任务
40.98 适合每天或每周重复做的工作
43.9 先手动跑通再设时间
46.66 之后去运行记录里看
48.2 成功失败和输出文件
50 不能只看任务已经建好了
52.12 第四项记忆
54 它会整理你说过的偏好和项目背景
57.12 后续对话会参考这些信息
59.4 到设置里可以查看修改
61.6 写错的过时的内容需要自己纠正
64.96 第五项模型
66.5 切换时看当前支持的列表和倍率
69.86 整理表格提取资料这些任务
71.9 可以先试低成本的模型
74.04 结果满足要求后再继续使用
76.4 实际的花费去消耗明细里查看
79.16 第六项命令行
80.9 如果你已经在用 Codex 或者 Claude Code
83.8 可以了解同团队的 CodeBuddy Code
87 它是另一个偏开发的命令行工具
89.6 可以通过命令行给它任务
91.84 它和桌面 WorkBuddy 的功能范围
93.9 要分开确认
95 不能默认桌面的每个能力
96.6 都在终端里可以调用
98.52 这六项我们先知道它各自管什么
100.94 做具体任务时再打开它对应的能力"""
C=[(float(a),b) for a,b in (l.split(' ',1) for l in caps.splitlines())]+[(end,'')]
ass=r"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: A,Microsoft YaHei,60,&H00FFFFFF,&H00FFFFFF,&H00130B09,&H90000000,-1,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
gold='69C7FF';white='FAF7FF';dim='CDC5C5'
def put(a,b,x,y,s,size=58,col=white,opts='',level=3):
 global ass
 ass+=fr'Dialogue: {level},{ts(a)},{ts(b)},A,,0,0,0,,{{\move({x},{y+18},{x},{y},0,280)\fad(170,70)\fs{size}\c&H{col}&{opts}}}{s}'+'\n'
def box(a,b,x,y,w,h,fill='302923',edge='65594F'):
 put(a,b,x-w//2,y-h//2,f'm 18 0 l {w-18} 0 q {w} 0 {w} 18 l {w} {h-18} q {w} {h} {w-18} {h} l 18 {h} q 0 {h} 0 {h-18} l 0 18 q 0 0 18 0'.replace('q','l'),1,fill,fr'\an7\p1\bord2\3c&H{edge}&',1)
def title(a,b,en,cn):
 put(a,b,960,61,en,27,dim,r'\fsp4')
 put(a,b,960,142,cn,78,gold,r'\i1\shad4')
def row(a,b,items,times):
 for i,(s,t) in enumerate(zip(items,times)):
  x=420+540*i
  box(t,b,x,519,480,335)
  put(t,b,x,449,'0'+str(i+1),43,gold)
  put(t+.1,b,x,555,s,58)
  if i:put(t,b,x-270,519,'›',70,gold)
def grid(a,b,last):
 for i,(s,t) in enumerate(zip(['Buddy One','微信派活','定时任务','记忆','模型','命令行'],['跨产品查资料','手机发任务','重复执行','保留偏好','比较成本','终端派活'])):
  x=435+i%3*525;y=380+i//3*300;u=a+.21*i
  box(u,b,x,y,482,262)
  put(u,b,x,y-38,t if last else s,56,gold)
  put(u+.12,b,x,y+51,s if last else t,40,dim)
def line(a,b,y,l,r):
 box(a,b,960,y,1360,155)
 put(a,b,560,y,l,44,gold)
 put(a+.1,b,1110,y,r,49)
title(0,5.94,'WORKBUDDY    /    TOOLKIT','六项功能   按需选择')
grid(0,5.94,False)
title(5.94,26.26,'01    /    BUDDY ONE','跨产品检索资料')
put(5.94,16.86,960,271,'Buddy One',60)
row(6,16.86,['腾讯文档','腾讯会议','ima'],[7.5,9.9,11])
put(12.6,16.86,960,802,'关联账号    →    一次检索多个来源',53,gold)
line(16.86,26.26,332,'查资料','点开来源核对原文')
line(18.45,26.26,525,'写入文档','另开对应连接器')
line(23.46,26.26,718,'关联之前','先看页面授权规则')
title(26.26,39.24,'02    /    WECHAT','微信派活')
box(29.8,39.24,1170,366,952,150,'B0E7AE','B0E7AE')
put(29.85,39.24,1170,366,'帮我整理今天的资料',55,'27201A')
put(29.8,39.24,960,253,'消息示例',33,dim)
box(32.9,39.24,765,571,1100,158)
put(32.9,39.24,765,571,'电脑开机   +   联网   +   Buddy 运行中',49)
put(36.2,39.24,960,780,'发出后再检查任务结果',58,gold)
title(39.24,52.12,'03    /    SCHEDULE','定时任务')
put(39.24,46.6,960,300,'每周整理一次资料',57)
for i,s in enumerate('一二三四五六日'):
 x=390+190*i;u=39.6+.17*i
 box(u,46.6,x,506,156,170,gold if not i else '302923')
 put(u,46.6,x,506,s,60,'222222' if not i else white)
put(43.75,46.6,960,733,'先手动跑通    →    再设置每周一执行',54,gold)
line(46.6,52.12,328,'运行记录','检查成功或失败')
line(48,52.12,522,'输出文件','打开文件核对内容')
put(49.9,52.12,960,742,'创建任务 ≠ 执行成功',57,gold)
title(52.12,64.96,'04    /    MEMORY','记忆与偏好')
line(52.12,57.15,415,'偏好示例','字幕不加标点')
line(54.8,57.15,620,'项目背景','WorkBuddy 横屏教程')
put(61.55,64.96,960,839,'发现过时记录就及时修改',46,gold)
title(64.96,79.16,'05    /    MODELS','选择模型时看成本和效果')
row(69.85,76.35,['整理表格','低成本试跑','核对结果'],[69.85,71.8,73.9])
put(76.35,79.16,960,421,'模型倍率  ≠  最终花费',86)
put(76.6,79.16,960,627,'到消耗明细查看实际账单',58,gold)
title(79.16,98.52,'06    /    COMMAND LINE','命令行工具')
put(79.16,86.9,960,386,'Codex     /     Claude Code',71)
put(83.45,86.9,960,594,'CodeBuddy Code',100,gold)
box(86.9,91.84,960,526,1420,428,'191510')
put(86.9,91.84,960,402,'CodeBuddy Code     /     任务示例',41,dim)
for i,c in enumerate('列出这个项目的启动步骤'):
 put(87.6+.155*i,91.84,644+58*i,570,c,54,'AAEDAE')
put(87.4,91.84,548,570,'>',66,gold)
line(91.84,98.52,372,'桌面端','WorkBuddy')
line(92.6,98.52,564,'命令行','CodeBuddy Code')
put(94.4,98.52,960,784,'分别确认两端支持的功能',56,gold)
title(98.52,end,'WORKBUDDY    /    TOOLKIT','按任务选工具')
grid(98.52,end,True)

srt=''
def stamp(t):return '0'+ts(t).replace('.',',')+'0'
for i,((a,l),(b,_)) in enumerate(zip(C,C[1:])):
 put(a,b,960,975,l,55,white,r'\bord3\shad3',5)
 srt+=f'{i+1}\n{stamp(a)} --> {stamp(b)}\n{l}\n\n'
Path('out/seven.ass').write_text(ass,encoding='utf8')
(D/'WorkBuddy-第七段-六项功能.srt').write_text(srt,encoding='utf-8-sig')
y,x=np.mgrid[0:270,0:480]
bg=np.array([8,11,18])+np.exp(-((x-326)/183)**2-((y-63)/108)**2)[:,:,None]*[75,36,7]+np.exp(-((x-92)/176)**2-((y-216)/120)**2)[:,:,None]*[41,10,15]
Image.fromarray(bg.astype('uint8')).resize((1920,1080)).save('out/bg7.png')
args=['-loop',1,'-framerate',30,'-i','out/bg7.png','-i',D/'6音频.MP3']
f='[0:v]format=yuv420p[v0];'
for i,(at,start,length) in enumerate([(26.26,62.55,3.54),(57.15,14.9,4.4),(64.96,54,4.89)]):
 args+=['-ss',start,'-t',length,'-i',src]
 f+=f'[{i+2}:v]fps=30,scale=1080:-2,setsar=1,setpts=PTS-STARTPTS+{at}/TB[c{i}];[v{i}][c{i}]overlay=(W-w)/2:195:eof_action=pass:repeatlast=0[v{i+1}];'
f+="[v3]ass=out/seven.ass[v];[1:a]atrim=end=103.466667,aresample=48000,afade=t=out:st=103.36:d=0.1[vo];"
aud='[vo]'
for i,t in enumerate([0.15,5.94,16.86,26.26,29.85,39.24,46.6,52.12,57.15,64.96,69.85,79.16,86.9,91.84,98.52]):
 args+=['-i','public/sfx/card-'+['soft-card','glass-tap','ui-tick'][i%3]+'.wav']
 f+=f'[{5+i}:a]volume=0.085,adelay={round(t*1000)}:all=1[a{i}];'
 aud+=f'[a{i}]'
f+=aud+'amix=inputs=16:duration=first:normalize=0,alimiter=limit=0.92:level=0[a]'
out=Path('out/WorkBuddy-six-tools-v2.mp4')
run(*args,'-filter_complex',f,'-map','[v]','-map','[a]','-t',end,'-c:v','libx264','-preset','veryfast','-crf',17,'-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out)
print('rendered',flush=True)
from io import BytesIO
sheet=Image.new('RGB',(1440,1350))
for i,t in enumerate([3,14,24,28,37,45,50,56,60,67,75,82,91,97,102]):
 im=Image.open(BytesIO(sp.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',str(out),'-vf','scale=480:-2','-frames:v','1','-f','image2pipe','-vcodec','png','-'])))
 sheet.paste(im,(480*(i%3),270*(i//3)))
sheet.save('out/preview7.jpg',quality=94)
