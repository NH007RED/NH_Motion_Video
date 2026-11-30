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
 * SCENE 1 — Hook & App Launch (555 frames / 18.50s)
 * ========================================================================== */
const SCENE1_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 3.4, text: 'Namaste dosto! Sirf Android Phone se', highlight: 'Android Phone' },
  { startSec: 3.5, endSec: 7.4, text: 'Bina kisi Laptop ya Heavy PC ke', highlight: 'Laptop' },
  { startSec: 7.5, endSec: 11.8, text: 'NH Antigravity Linux OS mein', highlight: 'NH Antigravity' },
  { startSec: 11.9, endSec: 15.2, text: 'Studio-Level Full HD Motion Video', highlight: 'Full HD' },
  { startSec: 15.3, endSec: 18.2, text: 'App Open se Final MP4 Play tak!', highlight: 'Final MP4' },
];

export const Scene1HookLaunch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEnter = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const splashStart = 120;
  const splashProgress = spring({
    frame: Math.max(0, frame - splashStart),
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const desktopStart = 310;
  const desktopReveal = spring({
    frame: Math.max(0, frame - desktopStart),
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  const orbitDeg = interpolate(frame, [0, 555], [0, 240]);
  const titleSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#4285F4" secondaryColor="#34A853" />
      <SceneHeader stepTag="SCENE 01" title="Hook & App Launch" accent="#4285F4" />

      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 90,
          padding: '80px 100px 110px',
        }}
      >
        {/* Left: Kinetic Title & Orbital Arch A */}
        <div
          style={{
            width: 760,
            opacity: titleSpring,
            transform: `translateX(${interpolate(titleSpring, [0, 1], [-48, 0])}px)`,
          }}
        >
          <div style={{ position: 'relative', width: 170, height: 170, marginBottom: 30 }}>
            <div
              style={{
                position: 'absolute',
                inset: -16,
                borderRadius: '50%',
                border: '3px dashed rgba(56, 189, 248, 0.55)',
                transform: `rotate(${orbitDeg}deg)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: -30,
                borderRadius: '50%',
                border: '2px solid rgba(250, 204, 21, 0.25)',
                transform: `rotate(${-orbitDeg * 0.7}deg)`,
              }}
            />
            <Img
              src={staticFile('nh-logo.svg')}
              style={{
                width: 170,
                height: 170,
                borderRadius: 40,
                boxShadow: '0 0 48px rgba(66, 133, 244, 0.45)',
              }}
            />
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: 3,
              fontFamily: FONT_STACK,
              marginBottom: 14,
            }}
          >
            ANDROID → LINUX VIDEO STUDIO
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.04,
              fontFamily: FONT_STACK,
              background: 'linear-gradient(95deg, #FFFFFF 20%, #38BDF8 65%, #34D399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            NH ANTIGRAVITY LINUX OS
          </h1>
          <p
            style={{
              marginTop: 22,
              fontSize: 30,
              lineHeight: 1.45,
              color: '#CBD5E1',
              fontFamily: FONT_STACK,
            }}
          >
            Create studio-grade <b>1080p Remotion Motion Graphics</b> directly from your
            Android phone — zero laptop required.
          </p>
        </div>

        {/* Right: 3D Android Phone Launching NH Antigravity */}
        <GlassCard
          delay={10}
          tiltY={-8}
          tiltX={3}
          borderColor="rgba(56, 189, 248, 0.45)"
          style={{
            width: 430,
            height: 760,
            borderRadius: 52,
            padding: 18,
            position: 'relative',
            opacity: phoneEnter,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 38,
              background: 'linear-gradient(180deg, #0B1120 0%, #050811 100%)',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(148, 163, 184, 0.18)',
            }}
          >
            {/* Status bar */}
            <div
              style={{
                height: 38,
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 15,
                color: '#94A3B8',
                fontFamily: MONO_STACK,
              }}
            >
              <span>12:45</span>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: '#020617',
                  border: '2px solid #1E293B',
                }}
              />
              <span>5G • 94%</span>
            </div>

            {/* Phase A: Home Screen App Grid */}
            <div
              style={{
                padding: '44px 28px',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 24,
                opacity: interpolate(splashProgress, [0, 0.5], [1, 0]),
              }}
            >
              {['Files', 'Gallery', 'Notes', 'Browser', 'NH Antigravity', 'Music'].map((app, i) => {
                const isTarget = app === 'NH Antigravity';
                return (
                  <div
                    key={app}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    {isTarget ? (
                      <Img
                        src={staticFile('nh-logo.svg')}
                        style={{
                          width: 82,
                          height: 82,
                          borderRadius: 22,
                          boxShadow: '0 0 28px rgba(56, 189, 248, 0.65)',
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: 82,
                          height: 82,
                          borderRadius: 22,
                          background: `linear-gradient(135deg, rgba(30,41,59,0.9), rgba(15,23,42,0.9))`,
                          border: '1px solid rgba(148,163,184,0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 28,
                          color: '#64748B',
                          fontFamily: FONT_STACK,
                        }}
                      >
                        {['📁', '🖼️', '📝', '🌐', '', '🎵'][i]}
                      </div>
                    )}
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: isTarget ? 800 : 500,
                        color: isTarget ? '#38BDF8' : '#94A3B8',
                        fontFamily: FONT_STACK,
                        textAlign: 'center',
                      }}
                    >
                      {app}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tap on NH Antigravity icon */}
            <TapCursor x={197} y={320} tapFrame={95} color="#38BDF8" />

            {/* Phase B: Animated Boot Splash */}
            {frame >= splashStart && (
              <AbsoluteFill
                style={{
                  top: 38,
                  background: 'radial-gradient(circle at 50% 45%, #172554 0%, #04070D 80%)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: interpolate(desktopReveal, [0, 0.6], [splashProgress, 0]),
                  transform: `scale(${interpolate(splashProgress, [0, 1], [0.85, 1])})`,
                }}
              >
                <Img
                  src={staticFile('nh-logo.svg')}
                  style={{
                    width: 132,
                    height: 132,
                    borderRadius: 32,
                    boxShadow: '0 0 42px rgba(56, 189, 248, 0.6)',
                  }}
                />
                <div
                  style={{
                    marginTop: 24,
                    fontSize: 22,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    fontFamily: FONT_STACK,
                    letterSpacing: 1.2,
                  }}
                >
                  BOOTING LINUX OS...
                </div>
                <div
                  style={{
                    marginTop: 18,
                    width: 220,
                    height: 6,
                    borderRadius: 99,
                    background: 'rgba(148,163,184,0.2)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${interpolate(frame, [splashStart, desktopStart], [5, 100], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      })}%`,
                      background: 'linear-gradient(90deg, #4285F4, #34A853, #FBBC05, #EA4335)',
                    }}
                  />
                </div>
              </AbsoluteFill>
            )}

            {/* Phase C: Linux Desktop Opens */}
            {frame >= desktopStart && (
              <AbsoluteFill
                style={{
                  top: 38,
                  background: 'linear-gradient(180deg, #091124 0%, #040812 100%)',
                  opacity: desktopReveal,
                  padding: 16,
                }}
              >
                <div
                  style={{
                    height: 34,
                    borderRadius: 10,
                    background: 'rgba(15, 23, 42, 0.92)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 12px',
                    fontSize: 13,
                    color: '#38BDF8',
                    fontFamily: MONO_STACK,
                  }}
                >
                  <span>NH-OS Desktop</span>
                  <span style={{ color: '#34D399' }}>● READY</span>
                </div>
                <div
                  style={{
                    marginTop: 16,
                    height: 280,
                    borderRadius: 16,
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    padding: 16,
                    fontFamily: MONO_STACK,
                    fontSize: 14,
                    color: '#E2E8F0',
                  }}
                >
                  <div style={{ color: '#38BDF8', fontWeight: 700, marginBottom: 10 }}>
                    &gt;_ NH Antigravity Terminal
                  </div>
                  <div style={{ color: '#34D399' }}>$ ffmpeg -version</div>
                  <div style={{ color: '#94A3B8', marginTop: 4 }}>ffmpeg version 8.1.3-nh</div>
                  <div style={{ color: '#34D399', marginTop: 12 }}>$ remotion --studio</div>
                  <div style={{ color: '#FACC15', marginTop: 4 }}>Workspace: Ready ✓</div>
                </div>
              </AbsoluteFill>
            )}
          </div>
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE1_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 2 — Linux Desktop Workspace Tour (903 frames / 30.10s)
 * ========================================================================== */
const SCENE2_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.5, text: 'Home Screen par NH Antigravity Open kijiye', highlight: 'NH Antigravity' },
  { startSec: 5.6, endSec: 12.0, text: 'Pura Linux Laptop jaisa Desktop Layout', highlight: 'Linux Laptop' },
  { startSec: 12.1, endSec: 18.5, text: 'Floating Windows & Live RAM-ROM Monitor', highlight: 'RAM-ROM Monitor' },
  { startSec: 18.6, endSec: 24.5, text: 'Built-in Linux Terminal aur 1-Tap FFmpeg', highlight: 'FFmpeg' },
  { startSec: 24.6, endSec: 29.8, text: '10 Pro Video Skills pehle se Ready!', highlight: '10 Pro Video Skills' },
];

export const Scene2DesktopTour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ramPct = Math.round(42 + 8 * Math.sin(frame * 0.04));
  const romPct = 61;

  const badge1 = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 130 } });
  const badge2 = spring({ frame: Math.max(0, frame - 240), fps, config: { damping: 14, stiffness: 130 } });
  const badge3 = spring({ frame: Math.max(0, frame - 420), fps, config: { damping: 14, stiffness: 130 } });

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#38BDF8" secondaryColor="#6366F1" />
      <SceneHeader stepTag="SCENE 02" title="Linux Desktop Workspace Tour" accent="#38BDF8" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 40 }}>
        {/* Main 3D Linux Desktop Frame */}
        <GlassCard
          delay={6}
          tiltX={2}
          tiltY={-2}
          borderColor="rgba(56, 189, 248, 0.42)"
          style={{
            width: 1440,
            height: 700,
            padding: 20,
            position: 'relative',
          }}
        >
          {/* Slim Top Bar */}
          <div
            style={{
              height: 56,
              borderRadius: 16,
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 24px',
              fontFamily: MONO_STACK,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Img src={staticFile('nh-logo.svg')} style={{ width: 34, height: 34, borderRadius: 8 }} />
              <span style={{ color: '#F8FAFC', fontWeight: 800, fontSize: 20 }}>NH Antigravity OS</span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 8,
                  background: 'rgba(56, 189, 248, 0.16)',
                  color: '#38BDF8',
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                &gt;_ Term
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 8,
                  background: 'rgba(139, 92, 246, 0.16)',
                  color: '#C4B5FD',
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                ⌨ KB
              </span>
            </div>

            {/* Live RAM / ROM Monitor */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 26, fontSize: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#94A3B8' }}>RAM</span>
                <div
                  style={{
                    width: 110,
                    height: 10,
                    borderRadius: 99,
                    background: 'rgba(148,163,184,0.2)',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ width: `${ramPct}%`, height: '100%', background: '#34D399' }} />
                </div>
                <span style={{ color: '#34D399', fontWeight: 700 }}>{ramPct}%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#94A3B8' }}>ROM</span>
                <div
                  style={{
                    width: 110,
                    height: 10,
                    borderRadius: 99,
                    background: 'rgba(148,163,184,0.2)',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ width: `${romPct}%`, height: '100%', background: '#38BDF8' }} />
                </div>
                <span style={{ color: '#38BDF8', fontWeight: 700 }}>{romPct}%</span>
              </div>
            </div>
          </div>

          {/* Floating Windows Inside Desktop */}
          <div style={{ display: 'flex', gap: 26, marginTop: 24, height: 575 }}>
            {/* Window 1: AI Chat */}
            <div
              style={{
                flex: 1.15,
                borderRadius: 20,
                background: 'rgba(9, 14, 28, 0.92)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBottom: 14,
                  borderBottom: '1px solid rgba(148,163,184,0.16)',
                  fontFamily: FONT_STACK,
                }}
              >
                <span style={{ color: '#38BDF8', fontWeight: 800, fontSize: 20 }}>
                  ✨ AI Chat & Video Director
                </span>
                <span style={{ color: '#64748B', fontSize: 16 }}>Floating Window #1</span>
              </div>
              <div
                style={{
                  marginTop: 22,
                  padding: 20,
                  borderRadius: 16,
                  background: 'rgba(30, 41, 59, 0.55)',
                  color: '#E2E8F0',
                  fontSize: 20,
                  lineHeight: 1.5,
                  fontFamily: FONT_STACK,
                }}
              >
                Ready to generate Remotion 1080p motion graphics, FFmpeg edits, and kinetic
                subtitles directly on Linux OS.
              </div>
              <div
                style={{
                  marginTop: 'auto',
                  padding: '16px 20px',
                  borderRadius: 14,
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#94A3B8',
                  fontSize: 18,
                  fontFamily: FONT_STACK,
                }}
              >
                Paste your script here...
              </div>
            </div>

            {/* Window 2: Built-in Linux Terminal */}
            <div
              style={{
                flex: 1,
                borderRadius: 20,
                background: 'rgba(2, 6, 16, 0.95)',
                border: '1px solid rgba(52, 211, 153, 0.32)',
                padding: 24,
                fontFamily: MONO_STACK,
                fontSize: 18,
                lineHeight: 1.7,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBottom: 14,
                  borderBottom: '1px solid rgba(148,163,184,0.16)',
                  marginBottom: 16,
                }}
              >
                <span style={{ color: '#34D399', fontWeight: 800 }}>&gt;_ Linux Terminal</span>
                <span style={{ color: '#64748B', fontSize: 15 }}>ubuntu-arm64</span>
              </div>
              <div style={{ color: '#38BDF8' }}>nh@antigravity:~/NH_Motion_Video$</div>
              <div style={{ color: '#E2E8F0' }}>ffmpeg -version</div>
              <div style={{ color: '#94A3B8' }}>ffmpeg version 8.1.3 (libx264, aac, ass)</div>
              <div style={{ color: '#38BDF8', marginTop: 14 }}>nh@antigravity:~/NH_Motion_Video$</div>
              <div style={{ color: '#E2E8F0' }}>ls active-skills/</div>
              <div style={{ color: '#FACC15' }}>✓ 10 Video & Motion Skills Loaded</div>
            </div>
          </div>

          {/* Popping Glassmorphism Callout Badges */}
          {[
            { label: '🪟 Linux Floating Windows', s: badge1, top: 110, left: -55, color: '#38BDF8' },
            { label: '🎬 FFmpeg 8.1.3 Ready', s: badge2, top: 260, right: -55, color: '#34D399' },
            { label: '⚡ 10 Video Skills', s: badge3, bottom: 70, left: -45, color: '#FACC15' },
          ].map((b) => (
            <div
              key={b.label}
              style={{
                position: 'absolute',
                top: b.top,
                bottom: b.bottom,
                left: b.left,
                right: b.right,
                padding: '16px 28px',
                borderRadius: 18,
                background: 'rgba(15, 23, 42, 0.94)',
                border: `2px solid ${b.color}`,
                boxShadow: `0 16px 36px rgba(0,0,0,0.65), 0 0 28px ${b.color}44`,
                color: '#FFFFFF',
                fontSize: 24,
                fontWeight: 800,
                fontFamily: FONT_STACK,
                opacity: b.s,
                transform: `scale(${interpolate(b.s, [0, 1], [0.78, 1])})`,
              }}
            >
              {b.label}
            </div>
          ))}
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE2_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 3 — Paste Any Script -> Smart VIDEO / CODE Popup (813 frames / 27.10s)
 * ========================================================================== */
const SCENE3_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.8, text: 'Ab video banana bilkul aasan hai!', highlight: 'aasan' },
  { startSec: 5.9, endSec: 12.5, text: 'ChatGPT ya Gemini ki koi bhi Script Paste kijiye', highlight: 'Script Paste' },
  { startSec: 12.6, endSec: 18.8, text: 'Send dabate hi Smart Popup aayega', highlight: 'Smart Popup' },
  { startSec: 18.9, endSec: 26.8, text: 'CODE ya VIDEO — Bas VIDEO par Tap kijiye!', highlight: 'VIDEO' },
];

export const Scene3ScriptPopup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typedChars = Math.min(
    118,
    Math.floor(interpolate(frame, [30, 220], [0, 118], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const fullScript =
    'Create a studio-quality 1080p Remotion motion graphics video for NH Antigravity Linux OS with kinetic subtitles...';

  const popupStart = 320;
  const popupSpring = spring({
    frame: Math.max(0, frame - popupStart),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const ringPulse = 1 + 0.06 * Math.sin(frame * 0.16);

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#EC4899" secondaryColor="#38BDF8" />
      <SceneHeader stepTag="SCENE 03" title="Paste Script → Smart VIDEO / CODE Popup" accent="#EC4899" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 30 }}>
        <GlassCard
          delay={6}
          tiltY={2}
          borderColor="rgba(236, 72, 153, 0.35)"
          style={{ width: 1220, height: 660, padding: 34, position: 'relative' }}
        >
          {/* Chat Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 18,
              borderBottom: '1px solid rgba(148,163,184,0.18)',
              fontFamily: FONT_STACK,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Img src={staticFile('nh-logo.svg')} style={{ width: 38, height: 38, borderRadius: 10 }} />
              <span style={{ fontSize: 26, fontWeight: 800, color: '#F8FAFC' }}>
                NH Antigravity AI Chat
              </span>
            </div>
            <span style={{ fontSize: 18, color: '#38BDF8', fontFamily: MONO_STACK }}>
              ChatGPT / Gemini Script Ready
            </span>
          </div>

          {/* Pasted Script Box */}
          <div
            style={{
              marginTop: 40,
              padding: 30,
              borderRadius: 22,
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1.5px solid rgba(56, 189, 248, 0.35)',
              minHeight: 210,
              fontFamily: FONT_STACK,
              fontSize: 28,
              lineHeight: 1.5,
              color: '#E2E8F0',
            }}
          >
            <div style={{ fontSize: 16, color: '#38BDF8', fontWeight: 700, marginBottom: 10 }}>
              USER PROMPT
            </div>
            {fullScript.slice(0, typedChars)}
            <span style={{ color: '#38BDF8', opacity: frame % 20 < 10 ? 1 : 0 }}>|</span>
          </div>

          {/* Send Bar */}
          <div style={{ marginTop: 36, display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                padding: '18px 42px',
                borderRadius: 18,
                background: 'linear-gradient(90deg, #2563EB, #38BDF8)',
                color: '#FFFFFF',
                fontSize: 24,
                fontWeight: 800,
                fontFamily: FONT_STACK,
                boxShadow: '0 10px 28px rgba(56, 189, 248, 0.4)',
              }}
            >
              Send ➤
            </div>
          </div>

          <TapCursor x={1085} y={425} tapFrame={270} color="#38BDF8" />

          {/* Smart Popup: VIDEO / CODE */}
          {frame >= popupStart && (
            <AbsoluteFill
              style={{
                background: 'rgba(2, 6, 23, 0.78)',
                borderRadius: 28,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: popupSpring,
              }}
            >
              <div
                style={{
                  width: 780,
                  padding: 42,
                  borderRadius: 28,
                  background: 'linear-gradient(155deg, #0F172A, #070B14)',
                  border: '2px solid rgba(56, 189, 248, 0.55)',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.85)',
                  textAlign: 'center',
                  transform: `scale(${interpolate(popupSpring, [0, 1], [0.85, 1])})`,
                  fontFamily: FONT_STACK,
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginBottom: 14 }}>
                  Is prompt se kya banana hai?
                </div>
                <div style={{ fontSize: 21, color: '#94A3B8', marginBottom: 38 }}>
                  Choose your target output mode
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 36 }}>
                  {/* Highlighted VIDEO button */}
                  <div
                    style={{
                      position: 'relative',
                      padding: '24px 48px',
                      borderRadius: 20,
                      background: 'linear-gradient(135deg, #EF4444, #06B6D4)',
                      color: '#FFFFFF',
                      fontSize: 32,
                      fontWeight: 900,
                      boxShadow: '0 0 36px rgba(6, 182, 212, 0.6)',
                      transform: `scale(${ringPulse})`,
                      border: '3px solid #FFFFFF',
                    }}
                  >
                    🎬 VIDEO
                  </div>

                  <div
                    style={{
                      padding: '24px 48px',
                      borderRadius: 20,
                      background: 'rgba(30, 41, 59, 0.85)',
                      border: '1.5px solid rgba(148, 163, 184, 0.3)',
                      color: '#94A3B8',
                      fontSize: 32,
                      fontWeight: 800,
                    }}
                  >
                    💻 CODE
                  </div>
                </div>
              </div>
              <TapCursor x={470} y={405} tapFrame={520} color="#FACC15" />
            </AbsoluteFill>
          )}
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE3_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 4 — 1-Tap Video Workspace Creation (379 frames / 12.63s)
 * ========================================================================== */
const SCENE4_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 4.5, text: 'Workspace set nahi hai toh Popup aayega', highlight: 'Popup' },
  { startSec: 4.6, endSec: 8.6, text: 'Bas 1-Tap Create Workspace par click kijiye', highlight: '1-Tap Create Workspace' },
  { startSec: 8.7, endSec: 12.3, text: 'Complete Remotion Project Ready!', highlight: 'Remotion Project' },
];

export const Scene4WorkspaceCreate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tapFrame = 125;
  const createdStart = 175;
  const checkSpring = spring({
    frame: Math.max(0, frame - createdStart),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#10B981" secondaryColor="#38BDF8" />
      <SceneHeader stepTag="SCENE 04" title="1-Tap Video Workspace Creation" accent="#10B981" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 30 }}>
        <GlassCard
          delay={6}
          borderColor="rgba(16, 185, 129, 0.45)"
          style={{
            width: 980,
            padding: 52,
            textAlign: 'center',
            position: 'relative',
            fontFamily: FONT_STACK,
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>
            Pehle Video Workspace Banayein
          </div>
          <div style={{ fontSize: 22, color: '#94A3B8', marginTop: 12 }}>
            Auto-scaffolds Remotion 4.0 + TypeScript + Public Media Folder
          </div>

          <div
            style={{
              marginTop: 38,
              display: 'inline-block',
              padding: '22px 46px',
              borderRadius: 18,
              background: 'linear-gradient(90deg, #059669, #10B981)',
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 900,
              boxShadow: '0 12px 34px rgba(16, 185, 129, 0.45)',
            }}
          >
            ⚡ 1-Tap Create Workspace
          </div>

          <TapCursor x={490} y={220} tapFrame={tapFrame} color="#34D399" />

          {/* Auto-created workspace tree + green checkmark */}
          {frame >= createdStart && (
            <div
              style={{
                marginTop: 42,
                padding: 28,
                borderRadius: 20,
                background: 'rgba(2, 6, 23, 0.85)',
                border: '1.5px solid rgba(52, 211, 153, 0.5)',
                opacity: checkSpring,
                transform: `scale(${interpolate(checkSpring, [0, 1], [0.86, 1])})`,
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: '#34D399', marginBottom: 14 }}>
                ✓ Video Workspace Ready! (NH_Motion_Video)
              </div>
              <div
                style={{
                  fontFamily: MONO_STACK,
                  fontSize: 20,
                  color: '#CBD5E1',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 28,
                }}
              >
                <span>📁 src/Root.tsx</span>
                <span>📁 src/MainVideo.tsx</span>
                <span>📁 public/</span>
              </div>
            </div>
          )}
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE4_CUES} />
    </SceneFadeWrapper>
  );
};

/* ============================================================================
 * SCENE 5 — Attach ElevenLabs .mp3 & Video Skills (739 frames / 24.63s)
 * ========================================================================== */
const SCENE5_CUES: SubtitleCue[] = [
  { startSec: 0.2, endSec: 5.5, text: 'Ab khulega Video Skills & Audio Setup', highlight: 'Video Skills' },
  { startSec: 5.6, endSec: 12.2, text: 'ElevenLabs AI Voiceover MP3 (Max 2 MB)', highlight: 'ElevenLabs' },
  { startSec: 12.3, endSec: 18.5, text: 'Select MP3 → public/voiceover.mp3 Saved!', highlight: 'voiceover.mp3' },
  { startSec: 18.6, endSec: 24.3, text: 'Skills Check kijiye aur Create Video Now!', highlight: 'Create Video Now' },
];

export const Scene5AudioAndSkills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mp3Attached = frame >= 240;
  const badgeSpring = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  const skills = [
    'FFmpeg Pro Local Editor',
    'Remotion Motion Graphics Architect',
    'Kinetic Captions & Subtitles Pro',
    'Scene-by-Scene Motion Designer',
  ];

  return (
    <SceneFadeWrapper>
      <StudioBackground accentColor="#8B5CF6" secondaryColor="#34D399" />
      <SceneHeader stepTag="SCENE 05" title="Attach ElevenLabs .mp3 & Video Skills" accent="#8B5CF6" />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 35 }}>
        <GlassCard
          delay={6}
          borderColor="rgba(139, 92, 246, 0.45)"
          style={{ width: 1260, padding: 42, fontFamily: FONT_STACK, position: 'relative' }}
        >
          <div style={{ display: 'flex', gap: 40 }}>
            {/* Left: Audio Attachment */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#F8FAFC', marginBottom: 18 }}>
                🎵 Voiceover Audio (Max 2 MB)
              </div>
              <div
                style={{
                  padding: '18px 28px',
                  borderRadius: 16,
                  background: 'linear-gradient(90deg, #4F46E5, #7C3AED)',
                  color: '#FFFFFF',
                  fontSize: 24,
                  fontWeight: 800,
                  display: 'inline-block',
                  boxShadow: '0 10px 26px rgba(124, 58, 237, 0.45)',
                }}
              >
                🎵 Select .mp3
              </div>

              {mp3Attached && (
                <div
                  style={{
                    marginTop: 26,
                    padding: 22,
                    borderRadius: 18,
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1.5px solid #34D399',
                    opacity: badgeSpring,
                    transform: `scale(${interpolate(badgeSpring, [0, 1], [0.9, 1])})`,
                  }}
                >
                  <div style={{ fontSize: 24, fontWeight: 900, color: '#34D399' }}>
                    ✓ voiceover.mp3 attached (1.6 MB)
                  </div>
                  {/* Animated waveform pulse */}
                  <div
                    style={{
                      marginTop: 18,
                      height: 54,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                    }}
                  >
                    {Array.from({ length: 28 }, (_, i) => {
                      const h = 12 + Math.abs(Math.sin(frame * 0.22 + i * 0.55)) * 38;
                      return (
                        <div
                          key={i}
                          style={{
                            width: 8,
                            height: h,
                            borderRadius: 4,
                            background: i % 2 === 0 ? '#34D399' : '#38BDF8',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Video Skills Checklist */}
            <div style={{ flex: 1.1 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#F8FAFC', marginBottom: 18 }}>
                ⚡ Active Video Skills
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {skills.map((skill, idx) => {
                  const checked = frame >= 360 + idx * 35;
                  return (
                    <div
                      key={skill}
                      style={{
                        padding: '14px 20px',
                        borderRadius: 14,
                        background: checked
                          ? 'rgba(56, 189, 248, 0.14)'
                          : 'rgba(15, 23, 42, 0.85)',
                        border: `1.5px solid ${checked ? '#38BDF8' : 'rgba(148,163,184,0.2)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        fontSize: 21,
                        fontWeight: 700,
                        color: checked ? '#FFFFFF' : '#94A3B8',
                      }}
                    >
                      <span style={{ color: checked ? '#34D399' : '#475569', fontSize: 24 }}>
                        {checked ? '☑' : '☐'}
                      </span>
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 28,
                  padding: '20px 36px',
                  borderRadius: 18,
                  background: 'linear-gradient(90deg, #0EA5E9, #8B5CF6)',
                  color: '#FFFFFF',
                  fontSize: 26,
                  fontWeight: 900,
                  textAlign: 'center',
                  boxShadow: '0 12px 32px rgba(14, 165, 233, 0.45)',
                }}
              >
                ✨ Create Video Now
              </div>
            </div>
          </div>

          <TapCursor x={150} y={135} tapFrame={210} color="#34D399" />
          <TapCursor x={930} y={445} tapFrame={610} color="#38BDF8" />
        </GlassCard>
      </AbsoluteFill>

      <KineticSubtitle cues={SCENE5_CUES} />
    </SceneFadeWrapper>
  );
};
