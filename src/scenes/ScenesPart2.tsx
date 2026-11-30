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
          top: 122,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <KineticHeadline
          prefix="Video Editing"
          highlight="Workflow Skill"
          accent="blue"
          subtitle="Timeline | Trim | Split | Audio | MP4 Export"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 26, width: 1240 }}>
          <UiCard width="100%" padding={26} delay={8} style={focusRingStyle(activeCue === 0 || activeCue === 1 || activeCue === 3, 'blue')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>
                🎬 Video Editing Workflow
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontSize: 13,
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
            <div style={{ marginTop: 18, borderRadius: 16, ...focusRingStyle(activeCue === 3, 'orange') }}>
              <StrikeMyth
                myth="Auto-Creates Video App"
                truth="Plans Architecture & Engine"
                startFrame={110}
              />
            </div>
          </UiCard>

          <UiCard width="100%" padding={26} delay={14} style={focusRingStyle(activeCue === 2, 'blue')}>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#2563EB', marginBottom: 14 }}>
              MULTI-TRACK TIMELINE PREVIEW
            </div>
            <div
              style={{
                position: 'relative',
                padding: 18,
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
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <div style={{ flex: 2, height: 38, borderRadius: 10, backgroundColor: '#2563EB', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 14, fontWeight: 800 }}>
                  Clip 01 (Trim)
                </div>
                <div style={{ fontSize: 20, alignSelf: 'center' }}>✂️</div>
                <div style={{ flex: 1.5, height: 38, borderRadius: 10, backgroundColor: '#7C3AED', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 14, fontWeight: 800 }}>
                  Clip 02 (Split)
                </div>
                <div style={{ flex: 1, height: 38, borderRadius: 10, backgroundColor: '#F97316', color: '#FFF', display: 'flex', alignItems: 'center', paddingLeft: 12, fontSize: 14, fontWeight: 800 }}>
                  MP4
                </div>
              </div>

              {/* Audio Waveform Track */}
              <div
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                }}
              >
                <AudioWaveform bars={34} color="#2563EB" />
              </div>
            </div>
          </UiCard>
        </div>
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
          top: 122,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <KineticHeadline
          prefix="Android UI/UX"
          highlight="Design Skill"
          accent="orange"
          subtitle="Material 3 | Premium UI | Jetpack Compose"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 26, width: 1240 }}>
          <UiCard width="100%" padding={26} delay={8} style={focusRingStyle(activeCue === 0, 'orange')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>
                📱 Android UI/UX Design
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontSize: 13,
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

          <UiCard width="100%" padding={26} delay={14} style={focusRingStyle(activeCue >= 1, 'blue')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#EA580C' }}>
                MATERIAL 3 SCREEN CAROUSEL
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#64748B' }}>
                Theme: {isDarkPreview ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {['Home Screen', 'Editor View', 'Settings'].map((screen, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 220,
                    borderRadius: 20,
                    padding: 14,
                    backgroundColor: isDarkPreview ? '#0F172A' : '#F8FAFF',
                    color: isDarkPreview ? '#F8FAFF' : '#0F172A',
                    border: '2px solid #CBD5E1',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 800 }}>{screen}</div>
                  <div
                    style={{
                      height: 82,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
                    }}
                  />
                  <div
                    style={{
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: isDarkPreview ? '#1E293B' : '#E2E8F0',
                    }}
                  />
                </div>
              ))}
            </div>
          </UiCard>
        </div>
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
          top: 124,
          left: 110,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <KineticHeadline
          prefix="One Claude,"
          highlight="Two Specialized Skills"
          accent="blue"
          subtitle="Architecture + UI/UX Design working together"
        />

        <UiCard width={1160} padding={34} delay={8}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 28 }}>
            <div style={{ padding: 24, borderRadius: 20, backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', ...focusRingStyle(activeCue === 1 || activeCue === 2, 'blue') }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB' }}>SKILL 01</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>
                Video Editing Skill
              </div>
              <div style={{ fontSize: 16, color: '#475569', marginTop: 6 }}>
                Timeline, Trim, Audio &amp; Export Logic
              </div>
            </div>

            <div style={{ transform: `scale(${pulse})`, textAlign: 'center', padding: 14, borderRadius: 22, ...focusRingStyle(activeCue === 0, 'purple') }}>
              <ClaudeLogo size={88} />
              <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginTop: 8 }}>
                UNIFIED OUTPUT
              </div>
            </div>

            <div style={{ padding: 24, borderRadius: 20, backgroundColor: '#FFF7ED', border: '1px solid #FED7AA', ...focusRingStyle(activeCue === 1 || activeCue === 2, 'orange') }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#EA580C' }}>SKILL 02</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', marginTop: 6 }}>
                Android UI/UX Skill
              </div>
              <div style={{ fontSize: 16, color: '#475569', marginTop: 6 }}>
                Material 3 &amp; Jetpack Compose Screens
              </div>
            </div>
          </div>
        </UiCard>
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
          top: 124,
          left: 100,
          right: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
        }}
      >
        <KineticHeadline
          prefix="3 Important"
          highlight="Security & Sync Tips"
          accent="orange"
          subtitle="Stay safe and keep your Claude Skills up to date"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, width: 1240 }}>
          {tips.map((t, idx) => (
            <UiCard
              key={idx}
              width="100%"
              padding={28}
              delay={10 + idx * 12}
              style={focusRingStyle(
                (idx === 0 && (activeCue === 0 || activeCue === 1)) ||
                  (idx === 1 && activeCue === 2) ||
                  (idx === 2 && activeCue === 3),
                'orange'
              )}
            >
              <div style={{ fontSize: 15, fontWeight: 900, color: '#EA580C' }}>CARD {t.num}</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', marginTop: 8 }}>
                🛡️ {t.title}
              </div>
              <div style={{ fontSize: 17, color: '#475569', marginTop: 10, lineHeight: 1.45 }}>
                {t.desc}
              </div>
            </UiCard>
          ))}
        </div>

        <div style={{ borderRadius: 16, ...focusRingStyle(activeCue === 2, 'blue') }}>
          <StrikeMyth myth="GitHub Auto-Syncs to Claude" truth="Re-upload Updated ZIP" startFrame={120} />
        </div>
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
          prefix="Learn Practically."
          highlight="Build Real Projects."
          accent="blue"
          subtitle="NH Developer — Subscribe, Like & Share!"
        />

        <div style={{ position: 'relative' }}>
          <UiCard width={980} padding={32} delay={8}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 36 }}>
              {/* Circular Render Ring + Confetti */}
              <div style={{ position: 'relative', width: 170, height: 170, display: 'grid', placeItems: 'center' }}>
                {confetti.map((c, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      width: 10,
                      height: 10,
                      borderRadius: 3,
                      backgroundColor: c.color,
                      opacity: c.opacity,
                      transform: `translate(${c.x}px, ${c.y}px)`,
                    }}
                  />
                ))}
                <svg width="160" height="160" viewBox="0 0 160 160">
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
                <div style={{ position: 'absolute', fontSize: 28, fontWeight: 900, color: '#0F172A' }}>
                  {ringPct}%
                </div>
              </div>

              {/* Smartphone Finale Card */}
              <div
                style={{
                  flex: 1,
                  padding: 26,
                  borderRadius: 22,
                  backgroundColor: '#F8FAFF',
                  border: '1px solid #CBD5E1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <ClaudeLogo size={54} />
                  <GitHubLogo size={54} />
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A' }}>NH Developer</div>
                    <div style={{ fontSize: 16, color: '#475569' }}>
                      Practical AI &amp; Android Tutorials
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '14px 28px',
                    borderRadius: 999,
                    backgroundColor: isFollowing ? '#16A34A' : '#2563EB',
                    color: '#FFFFFF',
                    fontSize: 20,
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
            x={interpolate(frame, [40, 118], [500, 825], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            y={interpolate(frame, [40, 118], [220, 130], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
            clickFrame={120}
          />
        </div>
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
