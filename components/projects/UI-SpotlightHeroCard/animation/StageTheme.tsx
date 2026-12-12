import React, {createContext,useContext} from 'react';
export type BackgroundMode='warm'|'white'|'black';
export const StageTheme=createContext<BackgroundMode>('white');
export const useStage=()=>{
 const mode=useContext(StageTheme);
 const dark=mode==='black';
 return {mode,dark,solid:mode!=='warm',bg:dark?'#000000':mode==='white'?'#ffffff':'#efe6d9',ink:dark?'#f7f7f7':mode==='white'?'#222222':'#674b2e',muted:dark?'#a0a0a0':mode==='white'?'#767676':'#9a866e',rule:dark?'#363636':mode==='white'?'#dedede':'#ded3c1'};
};
