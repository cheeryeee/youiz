import React from 'react';
import {Composition, registerRoot, Sequence} from 'remotion';
import {Opening} from './Opening';
import {Segment2,SEGMENT2_FRAMES} from './Segment2';
import {Segment3,SEGMENT3_FRAMES,PREPARATION_FRAMES} from './Segment3';
import {Segment4,SEGMENT4_FRAMES} from './Segment4';
import {Segment5,SEGMENT5_FRAMES} from './Segment5';

function Tutorial(){return <><Sequence from={0} durationInFrames={614}><Opening/></Sequence><Sequence from={614} durationInFrames={SEGMENT2_FRAMES}><Segment2/></Sequence></>;}
function Preparation(){return <><Sequence from={0} durationInFrames={246}><Segment2/></Sequence><Sequence from={246} durationInFrames={SEGMENT3_FRAMES}><Segment3/></Sequence></>;}
function TutorialV3(){return <><Sequence from={0} durationInFrames={614}><Opening/></Sequence><Sequence from={614} durationInFrames={PREPARATION_FRAMES}><Preparation/></Sequence></>;}
function TutorialV4(){return <><Sequence from={0} durationInFrames={1999}><TutorialV3/></Sequence><Sequence from={1999} durationInFrames={SEGMENT4_FRAMES}><Segment4/></Sequence></>;}
import {Segment6,SEGMENT6_FRAMES} from './Segment6';
import {Segment7} from './Segment7';
import {Segment8,SEGMENT8_FRAMES} from './Segment8';
import {Closing9,CLOSING_FRAMES} from './Closing9';
registerRoot(() => <>
  <Composition id="WorkBuddyClosing" component={Closing9} durationInFrames={CLOSING_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyContentReview" component={Segment8} durationInFrames={SEGMENT8_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment7" component={Segment7} durationInFrames={3104} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment6" component={Segment6} durationInFrames={SEGMENT6_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment5" component={Segment5} durationInFrames={SEGMENT5_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyOpening" component={Opening} durationInFrames={614} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment2" component={Segment2} durationInFrames={SEGMENT2_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyTutorial" component={Tutorial} durationInFrames={614+SEGMENT2_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment3" component={Segment3} durationInFrames={SEGMENT3_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyPreparation" component={Preparation} durationInFrames={PREPARATION_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyTutorialV3" component={TutorialV3} durationInFrames={614+PREPARATION_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddySegment4" component={Segment4} durationInFrames={SEGMENT4_FRAMES} fps={30} width={1920} height={1080}/>
  <Composition id="WorkBuddyTutorialV4" component={TutorialV4} durationInFrames={1999+SEGMENT4_FRAMES} fps={30} width={1920} height={1080}/>
</>);
