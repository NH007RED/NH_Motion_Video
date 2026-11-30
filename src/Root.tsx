import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import { TOTAL_DURATION_FRAMES } from './scenes/shared';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={MainVideo}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
