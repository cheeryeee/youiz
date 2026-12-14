// Approved CollabTopicOpener plus library Subtitle on genuine user recordings.
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile} from 'remotion';
import {Mp3Opening} from './Mp3Opening';
import {Subtitle} from '../components/ui-kit/Subtitle';
import shots from './minute-shots.json';
const lines:[number,number,string][]=[
 [9.1,10.24,'首先第一步'],[10.38,10.92,'准备工作'],
 [10.92,12.96,'我们先新建一个文件夹'],[13.18,14.52,'叫 WorkBuddy 演示'],
 [14.52,16.58,'把这次要用的音频放进去'],[16.58,17.42,'新建任务时'],
 [17.62,19.22,'工作目录就选这个文件夹'],[19.22,20.16,'给它任务时'],
 [20.28,21.72,'先说四个东西'],[21.72,23.06,'第一个是资料在哪'],
 [23.06,23.92,'我们要做什么'],[23.92,25.44,'最后它要交给我们什么'],
 [25.58,26.88,'哪些地方需要我们确认'],[26.88,28.64,'比如接下来的查资料'],
 [28.64,30.54,'我会把网站的数量'],[30.64,33.68,'表格字段和文件格式都写清楚'],
 [33.84,34.46,'做完以后'],[34.70,36.52,'然后我们发给 WorkBuddy'],
 [36.52,38.98,'然后在设置里找到浏览器操控'],[39.10,40.54,'安装对应的扩展'],
 [40.54,42.00,'再打开控制开关'],[42.14,43.88,'浏览器里显示连接好'],
 [43.88,45.40,'我们就准备完成了'],[45.56,48.56,'电脑操控也需要按照系统提示'],
 [48.56,50.82,'完成授权和安装'],[50.82,53.12,'我们的模型尽量选择可用'],
 [53.12,54.78,'成本比较低的'],[54.88,56.98,'这一段主要是做测试'],
 [56.98,59.52,'然后每段跑完我们记一下'],[59.52,61,'实际用时和消耗'],
 [61.46,1865/30,'后面对比'],
];
export const MinutePreview:React.FC=()=> <AbsoluteFill style={{background:'#15171c'}}>
 <Sequence durationInFrames={273}><Mp3Opening/></Sequence>
 {shots.map(s=><Sequence key={s.file} from={s.from} durationInFrames={s.frames}>
   <OffthreadVideo src={staticFile(s.file)} muted style={{width:'100%',height:'100%',objectFit:'contain'}}/>
 </Sequence>)}
 <Subtitle cues={lines.map(([start,end,text])=>({start,end,text}))}/>
 <Sequence from={273}><Audio src={staticFile('minute/voice.wav')}/></Sequence>
</AbsoluteFill>;
