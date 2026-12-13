from pathlib import Path
import json,subprocess,re
ROOT=Path(__file__).resolve().parents[1]
caps='''0 最后做一次内容复盘
2.44 再生成下周选题
4.44 这里准备三条样例作品数据
8.24 标题和数字都是演示用的
11.38 正式复盘时换成自己的真实记录
14.54 先让它列出每条内容的表现
17.94 再结合刚才收集的资料
20.04 给出下周可以尝试的三个选题
22.54 每个选题说明依据
24.72 还缺什么素材
25.96 以及接下来怎么验证
28.78 只有三条数据
30.16 结论就只讨论这三条
32.10 可以提出猜测
33.50 但要把猜测和表里能直接看见的事实
36.76 这两者分开
38.36 这张表没有发布时间和投流记录
42.42 就不能判断它几点发布最好
44.76 也不能把播放量的差别全归因于选题
49.18 缺的字段先标出来
50.96 下次复盘再补
51.90 结果出来以后
52.82 我们先检查数字有没有抄错
54.92 建议有没有对应到具体的内容
57.62 像继续优化保持更新这种话
59.78 我会让它改成具体动作
61.78 确认这次输出有用以后
63.84 再考虑把同个任务设成每周运行
67.54 设定以后检查运行记录和输出文件
70.50 需要微信收结果
72.04 也要在绑定后单独验证
74.60 每周留下来的复盘记录
76.28 可以继续用来对照和调整下一期内容'''
rows=[(float(a),b) for a,b in [r.split(' ',1) for r in caps.splitlines()]]+[(79.5,'')]
captions=[dict(start=a,end=b,text=t) for (a,t),(b,_) in zip(rows,rows[1:])]
assert all(not re.search(r'[，。；：！？、,.!?;:]',r['text']) for r in captions)
(ROOT/'src/review8-captions.json').write_text(json.dumps(captions,ensure_ascii=False,indent=2),encoding='utf8')
# Single-owner Shouzhuo track: all component-native cues are explicitly disabled.
events=[]
def ev(t,label,action='soft_click',**kw):events.append(dict(action=action,at_sec=t,label=label,gain_db=-17,**kw))
ev(0,'复盘标题板落位')
for t in [4.44+8/30,4.44+13/30,4.44+18/30]:ev(t,'样例播放条按比例生长')
ev(11.38,'真实记录文字出现')
for t in [14.54+8/30,14.54+13/30,14.54+18/30]:ev(t,'样例收藏率条按比例生长')
for t in [17.94,18.14,18.34]:ev(t,'复盘输入资料卡落位')
for t in [20.04,20.04+10/30,20.04+20/30]:ev(t,'候选选题卡落位')
ev(22.54,'选题依据出现')
ev(24.72,'所需素材出现')
ev(25.96,'验证方法出现')
ev(28.78,'三条演示数据结论板落位')
ev(33.5+26/30,'锁定数据事实','select')
for t in [38.36,38.36+18/30]:ev(t,'缺少的字段出现')
for t in [42.42,42.42+70/30,51.9,51.9+91/30]:ev(t,'前项退后新结论进入','whoosh',duration_sec=.40,peak_at_sec=t+.10,easing='spring')
for t in [49.18,49.18+10/30,49.18+30/30]:ev(t,'补充字段流程卡出现')
ev(57.62,'原空泛建议出现')
ev(57.62+65/30,'具体动作卡落位')
ev(61.78+62/30,'确认每周运行条件','select')
ev(67.54,'验证结果底板出现')
for t in [67.54+40/30,67.54+67/30,67.54+106/30]:ev(t,'检查结果类别点亮','click')
ev(74.6,'复盘记录收束板落位')
actions=dict(duration_sec=79.5,seed=20261213,actions=sorted(events,key=lambda e:e['at_sec']))
(ROOT/'projects/review8-actions.json').write_text(json.dumps(actions,ensure_ascii=False,indent=2),encoding='utf8')
subprocess.run(['python','D:/youiz/skills/shouzhuo-sfx/scripts/render_sfx.py',str(ROOT/'projects/review8-actions.json'),'--out',str(ROOT/'public/review8/sfx-uncalibrated.wav')],check=True)
print('Prepared',len(captions),'captions and',len(events),'single-owner sound cues')
