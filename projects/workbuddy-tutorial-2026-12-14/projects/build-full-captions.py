from pathlib import Path
import json,re
R=Path(__file__).resolve().parents[1]
rows=json.loads((R/'projects/full-retake-transcript.json').read_text('utf8'))
# Correct recognition errors from the supplied script and the recorded sentence boundaries.
replacements={
62.28:'第三项 浏览器操控',64.66:'那么我会先让它去 B 站找三条 WorkBuddy 教程',70.28:'整理成表格 每条保',73.12:'每条保留标题作者链接和播放量',77.56:'我限定它按当前搜索结果取三条相关视频',81.12:'把时间留下来',83.36:'这样它就会依据在屏幕里搜索到的内容',87.6:'根据我的要求在表格上填写内容',90.9:'扩展连接好以后',92.3:'WorkBuddy 会自己在浏览器的标签页组操作网页',96.64:'浏览器操控不会占用我们的系统鼠标',99.92:'所以还可以用电脑干其他事情',102.24:'接下来是检查它生成的表格',105.3:'我会点一下回原页面',107.92:'然后对一下标题作者链接',110.82:'遇到验证码就由我来把它处理一下',114.28:'还要看一下它有没有把广告或者其他无关的结果算进去',118.78:'我们需要的是能回到原页面核对的资料',122.36:'这次主要有三条',125:'我们来核对一下 然后 四 电脑操控 这一项 电脑操控',132.08:'这次让它打开 Windows 的系统信息 读取系统版本处理器和内存',138.24:'整理成三行文字 读出的内容直接和页面上的信息核对',143.3:'运行时它要截图识别界面 然后点哪里',147.36:'这段时间需要把鼠标交给它 等它操控 等它结束后我们再继续操作',153.68:'网页里能完成的任务 一般优先用浏览器操控',157.2:'需要调用本地软件时再用电脑操控 然后最后一个 经测试发现',163.92:'电脑操控的屏幕识别单独可能会付费 即使对话里选的免费模型',170.22:'也不一定能判断它整个任务免费 所以跑完以后我们要到消耗明细里查看实际账单',176.96:'这一段主要检查它有没有完成指定的操作 读出的信息有没有对应',182.14:'第五是录音转成文档 第三项 会议录音和自己的口播都可以拿来整理',190:'用自己的音频演示 把我刚才的视频文件放进工作文件夹',196.16:'也就是我的口播文件 我们需要让它交四份东西',200.56:'逐字稿 内容摘要 明确提到的待办以及还需确认的',204.94:'因为我这段是口播视频 里面没有负责人或者截止日期',209.54:'就不能编一个 生成以后我们先检查我口播里的专有名词',215.64:'我提到的模型名字和人名产品名',218.44:'然后再看一下摘要 有没有把我的观点改掉',221.52:'逐字稿尽量让它保留我原来的意思',226.24:'不要让它改掉我的意思',228.26:'接着再看待办 哪些是我要去做的',232.84:'哪些只是我做举例',234.54:'这一点要让 AI 分清楚 然后我们核对',238.52:'然后后面这些音频处理可能会另外计费',242.2:'拿到文字后可以继续整理提纲制作字幕',246.34:'或者为后面的内容复盘材料',248.88:'其余的六项功能',251.66:'第一项是 Buddy One',253.76:'像',255:'腾讯文档 腾讯会议 ima 这些产品你可以关联自己的账号',259.16:'然后你可以跨产品检索',261.06:'想让它往文档写内容 就得开对应的连接器',265.2:'然后这前提是你把账号先关联了',268.18:'第二项是微信派活',270.36:'绑定助理以后可以在微信里给电脑上的 WorkBuddy 发任务',274.68:'不过前提是电脑必须开着联网',276.84:'然后 WorkBuddy 也打开了正在运行',279.2:'第三项是定时任务',281.88:'适合每天或每周重复做的工作',285.12:'先手动跑通 然后再去设时间',287.5:'第四项是记忆',289.42:'它会整理你说过的偏好和项目背景',292.36:'后续对话会参考这些信息',294.92:'到设置里可以查看修改',297.06:'写错过时的需要我们自己纠正',299.64:'第五项是模型',301.82:'切换时看当前支持的列表和倍率',306.1:'整理表格提取资料这些任务',308.54:'可以试低成本的模型',310.88:'如果满足不了你的要求',312.76:'再调更高的',314.26:'第六项是命令行',315.68:'如果你已经在用 Codex 或者 Claude Code',318.36:'可以了解它们同团队的',320:'CodeBuddy Code 它是另外一个偏开发的命令行工具',324.36:'可以通过命令行给它任务',326.7:'它和桌面 WorkBuddy 的功能范围有些不一样',330.46:'然后根据你自己的工作来选',333.28:'最后做一次内容复盘 再生成下周选题',337.26:'我们准备三条样例作品数据',340.02:'标题和数据都是演示用的',342.44:'先让它列出每条内容的表现',344.96:'再结合刚才的资料',346.92:'给出下周可以尝试的三个选题',349.24:'每个选题说明依据 缺什么 怎么验证',353.16:'然后只有三条',354.68:'然后这一张表里没有提到我的发布时间和投流记录',359.68:'我们就不能依此判断',361.28:'几点发布就是最好的',363.48:'然后我们也不能全归因于选题',367.22:'主要还是看我们的内容怎么样',369.1:'结果出来以后我们就核对一下',371.54:'没有太大问题的话',374.72:'我们就考虑把这些任务设成每周运行',379.18:'设定以后检查运行记录输出文件',385:'需要微信收结果',386.56:'也可以把微信绑定后再单独验证',389.48:'然后我们每周留下的复盘记录',391.84:'可以继续用来调整下一期的内容',394.98:'最后',395.7:'这期先用这几个任务 把 WorkBuddy 的具体用法过一遍',401:'你可以从手头有的材料开始',404.08:'然后把输入和交付的文件说清楚',407.26:'然后跑完之后',408.56:'检查结果',409.42:'查看实际的费用',411.28:'再决定你要不要做成一个固定的流程',413.46:'这期视频到此结束',415.1:'需要整理的相关文章可以进群领取',
}
# Retain the approved first minute without rebuilding its caption/audio timing.
cues=[]
for row in rows:
 if row['start']<62.28:continue
 text=replacements.get(row['start'],row['text'])
 # Divide at spoken boundaries first, then at readable word-length limits.
 parts=text.split(' ');chunks=[];line=''
 for part in parts:
  if line and len(line+part)>18:chunks.append(line);line=''
  if len(part)>21:
   if line:chunks.append(line);line=''
   # Use recognized source words to avoid arbitrary splits inside names.
   while len(part)>20:chunks.append(part[:18]);part=part[18:]
  line+=((' ' if line and re.search('[A-Za-z]',line[-1:]+part[:1]) else '')+part)
 if line:chunks.append(line)
 weights=[len(c.replace(' ','')) for c in chunks];total=sum(weights);cursor=row['start']
 for i,(chunk,w) in enumerate(zip(chunks,weights)):
  end=row['end'] if i==len(chunks)-1 else cursor+(row['end']-row['start'])*w/total
  cues.append(dict(start=round(cursor,3),end=round(end,3),text=chunk));cursor=end
# Tight manual boundaries where recorded false starts were removed later by EDL.
cues=[c for c in cues if not (70.28<=c['start']<73.12 or 125<=c['start']<132.08 or 182.14<=c['start']<190)]
cues += [dict(start=70.28,end=71.6,text='整理成表格'),dict(start=125,end=126.5,text='我们来核对一下'),dict(start=126.76,end=127.22,text='然后'),dict(start=127.9,end=129.44,text='四 电脑操控'),dict(start=182.14,end=185.08,text='第五是录音转成文档'),dict(start=186.42,end=189.26,text='会议录音和自己的口播都可以拿来整理')]
cues.sort(key=lambda c:c['start'])
assert all(not re.search('[，。！？；：、!?;]',c['text']) for c in cues)
(R/'src/full-retake-captions.json').write_text(json.dumps(cues,ensure_ascii=False,indent=2),'utf8')
print(len(cues),'corrected source-time captions',flush=True)
