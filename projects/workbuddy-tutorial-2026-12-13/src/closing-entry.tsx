import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Closing9,CLOSING_FRAMES} from './Closing9';
registerRoot(()=> <Composition id="WorkBuddyClosing" component={Closing9} durationInFrames={CLOSING_FRAMES} fps={30} width={1920} height={1080}/>);
