import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Series,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Scene1HookLaunch,
  Scene2DesktopTour,
  Scene3ScriptPopup,
  Scene4WorkspaceCreate,
  Scene5AudioAndSkills,
} from './scenes/Scenes1to5';
import {
  Scene6AICodeGen,
  Scene7CloudRenderSetup,
  Scene8CloudPipeline,
  Scene9OutroFinale,
} from './scenes/Scenes6to9';
import { FONT_STACK, MONO_STACK, SCENE_DURATIONS } from './scenes/shared';

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#03050A' }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1}>
          <Audio src={staticFile('scene_1.mp3')} volume={1.0} />
          <Scene1HookLaunch />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2}>
          <Audio src={staticFile('scene_2.mp3')} volume={1.0} />
          <Scene2DesktopTour />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3}>
          <Audio src={staticFile('scene_3.mp3')} volume={1.0} />
          <Scene3ScriptPopup />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4}>
          <Audio src={staticFile('scene_4.mp3')} volume={1.0} />
          <Scene4WorkspaceCreate />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5}>
          <Audio src={staticFile('scene_5.mp3')} volume={1.0} />
          <Scene5AudioAndSkills />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene6}>
          <Audio src={staticFile('scene_6.mp3')} volume={1.0} />
          <Scene6AICodeGen />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene7}>
          <Audio src={staticFile('scene_7.mp3')} volume={1.0} />
          <Scene7CloudRenderSetup />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene8}>
          <Audio src={staticFile('scene_8.mp3')} volume={1.0} />
          <Scene8CloudPipeline />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene9}>
          <Audio src={staticFile('scene_9.mp3')} volume={1.0} />
          <Scene9OutroFinale />
        </Series.Sequence>
      </Series>

      {/* Subtle footer credit & progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 88,
          right: 88,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 18,
          fontWeight: 600,
          color: 'rgba(148, 163, 184, 0.72)',
          fontFamily: FONT_STACK,
          pointerEvents: 'none',
          zIndex: 60,
        }}
      >
        <span>Powered by NH Developer</span>
        <span style={{ fontFamily: MONO_STACK }}>{Math.round(overallProgress)}%</span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 6,
          width: `${overallProgress}%`,
          background: 'linear-gradient(90deg, #4285F4, #38BDF8, #8B5CF6, #34D399)',
          zIndex: 60,
        }}
      />
    </AbsoluteFill>
  );
};
