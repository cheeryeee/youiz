import React from 'react';
import {AbsoluteFill,Audio,Sequence,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {SpotlightHeroCard as SpotlightMotion} from './animation/SpotlightHeroCard';
import {PageCam2D} from './animation/PageCam2D';
import {ToolGridPage,PAGE_H} from './animation/ToolGridPage';
import {FONTS} from './animation/fonts';
import {StageTheme,useStage} from './animation/StageTheme';
import {Content,DEFAULT_CONTENT,SpotlightContent} from './animation/Content';
export {DEFAULT_SPOTLIGHT_ITEMS} from './animation/Content';
export type {SpotlightItem} from './animation/Content';
export const SPOTLIGHT_HERO_CARD_DURATION=228;
export const SPOTLIGHT_HERO_CARD_ACTION_DURATION=180;
export type SpotlightHeroCardProps=Partial<SpotlightContent>&{
 showIntro?:boolean;withSfx?:boolean;sfxSrc?:string;
};
const INTRO=48;
const Intro:React.FC<{text:string}>=({text})=>{
 const stage=useStage(),f=useCurrentFrame();
 const opacity=interpolate(f,[0,8,32,46],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill>
  <PageCam2D page={<ToolGridPage/>} pageH={PAGE_H} keys={[{frame:0,cx:960,cy:600,zoom:0.8,rotX:0,rotY:0,rotZ:0,persp:1200},{frame:48,cx:960,cy:600,zoom:0.8,rotX:0,rotY:0,rotZ:0,persp:1200}]} bg={stage.bg}/>
  <div style={{position:'absolute',left:0,right:0,top:64,textAlign:'center',opacity,fontFamily:FONTS.heading,fontSize:42,color:stage.ink,textShadow:'none'}}>{text}</div>
 </AbsoluteFill>;
};
export const SpotlightHeroCard:React.FC<SpotlightHeroCardProps>=({
 showIntro=true,withSfx=true,sfxSrc='sfx/shouzhuo-spotlight.wav',...overrides
})=>{
 const content={...DEFAULT_CONTENT,...overrides};
 if(content.items.length!==9)throw new Error('SpotlightHeroCard expects nine items; item 4 is the hero at the center.');
 const introFrames=showIntro?INTRO:0;
 const audio=/^(https?:|data:|blob:|\/)/.test(sfxSrc)?sfxSrc:staticFile(sfxSrc);
 return <StageTheme.Provider value="white"><Content.Provider value={content}>
  <AbsoluteFill style={{background:'#ffffff'}}>
   {showIntro&&<Sequence durationInFrames={INTRO}><Intro text={content.introText}/></Sequence>}
   <Sequence from={introFrames} durationInFrames={SPOTLIGHT_HERO_CARD_ACTION_DURATION}><SpotlightMotion/></Sequence>
   {withSfx&&<Audio src={audio} trimBefore={showIntro?0:INTRO}/>}
  </AbsoluteFill>
 </Content.Provider></StageTheme.Provider>;
};
export default SpotlightHeroCard;
