import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AudioWaveform,
  ClaudeLogo,
  CursorPointer,
  FONT_FAMILY,
  GitHubLogo,
  KineticHeadline,
  KineticSubtitles,
  RainbowProgressBar,
  StrikeMyth,
  TopHeaderPill,
  TypingBox,
  UiCard,
} from '../components/StudioChrome';
import {
  VoiceoverFocusStrip,
  focusRingStyle,
  useActiveCueIndex,
} from '../components/VoiceoverFocus';
import { AINodeGraphPipeline } from '../components/AINodeGraphPipeline';
import { FloatingSearchPill } from '../components/MotionRefPack';

export const Scene01Intro: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeCue = useActiveCueIndex(4, durationInFrames - 8);

  const beamProgress = interpolate(frame, [20, 75], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card1 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14, stiffness: 120 } });
  const card2 = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 14, stiffness: 120 } });
  const cameraZoom = interpolate(frame, [0, durationInFrames], [1, 1.035]);

  return (
    <AbsoluteFill style={{ transform: `scale(${cameraZoom})` }}>
      <Audio src={staticFile('scene_1.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={42} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={58} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.5} />
      </Sequence>

      <TopHeaderPill stepLabel="INTRO" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <KineticHeadline
          prefix="Import GitHub Skills into"
          highlight="Claude AI"
          accent="blue"
          subtitle="Video Editing & Android UI/UX Design Workflows"
        />

        <UiCard width={1240} padding={24} delay={10}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
              marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 8, borderRadius: 18, ...focusRingStyle(activeCue === 1, 'blue') }}>
              <GitHubLogo size={68} />
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>GitHub</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#64748B' }}>
                  Open-Source SKILL.md Repos
                </div>
              </div>
            </div>

            {/* Animated Connection Beam */}
            <div style={{ flex: 1, position: 'relative', height: 8, background: '#E2E8F0', borderRadius: 99 }}>
              <div
                style={{
                  width: `${beamProgress}%`,
                  height: '100%',
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, #0F172A 0%, #2563EB 55%, #F97316 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: -15,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '4px 14px',
                  borderRadius: 999,
                  backgroundColor: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  color: '#2563EB',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                CUSTOM SKILL IMPORT
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 8, borderRadius: 18, ...focusRingStyle(activeCue === 1, 'orange') }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>Claude AI</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#64748B' }}>
                  Specialized Capabilities
                </div>
              </div>
              <ClaudeLogo size={68} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div
              style={{
                padding: 18,
                borderRadius: 18,
                background: 'linear-gradient(135deg, #EFF6FF 0%, #F8FAFF 100%)',
                border: '1px solid #BFDBFE',
                transform: `translateY(${interpolate(card1, [0, 1], [24, 0])}px) scale(${activeCue === 2 ? 1.03 : 1})`,
                opacity: card1,
                ...focusRingStyle(activeCue === 2, 'blue'),
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#2563EB', letterSpacing: 1 }}>
                SKILL MODULE 01
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>
                VIDEO EDITING SKILL
              </div>
              <div style={{ fontSize: 15, color: '#475569', marginTop: 6 }}>
                Timeline • Trim • Split • Audio • MP4 Export
              </div>
            </div>

            <div
              style={{
                padding: 18,
                borderRadius: 18,
                background: 'linear-gradient(135deg, #FFF7ED 0%, #F8FAFF 100%)',
                border: '1px solid #FED7AA',
                transform: `translateY(${interpolate(card2, [0, 1], [24, 0])}px) scale(${activeCue === 2 ? 1.03 : 1})`,
                opacity: card2,
                ...focusRingStyle(activeCue === 2, 'orange'),
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#EA580C', letterSpacing: 1 }}>
                SKILL MODULE 02
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>
                ANDROID UI/UX DESIGN SKILL
              </div>
              <div style={{ fontSize: 15, color: '#475569', marginTop: 6 }}>
                Material 3 • Jetpack Compose • Mobile Screens
              </div>
            </div>
          </div>
        </UiCard>

        <AINodeGraphPipeline
          graphId="scene1-intro-pipeline"
          width={1240}
          height={230}
          studioTitle="INTRO WORKFLOW PIPELINE • GITHUB TO CLAUDE"
          overviewFrame={640}
          nodes={[
            {
              id: 's1-trigger',
              label: 'GitHub Repo',
              subtitle: 'Open-Source Skills',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 40,
              beatCaption: 'Step 1 — Pick custom SKILL.md repo from GitHub',
            },
            {
              id: 's1-router',
              label: 'Import to Claude',
              subtitle: 'Capabilities Upload',
              icon: 'prompt',
              stage: 'blue',
              x: 1020,
              y: 340,
              activateFrame: 190,
              beatCaption: 'Step 2 — Import skill ZIP into Claude AI',
            },
            {
              id: 's1-agent',
              label: 'Video & Android UI',
              subtitle: 'Specialized Rules',
              icon: 'agent',
              stage: 'cyan',
              x: 1680,
              y: 340,
              activateFrame: 360,
              beatCaption: 'Step 3 — Unlock Video Editing & Android UI/UX workflows',
            },
            {
              id: 's1-success',
              label: 'Ready to Build',
              subtitle: 'Step-by-Step Guide',
              icon: 'success',
              stage: 'emerald',
              x: 2340,
              y: 340,
              activateFrame: 530,
              beatCaption: 'Complete — Let’s start the step-by-step tutorial!',
            },
          ]}
          edges={[
            { id: 's1-e1', from: 's1-trigger', to: 's1-router', startFrame: 110, endFrame: 190, cometColor: 'gold' },
            { id: 's1-e2', from: 's1-router', to: 's1-agent', startFrame: 260, endFrame: 360, cometColor: 'cyan' },
            { id: 's1-e3', from: 's1-agent', to: 's1-success', startFrame: 430, endFrame: 530, cometColor: 'gold' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'nh', label: 'NH Developer', sublabel: 'Tutorial Intro', accent: 'blue' },
          { icon: 'github', label: 'GitHub → Claude', sublabel: 'Custom Skill Import', accent: 'purple' },
          { icon: 'video', label: 'Video & Android UI', sublabel: 'Specialized Skills', accent: 'orange' },
          { icon: 'test', label: 'Let’s Start!', sublabel: 'Step-by-Step Guide', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Hello dosto! Welcome back to NH Developer.' },
          { text: 'Aaj hum dekhenge ki GitHub se Claude AI mein custom Skills kaise import karein.' },
          { text: 'Claude ko Video Editing aur Android UI/UX Design ke specialized instructions denge.' },
          { text: 'To chaliye, bina time waste kiye tutorial shuru karte hain!' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene02WhatAreSkills: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const arrowPulse = interpolate(frame % 60, [0, 30, 60], [0, 10, 0]);
  const activeCue = useActiveCueIndex(5, durationInFrames - 8);

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_2.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={45} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.45} />
      </Sequence>

      <TopHeaderPill stepLabel="CONCEPT" accent="orange" />

      <div
        style={{
          position: 'absolute',
          top: 118,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <KineticHeadline
          prefix="What Are"
          highlight="AI Skills?"
          accent="orange"
          subtitle="Specialized Instructions + Structured Workflows"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, width: 1240 }}>
          <UiCard
            width="100%"
            padding={22}
            delay={8}
            tiltDeg={1.5}
            style={focusRingStyle(activeCue === 0 || activeCue === 1, 'blue')}
          >
            <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB', marginBottom: 10 }}>
              SKILL PACKAGE STRUCTURE
            </div>
            <div
              style={{
                padding: 14,
                borderRadius: 14,
                backgroundColor: '#F8FAFF',
                border: '1px solid #CBD5E1',
                fontFamily: 'monospace',
                fontSize: 17,
                color: '#0F172A',
                lineHeight: 1.7,
              }}
            >
              <div>📁 custom-skill/</div>
              <div style={{ paddingLeft: 22, color: '#2563EB', fontWeight: 700 }}>
                ├── 📄 SKILL.md (Required)
              </div>
              <div style={{ paddingLeft: 22, color: '#475569' }}>├── 📄 README.md</div>
              <div style={{ paddingLeft: 22, color: '#475569' }}>└── 📁 instructions/</div>
            </div>
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  backgroundColor: '#EFF6FF',
                  color: '#2563EB',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                Markdown Rules
              </span>
              <span style={{ fontSize: 20, color: '#2563EB', transform: `translateX(${arrowPulse}px)` }}>
                ➔
              </span>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  backgroundColor: '#FFF7ED',
                  color: '#EA580C',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                Claude Workflow
              </span>
            </div>
          </UiCard>

          <UiCard
            width="100%"
            padding={22}
            delay={16}
            tiltDeg={-1.5}
            style={focusRingStyle(activeCue >= 2, 'orange')}
          >
            <TypingBox
              label="CLAUDE CHAT WORKFLOW"
              text="Follow SKILL.md: Plan timeline, trimming, transitions, Material 3 UI & MP4 export."
              startFrame={18}
              charsPerFrame={1.1}
            />
            <div style={{ marginTop: 14, borderRadius: 16, ...focusRingStyle(activeCue === 4, 'green') }}>
              <StrikeMyth
                myth="Installs Android Studio / Editor"
                truth="Guides Architecture & Workflows"
                startFrame={90}
              />
            </div>
          </UiCard>
        </div>

        <AINodeGraphPipeline
          graphId="scene2-skill-flow"
          width={1240}
          height={240}
          studioTitle="AI SKILL EXECUTION PIPELINE"
          overviewFrame={1020}
          nodes={[
            {
              id: 's2-trigger',
              label: 'SKILL.md Trigger',
              subtitle: 'Loads Markdown Rules',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 40,
              beatCaption: 'Step 1 — SKILL.md instructions loaded into context',
            },
            {
              id: 's2-router',
              label: 'Claude Router',
              subtitle: 'Parses Domain Logic',
              icon: 'router',
              stage: 'blue',
              x: 1020,
              y: 340,
              activateFrame: 220,
              beatCaption: 'Step 2 — Claude routes task to specialized skill rules',
            },
            {
              id: 's2-agent',
              label: 'Workflow Agent',
              subtitle: 'Video & UI/UX Guidance',
              icon: 'agent',
              stage: 'cyan',
              x: 1680,
              y: 340,
              activateFrame: 480,
              beatCaption: 'Step 3 — Structured timeline & Material 3 planning',
            },
            {
              id: 's2-success',
              label: 'Guided Output',
              subtitle: 'Zero Software Bloat',
              icon: 'success',
              stage: 'emerald',
              x: 2340,
              y: 340,
              activateFrame: 780,
              beatCaption: 'Complete — Actionable architecture ready!',
            },
          ]}
          edges={[
            {
              id: 's2-e1',
              from: 's2-trigger',
              to: 's2-router',
              startFrame: 120,
              endFrame: 220,
              cometColor: 'gold',
            },
            {
              id: 's2-e2',
              from: 's2-router',
              to: 's2-agent',
              startFrame: 340,
              endFrame: 480,
              cometColor: 'cyan',
            },
            {
              id: 's2-e3',
              from: 's2-agent',
              to: 's2-success',
              startFrame: 620,
              endFrame: 780,
              cometColor: 'gold',
            },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'claude', label: 'Claude Skills', sublabel: 'Concept', accent: 'orange' },
          { icon: 'skillmd', label: 'SKILL.md Rules', sublabel: 'Structured Workflows', accent: 'blue' },
          { icon: 'video', label: 'Video Editing', sublabel: 'Timeline • Trim • Export', accent: 'blue' },
          { icon: 'android', label: 'Android UI/UX', sublabel: 'Material 3 Screens', accent: 'orange' },
          { icon: 'shield', label: 'Guidance Only', sublabel: 'No Software Install', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Sabse pehle samajhte hain ki Claude Skills kya hoti hain.' },
          { text: 'Ye specialized instructions aur structured workflows hote hain.' },
          { text: 'Video Editing Skill se timeline, trimming, splitting aur export guidance milti hai.' },
          { text: 'Android UI/UX Skill se Material 3 aur mobile screen design mein help milti hai.' },
          { text: 'Yaad rahe: Skills guidance improve karti hain, software install nahi karti.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene03OpenGitHub: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const activeCue = useActiveCueIndex(4, durationInFrames - 8);
  const cursorX = interpolate(frame, [40, 110, 150], [320, 740, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [40, 110, 150], [280, 195, 250], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_3.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={152} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>

      <TopHeaderPill stepLabel="STEP 01" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <KineticHeadline
          prefix="Open GitHub &"
          highlight="Find a Skill Repo"
          accent="blue"
          subtitle="Android Chrome → GitHub Search → Verify SKILL.md → Download ZIP"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1240} padding={20} delay={8}>
            {/* Animated Floating Search Pill (Ref Video 2 & 4 Style) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                marginBottom: 16,
                padding: 4,
                borderRadius: 999,
                ...focusRingStyle(activeCue === 0 || activeCue === 1, 'blue'),
              }}
            >
              <FloatingSearchPill
                query="github.com/search?q=claude-agent-skills"
                startFrame={12}
                charsPerFrame={1.1}
                width={820}
              />
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: '#DBEAFE',
                  color: '#1D4ED8',
                  fontSize: 12,
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                }}
              >
                📱 ANDROID CHROME
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                {
                  name: 'nh-dev/claude-video-editor-skill',
                  desc: 'Includes SKILL.md • FFmpeg & Timeline Workflow',
                },
                {
                  name: 'nh-dev/android-ui-ux-skill',
                  desc: 'Includes SKILL.md • Material 3 & Compose Guide',
                },
              ].map((repo, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    border: idx === 0 && frame > 152 ? '2px solid #2563EB' : '1px solid #CBD5E1',
                    backgroundColor: idx === 0 && frame > 152 ? '#EFF6FF' : '#FFFFFF',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    ...focusRingStyle(activeCue === 2 || activeCue === 3, idx === 0 ? 'blue' : 'green'),
                  }}
                >
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: '#2563EB' }}>{repo.name}</div>
                    <div style={{ fontSize: 14, color: '#475569', marginTop: 4 }}>{repo.desc}</div>
                  </div>
                  <div
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: '#DCFCE7',
                      color: '#166534',
                      fontSize: 12,
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ✓ SKILL.md
                  </div>
                </div>
              ))}
            </div>
          </UiCard>

          <CursorPointer x={cursorX} y={cursorY} clickFrame={152} />
        </div>

        {/* Animated Workflow Pipeline: Android Mobile -> Chrome -> GitHub -> Skill Search -> Download ZIP */}
        <AINodeGraphPipeline
          graphId="step01-github-pipeline"
          width={1240}
          height={235}
          studioTitle="STEP 01 WORKFLOW PIPELINE • ANDROID TO ZIP"
          overviewFrame={920}
          nodes={[
            {
              id: 's3-android',
              label: 'Android Mobile',
              subtitle: 'Open Chrome App',
              icon: 'trigger',
              stage: 'amber',
              x: 340,
              y: 340,
              activateFrame: 30,
              beatCaption: 'Step 1: Open Chrome Browser on Android Phone',
            },
            {
              id: 's3-github',
              label: 'Open GitHub',
              subtitle: 'github.com',
              icon: 'prompt',
              stage: 'blue',
              x: 960,
              y: 340,
              activateFrame: 200,
              beatCaption: 'Step 2: Navigate to GitHub in Chrome',
            },
            {
              id: 's3-search',
              label: 'Skill Search',
              subtitle: 'claude-agent-skills',
              icon: 'router',
              stage: 'cyan',
              x: 1580,
              y: 340,
              activateFrame: 380,
              beatCaption: 'Step 3: Search & Open Skill Repository',
            },
            {
              id: 's3-verify',
              label: 'Check SKILL.md',
              subtitle: 'Verify Repo Files',
              icon: 'agent',
              stage: 'cyan',
              x: 2200,
              y: 340,
              activateFrame: 560,
              beatCaption: 'Step 4: Confirm SKILL.md exists inside repo',
            },
            {
              id: 's3-zip',
              label: 'Download ZIP',
              subtitle: 'Save to Phone',
              icon: 'success',
              stage: 'emerald',
              x: 2820,
              y: 340,
              activateFrame: 740,
              beatCaption: 'Step 5: Tap Code → Download ZIP Ready!',
            },
          ]}
          edges={[
            { id: 's3-e1', from: 's3-android', to: 's3-github', startFrame: 90, endFrame: 200, cometColor: 'gold' },
            { id: 's3-e2', from: 's3-github', to: 's3-search', startFrame: 270, endFrame: 380, cometColor: 'cyan' },
            { id: 's3-e3', from: 's3-search', to: 's3-verify', startFrame: 450, endFrame: 560, cometColor: 'gold' },
            { id: 's3-e4', from: 's3-verify', to: 's3-zip', startFrame: 630, endFrame: 740, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'chrome', label: 'Chrome Browser', sublabel: 'Open on Android', accent: 'blue' },
          { icon: 'github', label: 'GitHub Search', sublabel: 'claude-agent-skills', accent: 'purple' },
          { icon: 'skillmd', label: 'Check SKILL.md', sublabel: 'Inspect Repo Files', accent: 'blue' },
          { icon: 'download', label: 'Download ZIP', sublabel: 'Save to Device', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Sabse pehle apne Android phone mein Chrome browser open kijiye.' },
          { text: 'GitHub.com par jakar Claude Agent Skills repositories search kijiye.' },
          { text: 'Repository open karne ke baad uski files aur SKILL.md zaroor check karein.' },
          { text: 'Unknown repository se download karne se pehle content verify karein.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene04DownloadZip: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);

  // Cursor moves from <> Code button (f:20..75 -> click at 78) to SKILL.md in folder tree (f:150..225 -> right-click at 230)
  const cursorX = interpolate(frame, [20, 75, 150, 225], [320, 995, 620, 420], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [20, 75, 150, 225], [260, 130, 240, 435], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rightClickMenuOpen = frame >= 232;
  const menuSpring = spring({
    frame: Math.max(0, frame - 232),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const verifiedGreen = frame >= 255;

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_4.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={78} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>
      <Sequence from={230} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>
      <Sequence from={255} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.55} />
      </Sequence>

      <TopHeaderPill stepLabel="STEP 02" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 106,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <KineticHeadline
          prefix="Download & Inspect"
          highlight="ZIP Folder Structure"
          accent="blue"
          subtitle="Right-Click SKILL.md → Green ✓ Valid | No .md File → Red ✕ Cross"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1240} padding={18} delay={8}>
            {/* Repo & Code Download Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#0F172A' }}>
                📦 nh-dev / claude-video-editor-skill
              </div>
              <div
                style={{
                  padding: '6px 18px',
                  borderRadius: 12,
                  backgroundColor: '#16A34A',
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 800,
                  ...focusRingStyle(activeCue === 0, 'green'),
                }}
              >
                &lt;&gt; Code ▾
              </div>
            </div>

            <RainbowProgressBar
              startFrame={82}
              endFrame={160}
              label="Downloading claude-skill-main.zip to Android Downloads..."
            />

            {/* ZIP Folder Structure Comparison */}
            <div
              style={{
                marginTop: 12,
                display: 'grid',
                gridTemplateColumns: '1.15fr 1fr',
                gap: 16,
              }}
            >
              {/* Valid ZIP Folder Tree with Right-Click on SKILL.md */}
              <div
                style={{
                  position: 'relative',
                  padding: 14,
                  borderRadius: 16,
                  backgroundColor: verifiedGreen ? '#F0FDF4' : '#F8FAFF',
                  border: verifiedGreen ? '2px solid #16A34A' : '1px solid #CBD5E1',
                  ...focusRingStyle(activeCue >= 1, 'green'),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: '#2563EB' }}>
                    🗜️ claude-skill-main.zip (FOLDER STRUCTURE)
                  </span>
                  {verifiedGreen && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '3px 10px',
                        borderRadius: 999,
                        backgroundColor: '#16A34A',
                        color: '#FFFFFF',
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      ✓ Valid .md Found
                    </span>
                  )}
                </div>

                <div
                  style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: '#0F172A',
                  }}
                >
                  <div style={{ fontWeight: 800 }}>📁 claude-skill-main/</div>
                  <div style={{ paddingLeft: 20, color: '#475569' }}>├── 📁 references/</div>
                  <div style={{ paddingLeft: 20, color: '#475569' }}>├── 📁 scripts/</div>
                  <div style={{ paddingLeft: 20, color: '#475569' }}>├── 📄 README.md</div>
                  <div
                    style={{
                      paddingLeft: 20,
                      paddingRight: 12,
                      paddingTop: 3,
                      paddingBottom: 3,
                      marginTop: 2,
                      borderRadius: 10,
                      backgroundColor: rightClickMenuOpen ? '#DCFCE7' : '#EFF6FF',
                      border: rightClickMenuOpen ? '2px solid #16A34A' : '1px dashed #3B82F6',
                      fontWeight: 900,
                      color: rightClickMenuOpen ? '#166534' : '#1D4ED8',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span>└── 📄 SKILL.md</span>
                    <span style={{ fontSize: 12, fontFamily: FONT_FAMILY }}>
                      {verifiedGreen ? '✓ GREEN CHECKED' : 'Right-Click'}
                    </span>
                  </div>
                </div>

                {/* Animated Right-Click Context Menu */}
                {rightClickMenuOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 26,
                      bottom: 12,
                      width: 210,
                      padding: 8,
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      boxShadow: '0 18px 36px rgba(15, 23, 42, 0.16)',
                      transform: `scale(${interpolate(menuSpring, [0, 1], [0.85, 1])})`,
                      opacity: menuSpring,
                      zIndex: 20,
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748B', padding: '3px 10px' }}>
                      RIGHT-CLICK MENU
                    </div>
                    <div
                      style={{
                        padding: '6px 10px',
                        borderRadius: 8,
                        backgroundColor: '#DCFCE7',
                        color: '#166534',
                        fontSize: 13,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>Verify SKILL.md</span>
                      <span>✓</span>
                    </div>
                    <div style={{ padding: '5px 10px', fontSize: 12, color: '#475569', fontWeight: 600 }}>
                      Preview Markdown
                    </div>
                  </div>
                )}
              </div>

              {/* Invalid ZIP Folder Tree with Red Cross Icon */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 16,
                  backgroundColor: '#FEF2F2',
                  border: '2px solid #EF4444',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  ...focusRingStyle(activeCue === 2, 'orange'),
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: '#B91C1C' }}>
                      🗜️ random-archive.zip (INVALID)
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '3px 10px',
                        borderRadius: 999,
                        backgroundColor: '#EF4444',
                        color: '#FFFFFF',
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      ✕ No .md File
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: '#7F1D1D',
                    }}
                  >
                    <div style={{ fontWeight: 800 }}>📁 random-archive/</div>
                    <div style={{ paddingLeft: 20 }}>├── 📁 assets/</div>
                    <div style={{ paddingLeft: 20 }}>├── 📄 config.json</div>
                    <div style={{ paddingLeft: 20, fontWeight: 800, color: '#DC2626' }}>
                      └── ✕ Missing SKILL.md!
                    </div>
                  </div>
                </div>

                {/* Big Red Cross Warning Banner */}
                <div
                  style={{
                    marginTop: 8,
                    padding: '8px 12px',
                    borderRadius: 12,
                    backgroundColor: '#FEE2E2',
                    border: '1px solid #FCA5A5',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#EF4444" />
                    <path
                      d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5"
                      stroke="#FFFFFF"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#991B1B' }}>
                    Agar .md file nahi mili → Red Cross (Upload Fail)
                  </div>
                </div>
              </div>
            </div>
          </UiCard>

          <CursorPointer x={cursorX} y={cursorY} clickFrame={frame < 140 ? 78 : 230} />
        </div>

        <AINodeGraphPipeline
          graphId="step02-download-zip-pipeline"
          width={1240}
          height={225}
          studioTitle="STEP 02 WORKFLOW PIPELINE • DOWNLOAD & VERIFY ZIP"
          overviewFrame={800}
          nodes={[
            {
              id: 's4-trigger',
              label: '<> Code Button',
              subtitle: 'Tap Green Button',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 50,
              beatCaption: 'Step 1 — Tap green <> Code button in GitHub repo',
            },
            {
              id: 's4-router',
              label: 'Download ZIP',
              subtitle: 'Save to Downloads',
              icon: 'processor',
              stage: 'blue',
              x: 1020,
              y: 340,
              activateFrame: 220,
              beatCaption: 'Step 2 — Download claude-skill-main.zip to phone',
            },
            {
              id: 's4-agent',
              label: 'Inspect Folder',
              subtitle: 'Check SKILL.md',
              icon: 'router',
              stage: 'cyan',
              x: 1680,
              y: 340,
              activateFrame: 430,
              beatCaption: 'Step 3 — Verify SKILL.md exists inside folder',
            },
            {
              id: 's4-success',
              label: 'ZIP Verified ✓',
              subtitle: 'Ready for Upload',
              icon: 'success',
              stage: 'emerald',
              x: 2340,
              y: 340,
              activateFrame: 660,
              beatCaption: 'Complete — Valid .md found, ready for Claude upload!',
            },
          ]}
          edges={[
            { id: 's4-e1', from: 's4-trigger', to: 's4-router', startFrame: 130, endFrame: 220, cometColor: 'gold' },
            { id: 's4-e2', from: 's4-router', to: 's4-agent', startFrame: 310, endFrame: 430, cometColor: 'cyan' },
            { id: 's4-e3', from: 's4-agent', to: 's4-success', startFrame: 530, endFrame: 660, cometColor: 'gold' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'github', label: 'Green Code Button', sublabel: 'Tap <> Code', accent: 'green' },
          { icon: 'download', label: 'Download ZIP', sublabel: 'Save to Downloads', accent: 'blue' },
          { icon: 'zip', label: 'Verify SKILL.md', sublabel: 'Green ✓ or Red ✕', accent: 'orange' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Repository ke andar green Code button par tap kijiye.' },
          { text: 'Download ZIP select karke phone ke Downloads folder mein save karein.' },
          { text: 'Check karein ki ZIP ke andar skill folder aur SKILL.md file maujood ho.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene05EnableCapability: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const isOn = frame >= 90;
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);
  const breadcrumbs = ['Claude App', 'Profile', 'Settings', 'Capabilities'];

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_5.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={90} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>
      <Sequence from={96} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.55} />
      </Sequence>

      <TopHeaderPill stepLabel="STEP 03" accent="orange" />

      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <KineticHeadline
          prefix="Enable"
          highlight="Skills Capability"
          accent="orange"
          subtitle="Claude App → Profile → Settings → Capabilities"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1180} padding={22} delay={8}>
            {/* Header + Breadcrumb */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <ClaudeLogo size={42} />
                <div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#0F172A' }}>
                    Claude Settings → Capabilities
                  </div>
                  <div style={{ fontSize: 14, color: '#64748B' }}>
                    Required before importing any custom Skill
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb}>
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        fontSize: 13,
                        fontWeight: 800,
                        backgroundColor: idx === 3 ? '#FFF7ED' : '#F1F5F9',
                        color: idx === 3 ? '#EA580C' : '#334155',
                        border: idx === 3 ? '1.5px solid #F97316' : '1px solid #E2E8F0',
                      }}
                    >
                      {crumb}
                    </span>
                    {idx < breadcrumbs.length - 1 && (
                      <span style={{ color: '#94A3B8', fontWeight: 800 }}>→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Toggle Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderRadius: 16,
                backgroundColor: isOn ? '#EFF6FF' : '#FEF2F2',
                border: isOn ? '2px solid #2563EB' : '2px solid #EF4444',
                ...focusRingStyle(activeCue >= 1, isOn ? 'blue' : 'orange'),
              }}
            >
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#0F172A' }}>
                  Code execution and file creation
                </div>
                <div style={{ fontSize: 14, color: '#475569', marginTop: 3 }}>
                  (Also shown as &quot;Create and edit files&quot; in updated UI)
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    backgroundColor: isOn ? '#DCFCE7' : '#FEE2E2',
                    color: isOn ? '#166534' : '#991B1B',
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  {isOn ? '✓ ENABLED' : '✕ DISABLED'}
                </span>

                {/* Animated Toggle */}
                <div
                  style={{
                    width: 78,
                    height: 42,
                    borderRadius: 999,
                    backgroundColor: isOn ? '#2563EB' : '#CBD5E1',
                    padding: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isOn ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 4px 10px rgba(15,23,42,0.2)',
                    }}
                  />
                </div>
              </div>
            </div>
          </UiCard>

          <CursorPointer
            x={interpolate(frame, [20, 88], [520, 1075], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            y={interpolate(frame, [20, 88], [220, 130], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            clickFrame={90}
          />
        </div>

        {/* Animated Capability Pipeline */}
        <AINodeGraphPipeline
          graphId="step03-capability-pipeline"
          width={1240}
          height={235}
          studioTitle="STEP 03 WORKFLOW PIPELINE • ENABLE CAPABILITIES"
          overviewFrame={640}
          nodes={[
            {
              id: 's5-app',
              label: 'Claude App',
              subtitle: 'Open Profile',
              icon: 'trigger',
              stage: 'amber',
              x: 420,
              y: 340,
              activateFrame: 30,
              beatCaption: 'Step 1: Open Claude App & Tap Profile',
            },
            {
              id: 's5-settings',
              label: 'Capabilities',
              subtitle: 'Settings Menu',
              icon: 'router',
              stage: 'blue',
              x: 1180,
              y: 340,
              activateFrame: 190,
              beatCaption: 'Step 2: Navigate to Settings → Capabilities',
            },
            {
              id: 's5-toggle',
              label: 'Code Execution',
              subtitle: 'Toggle ON',
              icon: 'processor',
              stage: 'cyan',
              x: 1960,
              y: 340,
              activateFrame: 360,
              beatCaption: 'Step 3: Turn ON Code execution & file creation',
            },
            {
              id: 's5-ready',
              label: 'Skills Ready',
              subtitle: 'Upload Unlocked',
              icon: 'success',
              stage: 'emerald',
              x: 2740,
              y: 340,
              activateFrame: 520,
              beatCaption: 'Step 4: Custom Skills Capability Enabled!',
            },
          ]}
          edges={[
            { id: 's5-e1', from: 's5-app', to: 's5-settings', startFrame: 90, endFrame: 190, cometColor: 'gold' },
            { id: 's5-e2', from: 's5-settings', to: 's5-toggle', startFrame: 255, endFrame: 360, cometColor: 'cyan' },
            { id: 's5-e3', from: 's5-toggle', to: 's5-ready', startFrame: 420, endFrame: 520, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'settings', label: 'Settings → Capabilities', sublabel: 'Claude App Profile', accent: 'orange' },
          { icon: 'toggle', label: 'Code Execution ON', sublabel: 'Enable File Creation', accent: 'blue' },
          { icon: 'skillmd', label: 'Create & Edit Files', sublabel: 'Updated UI Name', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Ab Claude app open karke Profile → Settings → Capabilities mein jaiye.' },
          { text: 'Yahan Code execution and file creation toggle ko ON kijiye.' },
          { text: 'Updated UI mein iska naam Create and edit files bhi ho sakta hai.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene06UploadSkill: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const steps = [
    '1. Open claude.ai in Chrome',
    '2. Customize → Skills Tab',
    '3. Tap + → Create Skill',
    '4. Upload a Skill (.zip)',
  ];
  const activeStep = useActiveCueIndex(4, durationInFrames - 8);
  const uploadDone = frame >= 260;

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_6.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={90} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.7} />
      </Sequence>
      <Sequence from={260} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.55} />
      </Sequence>

      <TopHeaderPill stepLabel="STEP 04" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <KineticHeadline
          prefix="Upload"
          highlight="Custom Skill"
          accent="blue"
          subtitle="claude.ai → Customize → Skills → Upload a Skill (.zip)"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1180} padding={20} delay={8}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 22 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {steps.map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      backgroundColor: idx <= activeStep ? '#EFF6FF' : '#F8FAFF',
                      border: idx === activeStep ? '2px solid #2563EB' : '1px solid #E2E8F0',
                      color: idx <= activeStep ? '#1E3A8A' : '#64748B',
                      fontSize: 15,
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {idx < activeStep ? '✓ ' : ''}
                    {s}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    backgroundColor: uploadDone ? '#F0FDF4' : '#F8FAFF',
                    border: uploadDone ? '2px solid #16A34A' : '1px dashed #3B82F6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    ...focusRingStyle(activeStep === 2, 'blue'),
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#2563EB' }}>ANDROID FILE PICKER</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>
                      🗜️ claude-skill-main.zip
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: uploadDone ? '#16A34A' : '#DBEAFE',
                      color: uploadDone ? '#FFFFFF' : '#1D4ED8',
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    {uploadDone ? '✓ SKILL LIVE' : 'UPLOADING'}
                  </span>
                </div>

                <RainbowProgressBar startFrame={160} endFrame={260} label="Uploading to Claude Skills..." />

                <div
                  style={{
                    padding: '6px 12px',
                    borderRadius: 10,
                    backgroundColor: '#FFF7ED',
                    border: '1px solid #FED7AA',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#9A3412',
                  }}
                >
                  Tip: Mobile browser par issue ho toh Chrome → Desktop site ON karein.
                </div>
              </div>
            </div>
          </UiCard>

          <CursorPointer
            x={interpolate(frame, [25, 88], [340, 820], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            y={interpolate(frame, [25, 88], [160, 56], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            clickFrame={90}
          />
        </div>

        {/* Animated Upload Workflow Pipeline */}
        <AINodeGraphPipeline
          graphId="step04-upload-pipeline"
          width={1240}
          height={235}
          studioTitle="STEP 04 WORKFLOW PIPELINE • UPLOAD SKILL ZIP"
          overviewFrame={980}
          nodes={[
            {
              id: 's6-chrome',
              label: 'claude.ai',
              subtitle: 'Login in Chrome',
              icon: 'trigger',
              stage: 'amber',
              x: 340,
              y: 340,
              activateFrame: 30,
              beatCaption: 'Step 1: Open claude.ai & Sign In',
            },
            {
              id: 's6-tab',
              label: 'Customize',
              subtitle: 'Open Skills Tab',
              icon: 'prompt',
              stage: 'blue',
              x: 960,
              y: 340,
              activateFrame: 220,
              beatCaption: 'Step 2: Go to Customize → Skills',
            },
            {
              id: 's6-create',
              label: '+ Create Skill',
              subtitle: 'Upload Modal',
              icon: 'router',
              stage: 'cyan',
              x: 1580,
              y: 340,
              activateFrame: 420,
              beatCaption: 'Step 3: Tap + and select Create Skill',
            },
            {
              id: 's6-picker',
              label: 'Select .zip',
              subtitle: 'Android Downloads',
              icon: 'agent',
              stage: 'cyan',
              x: 2200,
              y: 340,
              activateFrame: 620,
              beatCaption: 'Step 4: Pick verified Skill ZIP file',
            },
            {
              id: 's6-live',
              label: 'Skill Appears!',
              subtitle: 'Ready in Claude',
              icon: 'success',
              stage: 'emerald',
              x: 2820,
              y: 340,
              activateFrame: 820,
              beatCaption: 'Step 5: Custom Skill Installed & Active!',
            },
          ]}
          edges={[
            { id: 's6-e1', from: 's6-chrome', to: 's6-tab', startFrame: 110, endFrame: 220, cometColor: 'gold' },
            { id: 's6-e2', from: 's6-tab', to: 's6-create', startFrame: 310, endFrame: 420, cometColor: 'cyan' },
            { id: 's6-e3', from: 's6-create', to: 's6-picker', startFrame: 510, endFrame: 620, cometColor: 'gold' },
            { id: 's6-e4', from: 's6-picker', to: 's6-live', startFrame: 710, endFrame: 820, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'chrome', label: 'Open claude.ai', sublabel: 'Login in Chrome', accent: 'blue' },
          { icon: 'settings', label: 'Customize → Skills', sublabel: 'Tap + → Create Skill', accent: 'orange' },
          { icon: 'upload', label: 'Upload Skill ZIP', sublabel: 'From Downloads', accent: 'blue' },
          { icon: 'claude', label: 'Skill Appears!', sublabel: 'Ready to Use', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Ab Chrome mein claude.ai open karke login kar lijiye.' },
          { text: 'Customize → Skills tab mein + icon par tap karke Create Skill select karein.' },
          { text: 'Upload a Skill par tap karein aur Downloads se apni Skill ZIP select karein.' },
          { text: 'Upload complete hote hi custom Skill aapki list mein appear ho jayegi.' },
        ]}
      />
    </AbsoluteFill>
  );
};
