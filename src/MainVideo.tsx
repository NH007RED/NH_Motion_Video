import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import { FooterCredit, WhiteGridBackground } from './components/StudioChrome';
import {
  Scene01Intro,
  Scene02WhatAreSkills,
  Scene03OpenGitHub,
  Scene04DownloadZip,
  Scene05EnableCapability,
  Scene06UploadSkill,
} from './scenes/ScenesPart1';
import {
  Scene07VideoEditingSkill,
  Scene08AndroidUiSkill,
  Scene09CombinedSkills,
  Scene10ImportantTips,
  Scene11Outro,
} from './scenes/ScenesPart2';

// Exact frame counts at 30fps from ffprobe durations + 8 frames breathing pause
export const SCENE_DURATIONS = {
  scene1: 742,   // 24.450563s -> 734 + 8
  scene2: 1438,  // 47.647313s -> 1430 + 8
  scene3: 1102,  // 36.440813s -> 1094 + 8
  scene4: 941,   // 31.085688s -> 933 + 8
  scene5: 777,   // 25.626063s -> 769 + 8
  scene6: 1222,  // 40.437500s -> 1214 + 8
  scene7: 1190,  // 39.392625s -> 1182 + 8
  scene8: 1039,  // 34.351000s -> 1031 + 8
  scene9: 892,   // 29.466063s -> 884 + 8
  scene10: 888,  // 29.309375s -> 880 + 8
  scene11: 655,  // 21.551000s -> 647 + 8
} as const;

export const TOTAL_DURATION_FRAMES = Object.values(SCENE_DURATIONS).reduce(
  (sum, frames) => sum + frames,
  0
);

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <WhiteGridBackground />
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1}>
          <Scene01Intro durationInFrames={SCENE_DURATIONS.scene1} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2}>
          <Scene02WhatAreSkills durationInFrames={SCENE_DURATIONS.scene2} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3}>
          <Scene03OpenGitHub durationInFrames={SCENE_DURATIONS.scene3} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4}>
          <Scene04DownloadZip durationInFrames={SCENE_DURATIONS.scene4} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5}>
          <Scene05EnableCapability durationInFrames={SCENE_DURATIONS.scene5} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene6}>
          <Scene06UploadSkill durationInFrames={SCENE_DURATIONS.scene6} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene7}>
          <Scene07VideoEditingSkill durationInFrames={SCENE_DURATIONS.scene7} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene8}>
          <Scene08AndroidUiSkill durationInFrames={SCENE_DURATIONS.scene8} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene9}>
          <Scene09CombinedSkills durationInFrames={SCENE_DURATIONS.scene9} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene10}>
          <Scene10ImportantTips durationInFrames={SCENE_DURATIONS.scene10} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene11}>
          <Scene11Outro durationInFrames={SCENE_DURATIONS.scene11} />
        </Series.Sequence>
      </Series>
      <FooterCredit totalFrames={TOTAL_DURATION_FRAMES} />
    </AbsoluteFill>
  );
};
