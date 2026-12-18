import React from 'react';
import {Composition} from 'remotion';
import {Scene1, S1_FRAMES} from './Scene1';
import {Scene2, S2_FRAMES} from './Scene2';
import {Scene3, S3_FRAMES} from './Scene3';
import {Scene4, S4_FRAMES} from './Scene4';
import {Scene5, S5_FRAMES} from './Scene5';
import {Scene6, S6_FRAMES} from './Scene6';

import {HL1, HL1_FRAMES} from './HL1';
import {HL2, HL2_FRAMES} from './HL2';
import {HL3, HL3_FRAMES} from './HL3';
import {W1, W1_FRAMES} from './W1';
import {W2, W2_FRAMES} from './W2';
import {W3, W3_FRAMES} from './W3';

const size = {fps: 30, width: 1080, height: 1920};

export const Root: React.FC = () => (
  <>
    <Composition id="S01-VideoAdLeads" component={Scene1} durationInFrames={S1_FRAMES} {...size} />
    <Composition id="S02-GoesNowhere" component={Scene2} durationInFrames={S2_FRAMES} {...size} />
    <Composition id="S03-PaulAds" component={Scene3} durationInFrames={S3_FRAMES} {...size} />
    <Composition id="S04-NathanDesign" component={Scene4} durationInFrames={S4_FRAMES} {...size} />
    <Composition id="S05-SteveEnquiries" component={Scene5} durationInFrames={S5_FRAMES} {...size} />
    <Composition id="S06-CustomApp" component={Scene6} durationInFrames={S6_FRAMES} {...size} />
    <Composition id="HL01-FrontEnd" component={HL1} durationInFrames={HL1_FRAMES} {...size} />
    <Composition id="HL02-Messenger" component={HL2} durationInFrames={HL2_FRAMES} {...size} />
    <Composition id="HL03-TooComplex" component={HL3} durationInFrames={HL3_FRAMES} {...size} />
    <Composition id="W01-Reprompting" component={W1} durationInFrames={W1_FRAMES} {...size} />
    <Composition id="W02-RoundTrip" component={W2} durationInFrames={W2_FRAMES} {...size} />
    <Composition id="W03-TweaksLast" component={W3} durationInFrames={W3_FRAMES} {...size} />
  </>
);
