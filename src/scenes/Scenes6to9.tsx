import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  FONT_STACK,
  GlassCard,
  KineticSubtitle,
  MONO_STACK,
  SceneFadeWrapper,
  SceneHeader,
  StudioBackground,
  SubtitleCue,
  TapCursor,
} from './shared';

/* ============================================================================
 * SCENE 6 — AI Automatically Writes Motion Graphics Code (396 frames / 13.20s)
 * ========================================================================== */
const SCENE6_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 4.5, text: 'Antigravity AI khud Script samajh kar', highlight: 'Antigravity AI' },
  { startSec: 4.6, endSec: 9.0, text: 'Spring Animations & Kinetic Subtitles', highlight: 'Spring Animations' },
  { startSec: 9.1, endSec: 12.9, text: 'Pura React Motion Code Likh Dega!', highlight: 'React Motion Code' },
];

const CODE_LINES = [
  "import { Series, Audio, spring, staticFile } from 'remotion';",
  'export const MainVideo: React.FC = () => {',
  '  const frame = useCurrentFrame();',
  '  const pop = spring({ frame, fps: 30, config: { damping: 14 } });',
  '  return (',
  '    <Series>',
  '      <Series.Sequence durationInFrames={555}>',
  "        <Audio src={staticFile('voiceover.mp3')} volume={1.0} />",
  '        <KineticSubtitle text="Studio Motion Graphics" />',
  '      </Series.Sequence>',
  '    </Series>',
  '  );',
  '};',
];

export const Scene6AICodeGen: React.FC = () => {
  const frame = useCurrentFrame();
  const visibleLines = Math.min(
    CODE_LINES.length,
    Math.floor(interpolate(frame, [15, 290], [1, CODE_LINES.length], { extrapolateRight: 'clamp' }))
  );
  const beamY = interpolate(frame % 120, [0, 120], [40, 520]);

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#06B6D4" secondaryColor="#3B82F6" />
      <SceneHeader stepTag="SCENE 06" title="AI Writes Motion Graphics Code" accent="#06B6D4" />

      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          padding: '80px 88px 110px',
        }}
      >
        {/* Left: AI Chat Status */}
        <GlassCard
          delay={6}
          tiltY={4}
          borderColor="rgba(6, 182, 212, 0.42)"
          style={{ width: 520, height: 610, padding: 30, fontFamily: FONT_STACK }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8', marginBottom: 20 }}>
            🤖 Antigravity AI Architect
          </div>
          {[
            { label: '✓ Updating src/Root.tsx (1920×1080)', at: 20 },
            { label: '✓ Writing src/MainVideo.tsx', at: 75 },
            { label: '✓ Syncing <Audio staticFile />', at: 145 },
            { label: '✓ Adding Spring & Kinetic Captions', at: 215 },
            { label: '✓ Zero TypeScript Errors!', at: 290 },
          ].map((item) => {
            const active = frame >= item.at;
            return (
              <div
                key={item.label}
                style={{
                  marginBottom: 18,
                  padding: '16px 20px',
                  borderRadius: 14,
                  background: active ? 'rgba(6, 182, 212, 0.14)' : 'rgba(15, 23, 42, 0.7)',
                  border: `1.5px solid ${active ? '#22D3EE' : 'rgba(148,163,184,0.16)'}`,
                  color: active ? '#F8FAFC' : '#64748B',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </GlassCard>

        {/* Right: Code Editor with Cyan Scan Beam */}
        <GlassCard
          delay={12}
          tiltY={-4}
          borderColor="rgba(56, 189, 248, 0.48)"
          style={{
            flex: 1,
            height: 610,
            padding: 30,
            position: 'relative',
            overflow: 'hidden',
            fontFamily: MONO_STACK,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingBottom: 14,
              marginBottom: 16,
              borderBottom: '1px solid rgba(148,163,184,0.2)',
              fontSize: 18,
              color: '#38BDF8',
              fontWeight: 700,
            }}
          >
            <span>📄 src/Root.tsx &amp; src/MainVideo.tsx</span>
            <span style={{ color: '#34D399' }}>TypeScript Strict ✓</span>
          </div>

          {/* Cyan glow scan beam */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: beamY,
              height: 46,
              background: 'linear-gradient(180deg, transparent, rgba(34, 211, 238, 0.16), transparent)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ fontSize: 20, lineHeight: 1.65 }}>
            {CODE_LINES.slice(0, visibleLines).map((line, i) => (
              <div key={i} style={{ display: 'flex', gap: 18 }}>
                <span style={{ color: '#475569', width: 28, textAlign: 'right' }}>{i + 1}</span>
                <span
                  style={{
                    color:
                      line.includes('Audio') || line.includes('spring')
                        ? '#FACC15'
                        : line.includes('import') || line.includes('export')
                          ? '#38BDF8'
                          : '#E2E8F0',
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE6_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 7 — 1-Tap Free Remotion Cloud Render Setup (478 frames / 15.93s)
 * ========================================================================== */
const SCENE7_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.2, text: 'Code Ready hote hi Cloud Render Open kijiye', highlight: 'Cloud Render' },
  { startSec: 5.3, endSec: 10.4, text: '16:9 YouTube ya 9:16 Shorts Choose kijiye', highlight: '16:9 YouTube' },
  { startSec: 10.5, endSec: 15.6, text: 'Aur Start Free Cloud Render par Click!', highlight: 'Start Free Cloud Render' },
];

export const Scene7CloudRenderSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const isShortsSelected = frame >= 180 && frame < 270;

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#F59E0B" secondaryColor="#38BDF8" />
      <SceneHeader stepTag="SCENE 07" title="1-Tap Free Remotion Cloud Render" accent="#F59E0B" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 30 }}>
        <GlassCard
          delay={6}
          borderColor="rgba(245, 158, 11, 0.45)"
          style={{ width: 1060, padding: 48, fontFamily: FONT_STACK, position: 'relative' }}
        >
          <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginBottom: 10 }}>
            🎞 Remotion Cloud Render
          </div>
          <div style={{ fontSize: 21, color: '#94A3B8', marginBottom: 34 }}>
            Render 1080p MP4 on Free GitHub Actions Ubuntu Runners
          </div>

          <div style={{ display: 'flex', gap: 28, marginBottom: 38 }}>
            <div
              style={{
                flex: 1,
                padding: 28,
                borderRadius: 20,
                background: !isShortsSelected
                  ? 'rgba(56, 189, 248, 0.16)'
                  : 'rgba(15, 23, 42, 0.8)',
                border: `2.5px solid ${!isShortsSelected ? '#38BDF8' : 'rgba(148,163,184,0.2)'}`,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>📺 16:9 YouTube</div>
              <div style={{ fontSize: 20, color: '#38BDF8', marginTop: 8, fontFamily: MONO_STACK }}>
                1920 × 1080 • 30fps
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: 28,
                borderRadius: 20,
                background: isShortsSelected
                  ? 'rgba(245, 158, 11, 0.16)'
                  : 'rgba(15, 23, 42, 0.8)',
                border: `2.5px solid ${isShortsSelected ? '#F59E0B' : 'rgba(148,163,184,0.2)'}`,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>📱 9:16 Shorts</div>
              <div style={{ fontSize: 20, color: '#FACC15', marginTop: 8, fontFamily: MONO_STACK }}>
                1080 × 1920 • 30fps
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '24px 40px',
              borderRadius: 20,
              background: 'linear-gradient(90deg, #F59E0B, #EF4444)',
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 900,
              textAlign: 'center',
              boxShadow: '0 14px 36px rgba(245, 158, 11, 0.42)',
            }}
          >
            🚀 Start Free Cloud Render (.mp4)
          </div>

          <TapCursor x={760} y={240} tapFrame={175} color="#FACC15" />
          <TapCursor x={530} y={375} tapFrame={380} color="#38BDF8" />
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE7_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 8 — Cloud Pipeline 0% -> 100% & Play Exported MP4 (526 frames / 17.53s)
 * ========================================================================== */
const SCENE8_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.8, text: 'Project Seedha GitHub Cloud Server par Upload', highlight: 'GitHub Cloud' },
  { startSec: 5.9, endSec: 11.8, text: 'Bina Phone ki RAM ya Battery kharch kiye', highlight: 'RAM ya Battery' },
  { startSec: 11.9, endSec: 17.2, text: '100% Complete → Play Exported Full HD MP4!', highlight: '100% Complete' },
];

export const Scene8CloudPipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.round(
    interpolate(frame, [30, 340], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const doneSpring = spring({
    frame: Math.max(0, frame - 350),
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#10B981" secondaryColor="#3B82F6" />
      <SceneHeader stepTag="SCENE 08" title="Cloud Render Pipeline → 100% Complete" accent="#10B981" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 30 }}>
        <GlassCard
          delay={6}
          borderColor="rgba(52, 211, 153, 0.45)"
          style={{ width: 1260, padding: 48, fontFamily: FONT_STACK, position: 'relative' }}
        >
          {/* Animated Pipeline Diagram */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 42,
            }}
          >
            {[
              { icon: '📱', title: 'Android Phone', sub: 'Zero RAM/Battery Load', color: '#38BDF8' },
              { icon: '☁️', title: 'GitHub Ubuntu Cloud', sub: 'Remotion + FFmpeg Render', color: '#8B5CF6' },
              { icon: '🎬', title: '1080p MP4 Ready', sub: 'Saved to Gallery', color: '#34D399' },
            ].map((node, idx) => (
              <React.Fragment key={node.title}>
                <div
                  style={{
                    width: 310,
                    padding: 24,
                    borderRadius: 20,
                    background: 'rgba(15, 23, 42, 0.9)',
                    border: `2px solid ${node.color}`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 44 }}>{node.icon}</div>
                  <div style={{ fontSize: 23, fontWeight: 900, color: '#FFFFFF', marginTop: 8 }}>
                    {node.title}
                  </div>
                  <div style={{ fontSize: 17, color: node.color, marginTop: 6 }}>{node.sub}</div>
                </div>
                {idx < 2 && (
                  <div style={{ fontSize: 36, color: '#38BDF8', fontWeight: 900 }}>━━➤</div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Live Progress Bar 0% -> 100% */}
          <div style={{ marginBottom: 34 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 24,
                fontWeight: 800,
                color: '#F8FAFC',
                marginBottom: 12,
              }}
            >
              <span>Cloud Render Progress</span>
              <span style={{ color: progress === 100 ? '#34D399' : '#38BDF8', fontFamily: MONO_STACK }}>
                {progress}%
              </span>
            </div>
            <div
              style={{
                height: 22,
                borderRadius: 99,
                background: 'rgba(148, 163, 184, 0.2)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #38BDF8, #8B5CF6, #34D399)',
                }}
              />
            </div>
          </div>

          {/* Green Play Exported Full HD MP4 Button */}
          {frame >= 350 && (
            <div
              style={{
                textAlign: 'center',
                opacity: doneSpring,
                transform: `scale(${interpolate(doneSpring, [0, 1], [0.88, 1])})`,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '22px 48px',
                  borderRadius: 20,
                  background: 'linear-gradient(90deg, #059669, #10B981)',
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: '0 14px 36px rgba(16, 185, 129, 0.5)',
                }}
              >
                ▶ Play Exported Full HD MP4
              </div>
              <TapCursor x={630} y={465} tapFrame={455} color="#34D399" />
            </div>
          )}
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE8_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 9 — Final Exported MP4 Showcase & Outro (571 frames / 19.03s)
 * ========================================================================== */
const SCENE9_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.5, text: 'Crystal-Clear Voiceover & Studio Motion Graphics', highlight: 'Studio Motion Graphics' },
  { startSec: 5.6, endSec: 11.8, text: 'Sab kuch sirf ek Android Phone se!', highlight: 'Android Phone' },
  { startSec: 11.9, endSec: 16.2, text: 'Video ko Like & Channel ko Subscribe kijiye!', highlight: 'Subscribe' },
  { startSec: 16.3, endSec: 18.8, text: 'Powered by NH Developer!', highlight: 'NH Developer' },
];

export const Scene9OutroFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#4285F4" secondaryColor="#EC4899" />
      <SceneHeader stepTag="FINALE" title="Full HD MP4 Playback & Subscribe" accent="#34D399" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 24,
          fontFamily: FONT_STACK,
        }}
      >
        <GlassCard
          delay={4}
          borderColor="rgba(56, 189, 248, 0.5)"
          style={{
            width: 1140,
            padding: 52,
            textAlign: 'center',
            transform: `scale(${interpolate(cardSpring, [0, 1], [0.9, 1])})`,
          }}
        >
          <Img
            src={staticFile('nh-logo.svg')}
            style={{
              width: 124,
              height: 124,
              borderRadius: 30,
              boxShadow: '0 0 40px rgba(56, 189, 248, 0.55)',
            }}
          />
          <h2
            style={{
              margin: '24px 0 10px',
              fontSize: 58,
              fontWeight: 900,
              color: '#FFFFFF',
            }}
          >
            NH Antigravity Linux OS
          </h2>
          <p style={{ margin: 0, fontSize: 26, color: '#94A3B8' }}>
            Full HD 1080p Remotion Video Studio — Directly From Android
          </p>

          {/* Like / Subscribe / Comment CTA Cards */}
          <div
            style={{
              marginTop: 40,
              display: 'flex',
              justifyContent: 'center',
              gap: 28,
              opacity: ctaSpring,
              transform: `translateY(${interpolate(ctaSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            {[
              { icon: '👍', label: 'LIKE VIDEO', color: '#38BDF8' },
              { icon: '🔔', label: 'SUBSCRIBE', color: '#EF4444' },
              { icon: '💬', label: 'COMMENT FEEDBACK', color: '#34D399' },
            ].map((cta) => (
              <div
                key={cta.label}
                style={{
                  padding: '20px 34px',
                  borderRadius: 18,
                  background: `${cta.color}1E`,
                  border: `2px solid ${cta.color}`,
                  color: '#FFFFFF',
                  fontSize: 24,
                  fontWeight: 900,
                  boxShadow: `0 10px 26px ${cta.color}33`,
                }}
              >
                {cta.icon} {cta.label}
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 38,
              fontSize: 26,
              fontWeight: 800,
              color: '#FACC15',
              letterSpacing: 1.5,
            }}
          >
            POWERED BY NH DEVELOPER
          </div>
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE9_CUES} />
    </SceneFadeWrapper>
  );
};
