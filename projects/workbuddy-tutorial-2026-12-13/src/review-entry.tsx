import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Segment8,SEGMENT8_FRAMES} from './Segment8';
registerRoot(()=> <Composition id="WorkBuddyContentReview" component={Segment8} durationInFrames={SEGMENT8_FRAMES} fps={30} width={1920} height={1080}/>);
