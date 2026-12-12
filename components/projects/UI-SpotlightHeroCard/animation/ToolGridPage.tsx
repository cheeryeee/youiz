import React from 'react';
import {Img,staticFile} from 'remotion';
import {FONTS} from './fonts';
import {useStage} from './StageTheme';
export const PAGE_H=1500;
export const CARD={x:781,y:612,w:358,h:320};
import {useContent,SpotlightItem} from './Content';
export type Tool=SpotlightItem;

export const ToolCard:React.FC<{tool?:Tool;hero?:boolean}>=({tool:given,hero=false})=>{
 const content=useContent();
 const tool=given??content.items[4];
 return <div style={{position:'absolute',inset:0,borderRadius:16,background:hero?'#fffaf3':'#fffdf8',border:'1px solid #d8cebe',boxSizing:'border-box',padding:'28px 26px',fontFamily:FONTS.heading,color:'#30281e',overflow:'hidden'}}>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
  <Img src={tool.image ? (/^(https?:|data:|blob:|\/)/.test(tool.image)?tool.image:staticFile(tool.image)) : staticFile('images/tools/'+tool.slug+'.svg')} style={{width:62,height:62,objectFit:tool.imageFit??'contain'}}/>
  <span style={{fontSize:14,color:'#877665',padding:'6px 9px',background:'#f1e9dd',borderRadius:20}}>{tool.category}</span>
 </div>
 <div style={{fontSize:34,lineHeight:1.1,letterSpacing:-0.8,marginTop:24}}>{tool.name}</div>
 <div style={{fontSize:19,color:'#87725d',lineHeight:1.5,marginTop:14}}>{tool.copy}</div>
 <div style={{position:'absolute',left:26,right:26,bottom:26,display:'flex',gap:8}}>
  {tool.tags.map(t=><span key={t} style={{fontSize:14,border:'1px solid #e5d9c6',borderRadius:18,padding:'5px 11px',color:'#8a765e'}}>{t}</span>)}
 </div>
</div>;
};
export const ToolGridPage:React.FC<{focusProgress?:number}>=({focusProgress=0})=> {
 const stage=useStage();
 const content=useContent();
 return <div style={{position:'absolute',width:1920,height:PAGE_H,background:stage.solid?stage.bg:'#f3ede2',fontFamily:FONTS.heading}}>
 <div style={{position:'absolute',left:400,right:400,top:130,display:'flex',justifyContent:'space-between',alignItems:'center',color:stage.solid?stage.ink:'#42382b'}}>
   <div><div style={{fontSize:42}}>{content.pageTitle}</div><div style={{fontSize:19,marginTop:10,color:stage.muted}}>{content.pageSubtitle}</div></div>
   <div style={{fontSize:16,color:stage.muted}}>{content.pageMeta}</div>
 </div>
 <div style={{position:'absolute',left:400,right:400,top:228,height:1,background:stage.rule}}/>
 {content.items.map((tool,i)=><div key={tool.name} style={{position:'absolute',left:400+(i%3)*381,top:256+Math.floor(i/3)*356,width:358,height:320,opacity:stage.solid&&i!==4?1-0.55*focusProgress:1}}><ToolCard tool={tool}/></div>)}
</div>;
};
