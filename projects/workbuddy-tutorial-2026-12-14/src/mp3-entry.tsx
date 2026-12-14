import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Mp3Opening} from './Mp3Opening';
registerRoot(()=> <Composition id="Mp3Opening" component={Mp3Opening} width={1920} height={1080} fps={30} durationInFrames={273}/>);
