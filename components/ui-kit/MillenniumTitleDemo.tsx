import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FlowBg} from './FlowBg';
import {ChromeCard} from './ChromeCard';
import {FONTS} from './fonts';
import {Ornament} from './chrome';

const items=[['01','参考图','REFERENCE'],['02','素材','ASSETS'],['03','字体','TYPE']];
export const TitleDemo60:React.FC=()=>{
  const frame=useCurrentFrame(); const {fps}=useVideoConfig();
  const active=Math.min(2,Math.max(0,Math.floor(frame/(fps*3.1))));
  const titleP=spring({frame,fps,config:{damping:16,stiffness:130}});
  return <AbsoluteFill style={{background:'#080B12',overflow:'hidden'}}>
    <FlowBg theme="dark" blur={150} opacity={1.35}/>
    <div style={{position:'absolute',inset:0,fontFamily:FONTS.heading}}>
      <div style={{position:'absolute',top:92,left:0,width:'100%',display:'flex',flexDirection:'column',alignItems:'center',opacity:titleP}}>
        <div style={{display:'flex',alignItems:'center',gap:26}}><Ornament color="rgba(233,185,79,.78)" width={210}/><div style={{fontFamily:FONTS.accent,fontSize:30,letterSpacing:8,color:'#F5F5F3'}}>RECREATE THE ERA</div><Ornament color="rgba(233,185,79,.78)" width={210}/></div>
        <div style={{marginTop:16,fontSize:68,fontWeight:900,fontStyle:'italic',color:'#F5F5F3',textShadow:'0 3px 0 #090a0d,0 0 12px #0008'}}>复刻 <span style={{color:'#F5F5F3'}}>千禧年界面</span></div>
      </div>
      <div style={{position:'absolute',left:220,right:220,top:540,display:'flex',justifyContent:'space-between',gap:46}}>
        {items.map(([num,zh,en],i)=>{
          const at=i*fps*1.55; const p=spring({frame:frame-at,fps,config:{damping:14,stiffness:150,mass:.85}}); const isActive=i===active; const grow=Math.min(1,Math.max(0,(frame-(i*fps*3.1+8))/(fps*.65)));
          return <div key={num} style={{width:620,opacity:Math.min(1,p),transform:`translateY(${(1-p)*70}px) scale(${.9+.1*p})`,position:'relative'}}>
            <ChromeCard title={zh} subtitle={en} number={num} width={620} height={430} layout="card" active={isActive} accent={isActive?'gold':'grey'} animateFrom={null}/>
            {isActive&&<svg width="620" height="430" style={{position:'absolute',inset:0,pointerEvents:'none'}}><rect x="2" y="2" width="616" height="426" rx="43" fill="none" stroke="#E9B94F" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-grow}/></svg>}
          </div>;
        })}
      </div>
      <div style={{position:'absolute',bottom:150,left:0,width:'100%',textAlign:'center',fontSize:34,letterSpacing:5,color:'rgba(255,255,255,.55)'}}>先定风格，再逐点还原细节</div>
    </div>
  </AbsoluteFill>;
};



