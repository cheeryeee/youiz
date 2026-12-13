import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {RevisionPatch,patches} from './Revision';
registerRoot(()=> <>{patches.map(p=><Composition key={p.id} id={'R-'+p.id} component={RevisionPatch} defaultProps={{id:p.id}} durationInFrames={p.to-p.from} fps={30} width={1920} height={1080}/>)}</>);
