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
import { ChatBubbleCTA, FilmstripRibbon } from '../components/MotionRefPack';

export const Scene07VideoEditingSkill: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const playheadX = interpolate(frame % 210, [0, 210], [20, 620]);
  const activeCue = useActiveCueIndex(4, durationInFrames - 8);

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_7.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={30} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.45} />
      </Sequence>

      <TopHeaderPill stepLabel="DEMO 01" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 118,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <KineticHeadline
          prefix="Video Editing"
          highlight="Workflow Skill"
          accent="blue"
          subtitle="Timeline | Trim | Split | Audio | MP4 Export"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 24, width: 1240 }}>
          <UiCard width="100%" padding={20} delay={8} style={focusRingStyle(activeCue === 0 || activeCue === 1 || activeCue === 3, 'blue')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 17, fontWeight: 800, color: '#0F172A' }}>
                🎬 Video Editing Workflow
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontSize: 12,
                  fontWeight: 800,
                  ...focusRingStyle(activeCue === 0, 'green'),
                }}
              >
                ACTIVE ON
              </span>
            </div>
            <TypingBox
              label="TEST PROMPT"
              text="Use my Video Editing Workflow skill. Plan an Android video editor with trim, split, timeline, audio & MP4 export."
              startFrame={16}
              charsPerFrame={1.35}
            />
            <div style={{ marginTop: 12, borderRadius: 16, ...focusRingStyle(activeCue === 3, 'orange') }}>
              <StrikeMyth
                myth="Auto-Creates Video App"
                truth="Plans Architecture & Engine"
                startFrame={110}
              />
            </div>
          </UiCard>

          <UiCard width="100%" padding={20} delay={14} style={focusRingStyle(activeCue === 2, 'blue')}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB', marginBottom: 10 }}>
              MULTI-TRACK TIMELINE PREVIEW
            </div>
            <div
              style={{
                position: 'relative',
                padding: 16,
                borderRadius: 16,
                backgroundColor: '#F8FAFF',
                border: '1px solid #CBD5E1',
                overflow: 'hidden',
              }}
            >
              {/* Moving Playhead */}
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  bottom: 8,
                  left: playheadX,
                  width: 3,
                  backgroundColor: '#EF4444',
                  zIndex: 10,
                }}
              >
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: '50%',
                    backgroundColor: '#EF4444',
                    marginLeft: -5,
                  }}
                />
              </div>

              {/* Video Track */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <div style={{ flex: 2, height: 34, borderRadius: 10, backgroundColor: '#2563EB', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 13, fontWeight: 800 }}>
                  Clip 01 (Trim)
                </div>
                <div style={{ fontSize: 18, alignSelf: 'center' }}>✂️</div>
                <div style={{ flex: 1.5, height: 34, borderRadius: 10, backgroundColor: '#7C3AED', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 13, fontWeight: 800 }}>
                  Clip 02 (Split)
                </div>
                <div style={{ flex: 1, height: 34, borderRadius: 10, backgroundColor: '#F97316', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 13, fontWeight: 800 }}>
                  MP4
                </div>
              </div>

              {/* Audio Waveform Track */}
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  marginBottom: 10,
                }}
              >
                <AudioWaveform bars={34} color="#2563EB" />
              </div>

              {/* Curving 3D Filmstrip Ribbon (Ref Video 1 Style) */}
              <FilmstripRibbon />
            </div>
          </UiCard>
        </div>

        <AINodeGraphPipeline
          graphId="scene7-video-pipeline"
          width={1240}
          height={240}
          studioTitle="VIDEO EDITOR AI PIPELINE"
          overviewFrame={920}
          nodes={[
            {
              id: 's7-trigger',
              label: 'Video Skill ON',
              subtitle: 'Workflow Activated',
              icon: 'trigger',
              stage: 'amber',
              x: 340,
              y: 340,
              activateFrame: 30,
              beatCaption: 'Video Editing Skill enabled in Claude',
            },
            {
              id: 's7-prompt',
              label: 'Claude Prompt',
              subtitle: 'Plan Android Editor',
              icon: 'prompt',
              stage: 'blue',
              x: 960,
              y: 340,
              activateFrame: 180,
              beatCaption: 'Parsing trim, split, timeline & audio requirements',
            },
            {
              id: 's7-timeline',
              label: 'Timeline Engine',
              subtitle: 'Multi-Track & Audio',
              icon: 'processor',
              stage: 'cyan',
              x: 1580,
              y: 340,
              activateFrame: 380,
              beatCaption: 'Structuring non-destructive edit & waveform sync',
            },
            {
              id: 's7-media',
              label: 'Media Codec',
              subtitle: 'FFmpeg / MediaCodec',
              icon: 'agent',
              stage: 'cyan',
              x: 2200,
              y: 340,
              activateFrame: 580,
              beatCaption: 'Mapping real Android media engine implementation',
            },
            {
              id: 's7-export',
              label: 'MP4 Export Plan',
              subtitle: 'Production Blueprint',
              icon: 'success',
              stage: 'emerald',
              x: 2820,
              y: 340,
              activateFrame: 760,
              beatCaption: 'Complete Video Editing Architecture Ready!',
            },
          ]}
          edges={[
            { id: 's7-e1', from: 's7-trigger', to: 's7-prompt', startFrame: 90, endFrame: 180, cometColor: 'gold' },
            { id: 's7-e2', from: 's7-prompt', to: 's7-timeline', startFrame: 270, endFrame: 380, cometColor: 'cyan' },
            { id: 's7-e3', from: 's7-timeline', to: 's7-media', startFrame: 470, endFrame: 580, cometColor: 'gold' },
            { id: 's7-e4', from: 's7-media', to: 's7-export', startFrame: 660, endFrame: 760, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'video', label: 'Video Skill ON', sublabel: 'Enable Workflow', accent: 'green' },
          { icon: 'claude', label: 'Prompt Claude', sublabel: 'Plan Video Editor', accent: 'blue' },
          { icon: 'timeline', label: 'Timeline • Trim • Audio', sublabel: 'Structured Export', accent: 'purple' },
          { icon: 'mp4', label: 'Media Engine', sublabel: 'Implement Real Code', accent: 'orange' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Ab pehli Skill ko test karte hain: Video Editing Workflow ko ON kijiye.' },
          { text: 'New chat mein Claude se complete Android Video Editor workflow plan karwayein.' },
          { text: 'Claude timeline, trimming, splitting, audio aur export ko structured way mein explain karta hai.' },
          { text: 'Actual app ke liye proper source code aur media engine implement karna zaroori hai.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene08AndroidUiSkill: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const isDarkPreview = Math.floor(frame / 150) % 2 === 1;
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_8.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={30} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.45} />
      </Sequence>

      <TopHeaderPill stepLabel="DEMO 02" accent="orange" />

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
          prefix="Android UI/UX"
          highlight="Design Skill"
          accent="orange"
          subtitle="Material 3 | Premium UI | Jetpack Compose"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 22, width: 1240 }}>
          <UiCard width="100%" padding={18} delay={8} style={focusRingStyle(activeCue === 0, 'orange')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 17, fontWeight: 800, color: '#0F172A' }}>
                📱 Android UI/UX Design
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontSize: 12,
                  fontWeight: 800,
                  ...focusRingStyle(activeCue === 0, 'green'),
                }}
              >
                ACTIVE ON
              </span>
            </div>
            <TypingBox
              label="DESIGN PROMPT"
              text="Use my Android UI/UX Design skill. Design a premium white & black Material 3 app with Jetpack Compose."
              startFrame={16}
              charsPerFrame={1.3}
            />
          </UiCard>

          <UiCard width="100%" padding={18} delay={14} style={focusRingStyle(activeCue >= 1, 'blue')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#EA580C' }}>
                MATERIAL 3 SCREEN CAROUSEL
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#64748B' }}>
                Theme: {isDarkPreview ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {['Home Screen', 'Editor View', 'Settings'].map((screen, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 152,
                    borderRadius: 16,
                    padding: 12,
                    backgroundColor: isDarkPreview ? '#0F172A' : '#F8FAFF',
                    color: isDarkPreview ? '#F8FAFF' : '#0F172A',
                    border: '2px solid #CBD5E1',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 800 }}>{screen}</div>
                  <div
                    style={{
                      height: 58,
                      borderRadius: 10,
                      background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
                    }}
                  />
                  <div
                    style={{
                      height: 20,
                      borderRadius: 999,
                      backgroundColor: isDarkPreview ? '#1E293B' : '#E2E8F0',
                    }}
                  />
                </div>
              ))}
            </div>
          </UiCard>
        </div>

        {/* Animated Workflow Pipeline for DEMO 02 */}
        <AINodeGraphPipeline
          graphId="demo02-android-ui-pipeline"
          width={1240}
          height={240}
          studioTitle="DEMO 02 WORKFLOW PIPELINE • ANDROID UI/UX AI"
          overviewFrame={860}
          nodes={[
            {
              id: 's8-trigger',
              label: 'UI/UX Skill ON',
              subtitle: 'Skill Activated',
              icon: 'trigger',
              stage: 'amber',
              x: 340,
              y: 340,
              activateFrame: 30,
              beatCaption: 'Android UI/UX Design Skill enabled in Claude',
            },
            {
              id: 's8-prompt',
              label: 'Design Prompt',
              subtitle: 'Material 3 Spec',
              icon: 'prompt',
              stage: 'blue',
              x: 960,
              y: 340,
              activateFrame: 170,
              beatCaption: 'Analyzing Material 3 & white/black theme tokens',
            },
            {
              id: 's8-hierarchy',
              label: 'Screen Hierarchy',
              subtitle: 'Home • Editor • Settings',
              icon: 'router',
              stage: 'cyan',
              x: 1580,
              y: 340,
              activateFrame: 350,
              beatCaption: 'Planning navigation, cards & typography scale',
            },
            {
              id: 's8-compose',
              label: 'Jetpack Compose',
              subtitle: 'Kotlin UI Components',
              icon: 'agent',
              stage: 'cyan',
              x: 2200,
              y: 340,
              activateFrame: 530,
              beatCaption: 'Generating clean Compose screen architecture',
            },
            {
              id: 's8-ready',
              label: 'Studio Ready',
              subtitle: 'Android UI Blueprint',
              icon: 'success',
              stage: 'emerald',
              x: 2820,
              y: 340,
              activateFrame: 710,
              beatCaption: 'Premium Material 3 Compose UI Plan Ready!',
            },
          ]}
          edges={[
            { id: 's8-e1', from: 's8-trigger', to: 's8-prompt', startFrame: 85, endFrame: 170, cometColor: 'gold' },
            { id: 's8-e2', from: 's8-prompt', to: 's8-hierarchy', startFrame: 250, endFrame: 350, cometColor: 'cyan' },
            { id: 's8-e3', from: 's8-hierarchy', to: 's8-compose', startFrame: 430, endFrame: 530, cometColor: 'gold' },
            { id: 's8-e4', from: 's8-compose', to: 's8-ready', startFrame: 610, endFrame: 710, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'android', label: 'Android UI/UX ON', sublabel: 'Activate Second Skill', accent: 'green' },
          { icon: 'uiux', label: 'Material 3 UI/UX', sublabel: 'Hierarchy & Typography', accent: 'orange' },
          { icon: 'compose', label: 'Jetpack Compose', sublabel: 'Android Studio Ready', accent: 'blue' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Ab hamari second Skill hai Android UI/UX Design — isko bhi ON kijiye.' },
          { text: 'Claude screen hierarchy, Material 3 components aur typography ki guidance deta hai.' },
          { text: 'Android Studio ke liye Jetpack Compose implementation bhi plan kar sakte hain.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene09CombinedSkills: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame % 60, [0, 30, 60], [1, 1.06, 1]);
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_9.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={60} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.5} />
      </Sequence>

      <TopHeaderPill stepLabel="COMBINED" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 118,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <KineticHeadline
          prefix="One Claude,"
          highlight="Two Specialized Skills"
          accent="blue"
          subtitle="Architecture + UI/UX Design working together"
        />

        <UiCard width={1240} padding={18} delay={8}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 24 }}>
            <div style={{ padding: '14px 20px', borderRadius: 16, backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', ...focusRingStyle(activeCue === 1 || activeCue === 2, 'blue') }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#2563EB' }}>SKILL 01</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', marginTop: 2 }}>
                Video Editing Skill
              </div>
              <div style={{ fontSize: 14, color: '#475569', marginTop: 2 }}>
                Timeline, Trim, Audio &amp; Export Logic
              </div>
            </div>

            <div style={{ transform: `scale(${pulse})`, textAlign: 'center', padding: 8, borderRadius: 18, ...focusRingStyle(activeCue === 0, 'purple') }}>
              <ClaudeLogo size={64} />
              <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginTop: 4 }}>
                UNIFIED OUTPUT
              </div>
            </div>

            <div style={{ padding: '14px 20px', borderRadius: 16, backgroundColor: '#FFF7ED', border: '1px solid #FED7AA', ...focusRingStyle(activeCue === 1 || activeCue === 2, 'orange') }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#EA580C' }}>SKILL 02</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', marginTop: 2 }}>
                Android UI/UX Skill
              </div>
              <div style={{ fontSize: 14, color: '#475569', marginTop: 2 }}>
                Material 3 &amp; Jetpack Compose Screens
              </div>
            </div>
          </div>
        </UiCard>

        <AINodeGraphPipeline
          graphId="scene9-combined-pipeline"
          width={1240}
          height={370}
          studioTitle="DUAL-SKILL AI NODE-GRAPH WORKFLOW"
          overviewFrame={690}
          nodes={[
            {
              id: 's9-trigger',
              label: 'Combined Prompt',
              subtitle: 'Build Full Video Editor',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 20,
              beatCaption: 'Trigger — User requests UI/UX + Video Workflow together',
            },
            {
              id: 's9-router',
              label: 'Claude AI Router',
              subtitle: 'Dispatches 2 Skills',
              icon: 'router',
              stage: 'blue',
              x: 940,
              y: 340,
              activateFrame: 120,
              beatCaption: 'Router — Splitting task across specialized parallel skills',
            },
            {
              id: 's9-video',
              label: 'Video Editing Skill',
              subtitle: 'Timeline • Trim • MP4',
              icon: 'processor',
              stage: 'cyan',
              x: 1560,
              y: 195,
              activateFrame: 230,
              beatCaption: 'Parallel Agent 01 — Designing editing & export pipeline',
            },
            {
              id: 's9-android',
              label: 'Android UI/UX Skill',
              subtitle: 'Material 3 • Compose',
              icon: 'agent',
              stage: 'cyan',
              x: 1560,
              y: 485,
              activateFrame: 330,
              beatCaption: 'Parallel Agent 02 — Crafting Material 3 mobile screens',
            },
            {
              id: 's9-merge',
              label: 'Unified Merge Hub',
              subtitle: 'Logic + UI Combined',
              icon: 'merge',
              stage: 'blue',
              x: 2180,
              y: 340,
              activateFrame: 460,
              beatCaption: 'Merge — Combining UI/UX screens with Video Engine',
            },
            {
              id: 's9-success',
              label: 'Unified Output',
              subtitle: 'Complete App Blueprint',
              icon: 'success',
              stage: 'emerald',
              x: 2780,
              y: 340,
              activateFrame: 580,
              beatCaption: 'Success — Complete multi-skill architecture ready!',
            },
          ]}
          edges={[
            { id: 's9-e1', from: 's9-trigger', to: 's9-router', startFrame: 65, endFrame: 120, cometColor: 'gold' },
            { id: 's9-e2', from: 's9-router', to: 's9-video', startFrame: 160, endFrame: 230, cometColor: 'cyan' },
            { id: 's9-e3', from: 's9-router', to: 's9-android', startFrame: 250, endFrame: 330, cometColor: 'gold' },
            { id: 's9-e4', from: 's9-video', to: 's9-merge', startFrame: 360, endFrame: 460, cometColor: 'cyan' },
            { id: 's9-e5', from: 's9-android', to: 's9-merge', startFrame: 380, endFrame: 460, cometColor: 'gold' },
            { id: 's9-e6', from: 's9-merge', to: 's9-success', startFrame: 500, endFrame: 580, cometColor: 'cyan' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'claude', label: 'Combined Test', sublabel: 'Two Skills Together', accent: 'purple' },
          { icon: 'video', label: 'UI/UX + Video Workflow', sublabel: 'Unified Output', accent: 'blue' },
          { icon: 'folder', label: 'Custom Skill Library', sublabel: 'Per-Task Organization', accent: 'orange' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Ab dono Skills ko ek saath test karte hain.' },
          { text: 'UI/UX Skill interface design karegi aur Video Editing Skill editing workflow.' },
          { text: 'Aap apne alag-alag tasks ke liye alag custom Skills maintain kar sakte hain.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene10ImportantTips: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const activeCue = useActiveCueIndex(4, durationInFrames - 8);
  const tips = [
    { num: '01', title: 'CHECK SKILL SOURCE', desc: 'Review SKILL.md & scripts before upload' },
    { num: '02', title: 'KEEP SKILLS UPDATED', desc: 'Re-upload updated ZIP manually' },
    { num: '03', title: 'TEST EVERY WORKFLOW', desc: 'Verify outputs with real prompts' },
  ];

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_10.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={30} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.45} />
      </Sequence>

      <TopHeaderPill stepLabel="TIPS" accent="orange" />

      <div
        style={{
          position: 'absolute',
          top: 110,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <KineticHeadline
          prefix="3 Important"
          highlight="Security & Sync Tips"
          accent="orange"
          subtitle="Stay safe and keep your Claude Skills up to date"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, width: 1240 }}>
          {tips.map((t, idx) => (
            <UiCard
              key={idx}
              width="100%"
              padding={20}
              delay={10 + idx * 12}
              style={focusRingStyle(
                (idx === 0 && (activeCue === 0 || activeCue === 1)) ||
                  (idx === 1 && activeCue === 2) ||
                  (idx === 2 && activeCue === 3),
                'orange'
              )}
            >
              <div style={{ fontSize: 13, fontWeight: 900, color: '#EA580C' }}>CARD {t.num}</div>
              <div style={{ fontSize: 21, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>
                🛡️ {t.title}
              </div>
              <div style={{ fontSize: 15, color: '#475569', marginTop: 6, lineHeight: 1.4 }}>
                {t.desc}
              </div>
            </UiCard>
          ))}
        </div>

        <div style={{ borderRadius: 16, ...focusRingStyle(activeCue === 2, 'blue') }}>
          <StrikeMyth myth="GitHub Auto-Syncs to Claude" truth="Re-upload Updated ZIP" startFrame={120} />
        </div>

        <AINodeGraphPipeline
          graphId="tips-security-pipeline"
          width={1240}
          height={235}
          studioTitle="SECURITY & SYNC WORKFLOW PIPELINE"
          overviewFrame={750}
          nodes={[
            {
              id: 's10-trigger',
              label: 'Verify Source',
              subtitle: 'Trusted GitHub Repo',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 45,
              beatCaption: 'Tip 1 — Never download unknown Skills blindly',
            },
            {
              id: 's10-router',
              label: 'Review SKILL.md',
              subtitle: 'Audit Instructions',
              icon: 'prompt',
              stage: 'blue',
              x: 1020,
              y: 340,
              activateFrame: 210,
              beatCaption: 'Tip 2 — Review SKILL.md & scripts before upload',
            },
            {
              id: 's10-agent',
              label: 'Manual Re-Upload',
              subtitle: 'No Auto-Sync',
              icon: 'processor',
              stage: 'cyan',
              x: 1680,
              y: 340,
              activateFrame: 410,
              beatCaption: 'Tip 3 — Re-upload updated ZIP manually',
            },
            {
              id: 's10-success',
              label: 'Prompt Tested ✓',
              subtitle: 'Safe & Verified',
              icon: 'success',
              stage: 'emerald',
              x: 2340,
              y: 340,
              activateFrame: 620,
              beatCaption: 'Complete — Always test with real prompts!',
            },
          ]}
          edges={[
            { id: 's10-e1', from: 's10-trigger', to: 's10-router', startFrame: 125, endFrame: 210, cometColor: 'gold' },
            { id: 's10-e2', from: 's10-router', to: 's10-agent', startFrame: 300, endFrame: 410, cometColor: 'cyan' },
            { id: 's10-e3', from: 's10-agent', to: 's10-success', startFrame: 510, endFrame: 620, cometColor: 'gold' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'shield', label: 'Verify Source', sublabel: 'Avoid Unknown Repos', accent: 'orange' },
          { icon: 'skillmd', label: 'Review SKILL.md', sublabel: 'Check Instructions', accent: 'blue' },
          { icon: 'sync', label: 'Re-upload ZIP', sublabel: 'No Auto-Sync', accent: 'purple' },
          { icon: 'test', label: 'Test Prompts', sublabel: 'Verify Real Output', accent: 'green' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Pehli baat: GitHub se kisi bhi unknown Skill ko blindly download mat kijiye.' },
          { text: 'Doosri baat: Skill ke andar diye gaye instructions aur scripts ko review kijiye.' },
          { text: 'Teesri baat: Automatic sync nahi hota — update ke baad ZIP dobara upload karein.' },
          { text: 'Aur Skill ko real prompts ke saath test zaroor kijiye.' },
        ]}
      />
    </AbsoluteFill>
  );
};

export const Scene11Outro: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeCue = useActiveCueIndex(3, durationInFrames - 8);
  const ringPct = Math.round(
    interpolate(frame, [10, 95], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const isFollowing = frame >= 120;
  const btnScale = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const confetti = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const dist = interpolate(frame, [95, 145], [0, 140 + (i % 3) * 40], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const opacity = interpolate(frame, [95, 125, 165], [0, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      color: ['#2563EB', '#F97316', '#16A34A', '#FBBF24'][i % 4],
      opacity,
    };
  });

  return (
    <AbsoluteFill>
      <Audio src={staticFile('scene_11.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={95} durationInFrames={20}>
        <Audio src={staticFile('sfx_chime.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={120} durationInFrames={12}>
        <Audio src={staticFile('sfx_click.wav')} volume={0.75} />
      </Sequence>

      <TopHeaderPill stepLabel="FINAL STEP" accent="blue" />

      <div
        style={{
          position: 'absolute',
          top: 108,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <KineticHeadline
          prefix="Learn Practically."
          highlight="Build Real Projects."
          accent="blue"
          subtitle="NH Developer — Subscribe, Like & Share!"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={1240} padding={20} delay={8}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28 }}>
              {/* Circular Render Ring + Confetti */}
              <div style={{ position: 'relative', width: 132, height: 132, display: 'grid', placeItems: 'center' }}>
                {confetti.map((c, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      width: 9,
                      height: 9,
                      borderRadius: 3,
                      backgroundColor: c.color,
                      opacity: c.opacity,
                      transform: `translate(${c.x * 0.8}px, ${c.y * 0.8}px)`,
                    }}
                  />
                ))}
                <svg width="124" height="124" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="66" stroke="#E2E8F0" strokeWidth="14" fill="none" />
                  <circle
                    cx="80"
                    cy="80"
                    r="66"
                    stroke="#2563EB"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray={415}
                    strokeDashoffset={415 - (415 * ringPct) / 100}
                    strokeLinecap="round"
                    transform="rotate(-90 80 80)"
                  />
                </svg>
                <div style={{ position: 'absolute', fontSize: 24, fontWeight: 900, color: '#0F172A' }}>
                  {ringPct}%
                </div>
              </div>

              {/* Smartphone Finale Card */}
              <div
                style={{
                  flex: 1,
                  padding: '18px 24px',
                  borderRadius: 20,
                  backgroundColor: '#F8FAFF',
                  border: '1px solid #CBD5E1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ClaudeLogo size={48} />
                  <GitHubLogo size={48} />
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A' }}>NH Developer</div>
                    <div style={{ fontSize: 15, color: '#475569' }}>
                      Practical AI &amp; Android Tutorials
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px 26px',
                    borderRadius: 999,
                    backgroundColor: isFollowing ? '#16A34A' : '#2563EB',
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 800,
                    transform: `scale(${isFollowing ? interpolate(btnScale, [0, 1], [0.92, 1]) : 1})`,
                    boxShadow: '0 10px 24px rgba(37, 99, 235, 0.25)',
                    ...focusRingStyle(activeCue === 1, 'green'),
                  }}
                >
                  {isFollowing ? '✓ Following' : '+ Follow'}
                </div>
              </div>
            </div>
          </UiCard>

          <CursorPointer
            x={interpolate(frame, [40, 118], [620, 1085], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            y={interpolate(frame, [40, 118], [160, 86], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            clickFrame={120}
          />
        </div>

        {/* iMessage-Style Blue Chat Bubble CTA (Ref Video 2 Style) */}
        <ChatBubbleCTA text="Let's build real AI & Android projects together!" startFrame={140} />

        <AINodeGraphPipeline
          graphId="outro-learn-build-pipeline"
          width={1240}
          height={225}
          studioTitle="FINAL WORKFLOW PIPELINE • LEARN & BUILD"
          overviewFrame={560}
          nodes={[
            {
              id: 's11-trigger',
              label: 'GitHub Skill ZIP',
              subtitle: 'Picked & Verified',
              icon: 'trigger',
              stage: 'amber',
              x: 360,
              y: 340,
              activateFrame: 35,
              beatCaption: 'Step 1 — GitHub Skill ZIP downloaded & verified',
            },
            {
              id: 's11-router',
              label: 'Claude AI Setup',
              subtitle: 'Uploaded & Active',
              icon: 'router',
              stage: 'blue',
              x: 1020,
              y: 340,
              activateFrame: 155,
              beatCaption: 'Step 2 — Imported & enabled inside Claude AI',
            },
            {
              id: 's11-agent',
              label: 'Real Projects',
              subtitle: 'Video & Android UI',
              icon: 'agent',
              stage: 'cyan',
              x: 1680,
              y: 340,
              activateFrame: 300,
              beatCaption: 'Step 3 — Build real AI & Android apps practically',
            },
            {
              id: 's11-success',
              label: 'NH Developer',
              subtitle: 'Like • Subscribe • Share',
              icon: 'success',
              stage: 'emerald',
              x: 2340,
              y: 340,
              activateFrame: 460,
              beatCaption: 'Complete — Subscribe to NH Developer for more!',
            },
          ]}
          edges={[
            { id: 's11-e1', from: 's11-trigger', to: 's11-router', startFrame: 95, endFrame: 155, cometColor: 'gold' },
            { id: 's11-e2', from: 's11-router', to: 's11-agent', startFrame: 225, endFrame: 300, cometColor: 'cyan' },
            { id: 's11-e3', from: 's11-agent', to: 's11-success', startFrame: 375, endFrame: 460, cometColor: 'gold' },
          ]}
        />
      </div>

      <VoiceoverFocusStrip
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { icon: 'zip', label: 'Skills Imported!', sublabel: 'GitHub → Claude AI', accent: 'blue' },
          { icon: 'subscribe', label: 'Like, Subscribe & Share', sublabel: 'Support NH Developer', accent: 'green' },
          { icon: 'nh', label: 'Practical Learning', sublabel: 'Build Real Projects', accent: 'orange' },
        ]}
      />

      <KineticSubtitles
        audioDurationFrames={durationInFrames - 8}
        cues={[
          { text: 'Is tarah aap GitHub se custom Skills lekar Claude mein import kar sakte hain.' },
          { text: 'Video useful laga ho toh Like, Subscribe aur Share zaroor kijiye!' },
          { text: 'NH Developer par hum sirf theory nahi, practical karke sikhate hain. Thank you!' },
        ]}
      />
    </AbsoluteFill>
  );
};
