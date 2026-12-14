import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {RetakeOpening} from './RetakeOpening';
registerRoot(()=> <Composition id="RetakeOpening" component={RetakeOpening} width={1920} height={1080} fps={30} durationInFrames={397}/>);
