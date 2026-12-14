import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {MinutePreview} from './MinutePreview';
registerRoot(()=> <Composition id="MinutePreview" component={MinutePreview} width={1920} height={1080} fps={30} durationInFrames={1865}/>);
