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
          top: 132,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 34,
        }}
      >
        <KineticHeadline
          prefix="Import GitHub Skills into"
          highlight="Claude AI"
          accent="blue"
          subtitle="Video Editing & Android UI/UX Design Workflows"
        />

        <UiCard width={1140} padding={36} delay={10}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 32,
              marginBottom: 34,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: 10, borderRadius: 18, ...focusRingStyle(activeCue === 1, 'blue') }}>
              <GitHubLogo size={84} />
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#0F172A' }}>GitHub</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: '#64748B' }}>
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: 10, borderRadius: 18, ...focusRingStyle(activeCue === 1, 'orange') }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#0F172A' }}>Claude AI</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: '#64748B' }}>
                  Specialized Capabilities
                </div>
              </div>
              <ClaudeLogo size={84} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                background: 'linear-gradient(135deg, #EFF6FF 0%, #F8FAFF 100%)',
                border: '1px solid #BFDBFE',
                transform: `translateY(${interpolate(card1, [0, 1], [24, 0])}px) scale(${activeCue === 2 ? 1.03 : 1})`,
                opacity: card1,
                ...focusRingStyle(activeCue === 2, 'blue'),
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB', letterSpacing: 1 }}>
                SKILL MODULE 01
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>
                VIDEO EDITING SKILL
              </div>
              <div style={{ fontSize: 17, color: '#475569', marginTop: 8 }}>
                Timeline • Trim • Split • Audio • MP4 Export
              </div>
            </div>

            <div
              style={{
                padding: 24,
                borderRadius: 18,
                background: 'linear-gradient(135deg, #FFF7ED 0%, #F8FAFF 100%)',
                border: '1px solid #FED7AA',
                transform: `translateY(${interpolate(card2, [0, 1], [24, 0])}px) scale(${activeCue === 2 ? 1.03 : 1})`,
                opacity: card2,
                ...focusRingStyle(activeCue === 2, 'orange'),
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 800, color: '#EA580C', letterSpacing: 1 }}>
                SKILL MODULE 02
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>
                ANDROID UI/UX DESIGN SKILL
              </div>
              <div style={{ fontSize: 17, color: '#475569', marginTop: 8 }}>
                Material 3 • Jetpack Compose • Mobile Screens
              </div>
            </div>
          </div>
        </UiCard>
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
  const cursorY = interpolate(frame, [40, 110, 150], [430, 310, 415], {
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
          top: 124,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <KineticHeadline
          prefix="Open GitHub &"
          highlight="Find a Skill Repo"
          accent="blue"
          subtitle="Verify SKILL.md exists before downloading"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1040} padding={28} delay={8}>
            {/* Chrome Address Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '12px 20px',
                borderRadius: 14,
                backgroundColor: '#F1F5F9',
                marginBottom: 20,
                ...focusRingStyle(activeCue === 0 || activeCue === 1, 'blue'),
              }}
            >
              <GitHubLogo size={34} />
              <span style={{ fontSize: 20, fontWeight: 700, color: '#0F172A' }}>
                https://github.com/search?q=claude-agent-skills
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                {
                  name: 'nh-dev/claude-video-editor-skill',
                  desc: 'Includes SKILL.md • FFmpeg & Timeline Workflow',
                  valid: true,
                },
                {
                  name: 'nh-dev/android-ui-ux-skill',
                  desc: 'Includes SKILL.md • Material 3 & Compose Guide',
                  valid: true,
                },
              ].map((repo, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 20,
                    borderRadius: 18,
                    border: idx === 0 && frame > 152 ? '2px solid #2563EB' : '1px solid #CBD5E1',
                    backgroundColor: idx === 0 && frame > 152 ? '#EFF6FF' : '#FFFFFF',
                    ...focusRingStyle(activeCue === 2 || activeCue === 3, idx === 0 ? 'blue' : 'green'),
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#2563EB' }}>{repo.name}</div>
                  <div style={{ fontSize: 16, color: '#475569', marginTop: 8 }}>{repo.desc}</div>
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: 12,
                      padding: '4px 12px',
                      borderRadius: 999,
                      backgroundColor: '#DCFCE7',
                      color: '#166534',
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    ✓ Valid SKILL.md Verified
                  </div>
                </div>
              ))}
            </div>
          </UiCard>

          <CursorPointer x={cursorX} y={cursorY} clickFrame={152} />
        </div>
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'chrome', label: 'Chrome Browser', sublabel: 'Open on Android', accent: 'blue' },
          { icon: 'github', label: 'GitHub Search', sublabel: 'claude-agent-skills', accent: 'purple' },
          { icon: 'skillmd', label: 'Check SKILL.md', sublabel: 'Inspect Repo Files', accent: 'blue' },
          { icon: 'shield', label: 'Verify Source', sublabel: 'Safe Download', accent: 'green' },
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
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);
  const cursorX = interpolate(frame, [20, 75], [300, 815], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [20, 75], [350, 142], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_4.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={78} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>
      <Sequence from={180} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.55} />
      </Sequence>

      <TopHeaderPill stepLabel="STEP 02" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 124,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <KineticHeadline
          prefix="Download"
          highlight="Skill ZIP Package"
          accent="blue"
          subtitle="Tap Code → Download ZIP → Inspect Downloads Folder"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1040} padding={30} delay={8}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>
                📦 nh-dev / claude-video-editor-skill
              </div>
              <div
                style={{
                  padding: '10px 22px',
                  borderRadius: 12,
                  backgroundColor: '#16A34A',
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: 800,
                  ...focusRingStyle(activeCue === 0, 'green'),
                }}
              >
                &lt;&gt; Code ▾
              </div>
            </div>

            <RainbowProgressBar
              startFrame={84}
              endFrame={180}
              label="Downloading claude-skill-main.zip..."
            />

            <div
              style={{
                marginTop: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: 18,
                  borderRadius: 16,
                  backgroundColor: '#F8FAFF',
                  border: '1px solid #CBD5E1',
                  ...focusRingStyle(activeCue === 1 || activeCue === 2, 'blue'),
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB' }}>ANDROID DOWNLOADS</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#0F172A', marginTop: 6 }}>
                  🗜️ claude-skill-main.zip (Ready)
                </div>
              </div>

              <div style={{ borderRadius: 16, ...focusRingStyle(activeCue === 2, 'green') }}>
                <StrikeMyth myth="Random ZIP" truth="Folder with SKILL.md" startFrame={160} />
              </div>
            </div>
          </UiCard>

          <CursorPointer x={cursorX} y={cursorY} clickFrame={78} />
        </div>
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'github', label: 'Green Code Button', sublabel: 'Tap <> Code', accent: 'green' },
          { icon: 'download', label: 'Download ZIP', sublabel: 'Save to Downloads', accent: 'blue' },
          { icon: 'zip', label: 'Verify ZIP & SKILL.md', sublabel: 'Inside Skill Folder', accent: 'orange' },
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
          top: 124,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <KineticHeadline
          prefix="Enable"
          highlight="Skills Capability"
          accent="orange"
          subtitle="Claude App → Profile → Settings → Capabilities"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={960} padding={32} delay={8}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <ClaudeLogo size={52} />
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A' }}>
                  Claude Settings → Capabilities
                </div>
                <div style={{ fontSize: 16, color: '#64748B' }}>
                  Required before importing any custom Skill
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 24,
                borderRadius: 18,
                backgroundColor: isOn ? '#EFF6FF' : '#F8FAFF',
                border: isOn ? '2px solid #2563EB' : '1px solid #CBD5E1',
                ...focusRingStyle(activeCue >= 1, 'blue'),
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>
                  Code execution and file creation
                </div>
                <div style={{ fontSize: 16, color: '#475569', marginTop: 4 }}>
                  (Also shown as &quot;Create and edit files&quot; in updated UI)
                </div>
              </div>

              {/* Animated Toggle */}
              <div
                style={{
                  width: 82,
                  height: 44,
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
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 4px 10px rgba(15,23,42,0.2)',
                  }}
                />
              </div>
            </div>

            {isOn && (
              <div
                style={{
                  marginTop: 20,
                  padding: '12px 20px',
                  borderRadius: 12,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                ✓ Skills Capability Enabled Successfully
              </div>
            )}
          </UiCard>

          <CursorPointer
            x={interpolate(frame, [20, 88], [420, 835], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            y={interpolate(frame, [20, 88], [320, 178], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            clickFrame={90}
          />
        </div>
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
  const steps = [
    '1. Open claude.ai in Chrome',
    '2. Customize → Skills Tab',
    '3. Tap + → Create Skill',
    '4. Upload a Skill (.zip)',
  ];
  const activeStep = useActiveCueIndex(4, durationInFrames - 8);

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
          top: 124,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <KineticHeadline
          prefix="Upload"
          highlight="Custom Skill"
          accent="blue"
          subtitle="claude.ai → Customize → Skills → Upload a Skill"
        />

        <UiCard width={1120} padding={30} delay={8}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {steps.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 14,
                    backgroundColor: idx <= activeStep ? '#EFF6FF' : '#F8FAFF',
                    border: idx === activeStep ? '2px solid #2563EB' : '1px solid #E2E8F0',
                    color: idx <= activeStep ? '#1E3A8A' : '#64748B',
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  {idx < activeStep ? '✓ ' : ''}
                  {s}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
              <div
                style={{
                  padding: 20,
                  borderRadius: 16,
                  backgroundColor: '#F8FAFF',
                  border: '1px dashed #3B82F6',
                  ...focusRingStyle(activeStep === 2, 'blue'),
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 800, color: '#2563EB' }}>ANDROID FILE PICKER</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#0F172A', marginTop: 6 }}>
                  Selected: claude-skill-main.zip
                </div>
              </div>

              <RainbowProgressBar startFrame={160} endFrame={260} label="Uploading to Claude Skills..." />

              <div
                style={{
                  padding: '10px 16px',
                  borderRadius: 12,
                  backgroundColor: '#FFF7ED',
                  border: '1px solid #FED7AA',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#9A3412',
                }}
              >
                Tip: Mobile browser par issue ho toh Chrome → Desktop site ON karein.
              </div>
            </div>
          </div>
        </UiCard>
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
