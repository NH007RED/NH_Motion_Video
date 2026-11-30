import React, { CSSProperties } from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Exact frame durations probed via ffprobe at 30fps + 8 frames breathing pause
export const SCENE_DURATIONS = {
  scene1: 571, // public/scene_2.mp3 = 18.755875s -> 563 + 8
  scene2: 526, // public/scene_3.mp3 = 17.240813s -> 518 + 8
  scene3: 478, // public/scene_4.mp3 = 15.647313s -> 470 + 8
  scene4: 396, // public/scene_5.mp3 = 12.930563s -> 388 + 8
  scene5: 739, // public/scene_6.mp3 = 24.346063s -> 731 + 8
  scene6: 379, // public/scene_7.mp3 = 12.355875s -> 371 + 8
  scene7: 813, // public/scene_8.mp3 = 26.827750s -> 805 + 8
  scene8: 903, // public/scene_9.mp3 = 29.805688s -> 895 + 8
} as const;

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.scene1 +
  SCENE_DURATIONS.scene2 +
  SCENE_DURATIONS.scene3 +
  SCENE_DURATIONS.scene4 +
  SCENE_DURATIONS.scene5 +
  SCENE_DURATIONS.scene6 +
  SCENE_DURATIONS.scene7 +
  SCENE_DURATIONS.scene8; // 4805 frames

const COLORS = {
  bgDeep: '#040710',
  bgMid: '#0A1120',
  surface: 'rgba(13, 21, 38, 0.84)',
  surfaceLight: 'rgba(22, 33, 58, 0.78)',
  border: 'rgba(255, 255, 255, 0.12)',
  borderBright: 'rgba(34, 211, 238, 0.45)',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  blue: '#4285F4',
  cyan: '#22D3EE',
  purple: '#A855F7',
  green: '#34A853',
  emerald: '#10B981',
  yellow: '#FBBC05',
  red: '#EA4335',
  gold: '#FACC15',
} as const;

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

// Inline 4-color NH Antigravity Arch SVG data URI (zero external URLs)
const NH_ARCH_SVG_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g1" x1="0%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stop-color="#34A853"/>
          <stop offset="100%" stop-color="#4285F4"/>
        </linearGradient>
        <linearGradient id="g2" x1="50%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EA4335"/>
          <stop offset="100%" stop-color="#FBBC05"/>
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="26" fill="#0B1221" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      <path d="M28 92 L58 24 L68 46 L46 92 Z" fill="url(#g1)"/>
      <path d="M60 24 L92 92 L74 92 L55 50 Z" fill="url(#g2)"/>
      <path d="M44 68 L76 68 L70 80 L38 80 Z" fill="#22D3EE"/>
    </svg>`
  );

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

const useSceneFade = (fadeFrames = 10): number => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fadeFrames, durationInFrames],
    [1, 0],
    CLAMP
  );
  return Math.min(fadeIn, fadeOut);
};

// Studio dark background with perspective grid, ambient orbs, light sweep & particles
const StudioBackdrop: React.FC<{ accent?: string }> = ({
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const sweepX = interpolate(frame % 240, [0, 240], [-500, 2300]);
  const orbFloatY = Math.sin(frame * 0.03) * 24;
  const orbFloatX = Math.cos(frame * 0.022) * 32;

  const particles = Array.from({ length: 18 }, (_, i) => {
    const baseX = (i * 137) % 1920;
    const baseY = (i * 97) % 1080;
    const y = (baseY - frame * (0.45 + (i % 4) * 0.18) + 1080) % 1080;
    const x = baseX + Math.sin(frame * 0.02 + i) * 18;
    const size = 2 + (i % 4);
    const alpha = 0.16 + (i % 5) * 0.06;
    return { x, y, size, alpha, i };
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, #111C38 0%, ${COLORS.bgMid} 48%, ${COLORS.bgDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle perspective grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse at 50% 45%, black 35%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 45%, black 35%, transparent 80%)',
        }}
      />

      {/* Glowing ambient orbs */}
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          left: -140 + orbFloatX,
          top: -160 + orbFloatY,
          background: `radial-gradient(circle, ${accent}22 0%, transparent 68%)`,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          right: -120 - orbFloatX,
          bottom: -180 - orbFloatY,
          background: `radial-gradient(circle, ${COLORS.purple}24 0%, transparent 68%)`,
          filter: 'blur(44px)',
        }}
      />

      {/* Diagonal studio light sweep */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: sweepX,
          width: 280,
          height: 1500,
          transform: 'rotate(22deg)',
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.045), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.i}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.i % 2 === 0 ? accent : '#FFFFFF',
            opacity: p.alpha,
            boxShadow: `0 0 ${p.size * 3}px ${accent}`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Top-left Scene Badge + Top-right Brand Pill + Bottom-right Powered by NH Developer
const StudioChrome: React.FC<{
  sceneNum: number;
  sceneLabel: string;
  accent?: string;
}> = ({ sceneNum, sceneLabel, accent = COLORS.cyan }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], CLAMP);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Top bar */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 20px',
            borderRadius: 999,
            backgroundColor: 'rgba(10, 17, 32, 0.78)',
            border: `1px solid ${COLORS.border}`,
            backdropFilter: 'blur(12px)',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: accent,
              boxShadow: `0 0 12px ${accent}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: accent,
              letterSpacing: 1.2,
            }}
          >
            SCENE 0{sceneNum}
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.textPrimary,
            }}
          >
            {sceneLabel}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(10, 17, 32, 0.78)',
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <Img
            src={NH_ARCH_SVG_DATA_URI}
            style={{ width: 28, height: 28, borderRadius: 6 }}
          />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.textPrimary,
              letterSpacing: 0.4,
            }}
          >
            NH Antigravity Linux OS
          </span>
        </div>
      </div>

      {/* Subtle footer credit */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          right: 56,
          fontFamily: FONT_SANS,
          fontSize: 16,
          fontWeight: 600,
          color: 'rgba(248, 250, 252, 0.55)',
          letterSpacing: 0.6,
        }}
      >
        Powered by <span style={{ color: COLORS.cyan }}>NH Developer</span>
      </div>

      {/* Bottom scene progress line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: 'rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${COLORS.blue}, ${accent})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Kinetic Captions & Subtitles Pro
const KineticSubtitles: React.FC<{ cues: SubtitleCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find((c) => frame >= c.start && frame <= c.end);
  if (!active) {
    return null;
  }

  const localFrame = frame - active.start;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.6 },
  });
  const opacity = interpolate(
    frame,
    [active.start, active.start + 4, active.end - 4, active.end],
    [0, 1, 1, 0],
    CLAMP
  );

  const renderText = () => {
    if (!active.highlight) {
      return <span>{active.text}</span>;
    }
    const parts = active.text.split(active.highlight);
    if (parts.length < 2) {
      return <span>{active.text}</span>;
    }
    return (
      <>
        <span>{parts[0]}</span>
        <span style={{ color: COLORS.gold }}>{active.highlight}</span>
        <span>{parts.slice(1).join(active.highlight)}</span>
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${interpolate(pop, [0, 1], [14, 0])}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          padding: '14px 32px',
          borderRadius: 18,
          backgroundColor: 'rgba(5, 8, 17, 0.88)',
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
          fontFamily: FONT_SANS,
          fontSize: 34,
          fontWeight: 800,
          color: '#FFFFFF',
          textAlign: 'center',
          letterSpacing: 0.3,
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};

// Reusable 3D Glass Card
const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      backgroundColor: COLORS.surface,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 24,
      boxShadow:
        '0 30px 80px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(16px)',
      ...style,
    }}
  >
    {children}
  </div>
);

// Animated Tap Ripple Indicator
const TapRipple: React.FC<{
  x: number;
  y: number;
  startFrame: number;
  color?: string;
}> = ({ x, y, startFrame, color = COLORS.cyan }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > startFrame + 32) {
    return null;
  }
  const p = interpolate(frame, [startFrame, startFrame + 30], [0, 1], CLAMP);
  const scale = interpolate(p, [0, 1], [0.3, 2.2]);
  const opacity = interpolate(p, [0, 0.2, 1], [0, 0.95, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 34,
        top: y - 34,
        width: 68,
        height: 68,
        borderRadius: '50%',
        border: `4px solid ${color}`,
        backgroundColor: `${color}33`,
        transform: `scale(${scale})`,
        opacity,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
};

// ============================================================================
// SCENE 1 (scene_2.mp3, 571 frames) — Hook & App Launch
// ============================================================================
const Scene1HookAppLaunch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const phoneEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const titleEnter = spring({
    frame: frame - 14,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  // Phase 1 (0..180): Home screen -> tap icon at frame 115
  // Phase 2 (155..340): Boot Splash with orbital rings
  // Phase 3 (340..571): Linux Desktop opens
  const bootProgress = interpolate(frame, [155, 330], [0, 100], CLAMP);
  const isBooting = frame >= 145 && frame < 345;
  const isDesktopOpen = frame >= 345;

  const orbitRot = frame * 2.2;
  const phoneRotateY = interpolate(frame, [0, 571], [-12, -4], CLAMP);

  const cues: SubtitleCue[] = [
    { start: 8, end: 95, text: 'Namaste dosto! Sirf apne Android phone se...', highlight: 'Android phone' },
    { start: 96, end: 215, text: 'bina kisi laptop ya heavy PC ke...', highlight: 'bina kisi laptop' },
    { start: 216, end: 365, text: 'NH Antigravity Linux OS mein studio-level', highlight: 'NH Antigravity Linux OS' },
    { start: 366, end: 475, text: 'Full HD Motion Graphics video kaise banayein...', highlight: 'Full HD Motion Graphics' },
    { start: 476, end: 562, text: 'App open karne se lekar final MP4 play tak!', highlight: 'final MP4' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_2.mp3')} volume={1.0} />
      <Sequence from={115} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={345} durationInFrames={20}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.22} />
      </Sequence>

      <StudioBackdrop accent={COLORS.cyan} />

      {/* Left: Kinetic Hero Title & Orbital Badge */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 230,
          width: 780,
          opacity: titleEnter,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [36, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(34, 211, 238, 0.14)',
            border: '1px solid rgba(34, 211, 238, 0.45)',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.cyan,
            marginBottom: 24,
          }}
        >
          NO LAPTOP • NO HEAVY PC • ANDROID ONLY
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: FONT_SANS,
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: -1.5,
            color: COLORS.textPrimary,
          }}
        >
          NH ANTIGRAVITY
          <br />
          <span
            style={{
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan}, ${COLORS.emerald})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            LINUX OS
          </span>
        </h1>

        <p
          style={{
            marginTop: 24,
            fontFamily: FONT_SANS,
            fontSize: 28,
            lineHeight: 1.45,
            color: COLORS.textSecondary,
          }}
        >
          Studio-level <strong style={{ color: '#fff' }}>1080p Motion Graphics</strong> &{' '}
          <strong style={{ color: COLORS.gold }}>Remotion Cloud Render</strong> directly from your smartphone.
        </p>

        {/* Orbital 4-color Arch Emblem */}
        <div
          style={{
            marginTop: 42,
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div style={{ position: 'relative', width: 96, height: 96 }}>
            <div
              style={{
                position: 'absolute',
                inset: -8,
                borderRadius: '50%',
                border: `2px dashed ${COLORS.cyan}88`,
                transform: `rotate(${orbitRot}deg)`,
              }}
            />
            <Img
              src={NH_ARCH_SVG_DATA_URI}
              style={{ width: 96, height: 96, borderRadius: 22 }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                color: '#fff',
              }}
            >
              App Launch → Desktop → MP4
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                color: COLORS.emerald,
                marginTop: 4,
              }}
            >
              ● 1080p @ 30fps • ElevenLabs + FFmpeg Ready
            </div>
          </div>
        </div>
      </div>

      {/* Right: 3D Android Phone Mockup */}
      <div
        style={{
          position: 'absolute',
          right: 130,
          top: 140,
          width: 740,
          height: 760,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `perspective(1400px) rotateY(${phoneRotateY}deg) scale(${interpolate(
            phoneEnter,
            [0, 1],
            [0.85, 1]
          )})`,
          opacity: phoneEnter,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: isDesktopOpen ? 700 : 370,
            height: isDesktopOpen ? 460 : 730,
            borderRadius: 36,
            backgroundColor: '#070B16',
            border: '4px solid rgba(255,255,255,0.2)',
            boxShadow: `0 40px 100px rgba(0,0,0,0.8), 0 0 50px ${COLORS.cyan}22`,
            overflow: 'hidden',
            transition: 'none',
          }}
        >
          {!isBooting && !isDesktopOpen && (
            /* Android Home Screen */
            <div
              style={{
                width: '100%',
                height: '100%',
                background:
                  'linear-gradient(160deg, #0F172A 0%, #1E1B4B 55%, #090D1A 100%)',
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  color: '#CBD5E1',
                }}
              >
                <span>06:42</span>
                <span>5G • 98%</span>
              </div>

              {/* App Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 24,
                  marginTop: 60,
                }}
              >
                {['Gallery', 'Files', 'Browser', 'Notes', 'NH Antigravity', 'Music'].map(
                  (app) => {
                    const isNH = app === 'NH Antigravity';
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
                        {isNH ? (
                          <div
                            style={{
                              width: 78,
                              height: 78,
                              borderRadius: 20,
                              boxShadow: `0 0 28px ${COLORS.cyan}88`,
                              border: `2px solid ${COLORS.cyan}`,
                              overflow: 'hidden',
                            }}
                          >
                            <Img
                              src={NH_ARCH_SVG_DATA_URI}
                              style={{ width: '100%', height: '100%' }}
                            />
                          </div>
                        ) : (
                          <div
                            style={{
                              width: 74,
                              height: 74,
                              borderRadius: 20,
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.12)',
                            }}
                          />
                        )}
                        <span
                          style={{
                            fontFamily: FONT_SANS,
                            fontSize: 13,
                            fontWeight: isNH ? 800 : 500,
                            color: isNH ? COLORS.cyan : '#94A3B8',
                            textAlign: 'center',
                          }}
                        >
                          {app}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>

              <div
                style={{
                  height: 6,
                  width: 120,
                  borderRadius: 99,
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  alignSelf: 'center',
                }}
              />
              <TapRipple x={185} y={400} startFrame={115} color={COLORS.cyan} />
            </div>
          )}

          {isBooting && (
            /* Boot Splash */
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#040710',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
              }}
            >
              <div style={{ position: 'relative', width: 130, height: 130 }}>
                <div
                  style={{
                    position: 'absolute',
                    inset: -14,
                    borderRadius: '50%',
                    border: `3px solid transparent`,
                    borderTopColor: COLORS.cyan,
                    borderRightColor: COLORS.blue,
                    transform: `rotate(${orbitRot * 2}deg)`,
                  }}
                />
                <Img
                  src={NH_ARCH_SVG_DATA_URI}
                  style={{ width: 130, height: 130, borderRadius: 28 }}
                />
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#fff',
                  letterSpacing: 1.5,
                }}
              >
                BOOTING LINUX OS...
              </div>
              <div
                style={{
                  width: 240,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${bootProgress}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan}, ${COLORS.green})`,
                  }}
                />
              </div>
            </div>
          )}

          {isDesktopOpen && (
            /* Mini Desktop Open Preview */
            <div
              style={{
                width: '100%',
                height: '100%',
                background:
                  'linear-gradient(145deg, #091224 0%, #0F172A 60%, #050811 100%)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  height: 38,
                  backgroundColor: 'rgba(2, 6, 23, 0.9)',
                  borderBottom: `1px solid ${COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 18px',
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  color: COLORS.cyan,
                }}
              >
                <span>NH Linux Desktop • Ready</span>
                <span style={{ color: COLORS.emerald }}>RAM 3.8/8 GB • >_ Term • ⌨ KB</span>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: 24,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    borderRadius: 16,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: `1px solid ${COLORS.borderBright}`,
                    padding: 18,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.cyan }}>
                    AI Chat Studio
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: '#fff', marginTop: 10, fontWeight: 700 }}>
                    Ready for Script or Code
                  </div>
                </div>
                <div
                  style={{
                    borderRadius: 16,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: `1px solid ${COLORS.border}`,
                    padding: 18,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.emerald }}>
                    &gt;_ Terminal
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.textSecondary, marginTop: 10 }}>
                    $ ffmpeg -version
                    <br />
                    ffmpeg 8.1.3 OK
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <StudioChrome sceneNum={1} sceneLabel="Hook & App Launch" accent={COLORS.cyan} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (scene_3.mp3, 526 frames) — Linux Desktop Workspace Tour
// ============================================================================
const Scene2DesktopTour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const deskSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const badge1 = spring({ frame: frame - 120, fps, config: { damping: 12, stiffness: 180 } });
  const badge2 = spring({ frame: frame - 220, fps, config: { damping: 12, stiffness: 180 } });
  const badge3 = spring({ frame: frame - 320, fps, config: { damping: 12, stiffness: 180 } });

  const cues: SubtitleCue[] = [
    { start: 8, end: 115, text: 'Apne phone par NH Antigravity app open kijiye.', highlight: 'NH Antigravity' },
    { start: 116, end: 235, text: 'Pura Linux laptop jaisa desktop layout milta hai...', highlight: 'Linux laptop' },
    { start: 236, end: 365, text: 'Floating windows, live RAM-ROM monitor,', highlight: 'Floating windows' },
    { start: 366, end: 515, text: 'Built-in Linux terminal aur 1-tap FFmpeg ready!', highlight: '1-tap FFmpeg' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_3.mp3')} volume={1.0} />
      <Sequence from={120} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={220} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={320} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.25} />
      </Sequence>

      <StudioBackdrop accent={COLORS.blue} />

      {/* Main 3D Desktop Window */}
      <GlassCard
        style={{
          position: 'absolute',
          left: 140,
          right: 140,
          top: 120,
          height: 690,
          overflow: 'hidden',
          transform: `perspective(1500px) rotateX(${interpolate(
            deskSpring,
            [0, 1],
            [8, 1.5]
          )}deg) scale(${interpolate(deskSpring, [0, 1], [0.92, 1])})`,
          opacity: deskSpring,
        }}
      >
        {/* Slim Linux Top Bar */}
        <div
          style={{
            height: 54,
            backgroundColor: 'rgba(4, 7, 16, 0.92)',
            borderBottom: `1px solid ${COLORS.border}`,
            padding: '0 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Img src={NH_ARCH_SVG_DATA_URI} style={{ width: 28, height: 28, borderRadius: 6 }} />
            <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 700, color: '#fff' }}>
              NH Desktop Workspace
            </span>
          </div>

          {/* Live RAM/ROM + Term + KB */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.45)',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.emerald,
              }}
            >
              RAM 4.2/8 GB • ROM 64%
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: 'rgba(34, 211, 238, 0.16)',
                border: '1px solid rgba(34, 211, 238, 0.45)',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.cyan,
              }}
            >
              &gt;_ Term
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: 'rgba(168, 85, 247, 0.18)',
                border: '1px solid rgba(168, 85, 247, 0.45)',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: '#E9D5FF',
              }}
            >
              ⌨ KB
            </div>
          </div>
        </div>

        {/* Floating Windows Grid */}
        <div
          style={{
            position: 'relative',
            height: 'calc(100% - 54px)',
            padding: 36,
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 28,
          }}
        >
          {/* Left Floating Window: Terminal */}
          <div
            style={{
              backgroundColor: 'rgba(5, 9, 20, 0.92)',
              borderRadius: 20,
              border: `1px solid ${COLORS.borderBright}`,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.red }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.yellow }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.green }} />
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: COLORS.textSecondary, marginLeft: 8 }}>
                bash — /storage/NH_Motion_Video
              </span>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, lineHeight: 1.7, color: '#E2E8F0' }}>
              <span style={{ color: COLORS.emerald }}>u0_a318@nh-linux</span>:~$ ffmpeg -version
              <br />
              <span style={{ color: COLORS.cyan }}>ffmpeg version 8.1.3-nh-static</span>
              <br />
              <span style={{ color: COLORS.textSecondary }}>libavcodec 61.19.100 • libx264 • aac</span>
              <br />
              <span style={{ color: COLORS.emerald }}>u0_a318@nh-linux</span>:~$ ls skills/
              <br />
              <span style={{ color: COLORS.gold }}>✓ 10 Pro Video Skills Loaded</span>
            </div>
          </div>

          {/* Right Floating Window: Workspace Explorer */}
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              borderRadius: 20,
              border: `1px solid ${COLORS.border}`,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: '#fff' }}>
              Active Video Studio Modules
            </div>
            {[
              { name: 'Remotion 4.0.220 Engine', tag: 'READY', color: COLORS.cyan },
              { name: 'FFmpeg 8.1.3 + FFprobe', tag: 'LOCAL', color: COLORS.emerald },
              { name: 'GitHub Actions Cloud Render', tag: 'FREE', color: COLORS.purple },
              { name: 'ElevenLabs MP3 Sync', tag: 'ACTIVE', color: COLORS.gold },
            ].map((item) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 18px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 600, color: '#fff' }}>
                  {item.name}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: item.color,
                    padding: '4px 12px',
                    borderRadius: 99,
                    backgroundColor: `${item.color}20`,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* 3 Glassmorphism Callout Badges Popping In */}
      <div
        style={{
          position: 'absolute',
          left: 180,
          right: 180,
          bottom: 165,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {[
          { label: 'Linux Floating Windows', sub: 'Multi-window Desktop', anim: badge1, color: COLORS.blue },
          { label: 'FFmpeg 8.1.3', sub: 'Built-in Local Probe & Cut', anim: badge2, color: COLORS.emerald },
          { label: '10 Video Skills', sub: 'Pro Editing Rules Active', anim: badge3, color: COLORS.gold },
        ].map((b) => (
          <div
            key={b.label}
            style={{
              flex: 1,
              padding: '18px 24px',
              borderRadius: 20,
              backgroundColor: 'rgba(9, 15, 30, 0.92)',
              border: `1.5px solid ${b.color}88`,
              boxShadow: `0 16px 40px rgba(0,0,0,0.6), 0 0 24px ${b.color}22`,
              opacity: b.anim,
              transform: `translateY(${interpolate(b.anim, [0, 1], [24, 0])}px) scale(${interpolate(
                b.anim,
                [0, 1],
                [0.88, 1]
              )})`,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: b.color }}>
              {b.label}
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: COLORS.textSecondary, marginTop: 4 }}>
              {b.sub}
            </div>
          </div>
        ))}
      </div>

      <StudioChrome sceneNum={2} sceneLabel="Linux Desktop Workspace" accent={COLORS.blue} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (scene_4.mp3, 478 frames) — Paste Script -> VIDEO / CODE Popup
// ============================================================================
const Scene3ScriptPopup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const chatEnter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const modalPop = spring({ frame: frame - 190, fps, config: { damping: 13, stiffness: 170 } });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  const cues: SubtitleCue[] = [
    { start: 8, end: 115, text: 'Ab video banana bilkul aasan hai!', highlight: 'bilkul aasan' },
    { start: 116, end: 235, text: 'ChatGPT ya Gemini ki koi bhi script paste kijiye...', highlight: 'ChatGPT ya Gemini' },
    { start: 236, end: 355, text: 'Send dabate hi smart popup aayega: CODE ya VIDEO', highlight: 'CODE ya VIDEO' },
    { start: 356, end: 468, text: 'Yahan bas 🎬 VIDEO par tap kijiye!', highlight: '🎬 VIDEO' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_4.mp3')} volume={1.0} />
      <Sequence from={165} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.26} />
      </Sequence>
      <Sequence from={375} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.3} />
      </Sequence>

      <StudioBackdrop accent={COLORS.cyan} />

      {/* AI Chat Window */}
      <GlassCard
        style={{
          position: 'absolute',
          left: 180,
          right: 180,
          top: 135,
          height: 680,
          padding: 36,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: chatEnter,
          transform: `perspective(1400px) rotateY(${interpolate(chatEnter, [0, 1], [-6, 0])}deg)`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: '#fff' }}>
            💬 Antigravity AI Chat
          </div>
          <div
            style={{
              padding: '6px 16px',
              borderRadius: 99,
              backgroundColor: 'rgba(16, 163, 127, 0.2)',
              border: '1px solid rgba(16, 163, 127, 0.5)',
              fontFamily: FONT_MONO,
              fontSize: 15,
              color: '#34D399',
            }}
          >
            Pasted from ChatGPT / Gemini
          </div>
        </div>

        {/* Script Bubble */}
        <div
          style={{
            padding: 28,
            borderRadius: 20,
            backgroundColor: 'rgba(30, 41, 59, 0.75)',
            border: '1px solid rgba(255,255,255,0.12)',
            fontFamily: FONT_SANS,
            fontSize: 22,
            lineHeight: 1.55,
            color: '#E2E8F0',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: COLORS.cyan, marginBottom: 10 }}>
            USER PROMPT SCRIPT:
          </div>
          “Scene 1: Hook & App Launch — Namaste dosto! Aaj main aapko dikhaunga ki sirf apne Android phone se studio-level Full HD motion graphics video kaise bana sakte ho...”
        </div>

        {/* Input Bar + Send Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '14px 20px',
            borderRadius: 18,
            backgroundColor: 'rgba(5, 8, 17, 0.85)',
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ flex: 1, fontFamily: FONT_SANS, fontSize: 20, color: COLORS.textSecondary }}>
            8 Scenes Script Ready (1920x1080, 30fps)...
          </div>
          <div
            style={{
              padding: '14px 32px',
              borderRadius: 14,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan})`,
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 800,
              color: '#040710',
            }}
          >
            Send ➤
          </div>
        </div>
        <TapRipple x={1410} y={595} startFrame={165} color={COLORS.cyan} />
      </GlassCard>

      {/* Smart Modal Popup: Is prompt se kya banana hai? */}
      {frame >= 188 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(4, 7, 16, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: modalPop,
          }}
        >
          <GlassCard
            style={{
              width: 820,
              padding: 44,
              border: `2px solid ${COLORS.borderBright}`,
              transform: `scale(${interpolate(modalPop, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 900,
                color: '#fff',
                textAlign: 'center',
                marginBottom: 32,
              }}
            >
              Is prompt se kya banana hai?
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
              {/* VIDEO button with glowing highlight ring */}
              <div
                style={{
                  position: 'relative',
                  padding: '36px 24px',
                  borderRadius: 22,
                  background: 'linear-gradient(145deg, rgba(34,211,238,0.22), rgba(234,67,53,0.16))',
                  border: `3px solid ${COLORS.cyan}`,
                  boxShadow: `0 0 ${24 + pulse * 26}px ${COLORS.cyan}88`,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 54 }}>🎬</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#fff', marginTop: 10 }}>
                  VIDEO
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: COLORS.cyan, marginTop: 6 }}>
                  Motion Graphics MP4
                </div>
                <TapRipple x={180} y={110} startFrame={375} color={COLORS.red} />
              </div>

              {/* CODE button */}
              <div
                style={{
                  padding: '36px 24px',
                  borderRadius: 22,
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: `1.5px solid ${COLORS.border}`,
                  textAlign: 'center',
                  opacity: 0.72,
                }}
              >
                <div style={{ fontSize: 54 }}>💻</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: '#CBD5E1', marginTop: 10 }}>
                  CODE
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: COLORS.textSecondary, marginTop: 6 }}>
                  App / Script Project
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      <StudioChrome sceneNum={3} sceneLabel="Smart VIDEO / CODE Popup" accent={COLORS.cyan} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (scene_5.mp3, 396 frames) — 1-Tap Video Workspace Creation
// ============================================================================
const Scene4WorkspaceCreation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const cardEnter = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const isReady = frame >= 245;
  const checkPop = spring({ frame: frame - 245, fps, config: { damping: 10, stiffness: 200 } });
  const progress = interpolate(frame, [160, 242], [0, 100], CLAMP);

  const cues: SubtitleCue[] = [
    { start: 8, end: 130, text: 'Agar video workspace abhi set nahi hai...', highlight: 'video workspace' },
    { start: 131, end: 250, text: 'Bas 1-Tap Create Workspace par click kijiye!', highlight: '1-Tap Create Workspace' },
    { start: 251, end: 386, text: 'Complete Remotion video project automatically ready!', highlight: 'automatically ready' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_5.mp3')} volume={1.0} />
      <Sequence from={145} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.26} />
      </Sequence>
      <Sequence from={245} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.32} />
      </Sequence>

      <StudioBackdrop accent={COLORS.emerald} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: cardEnter,
          transform: `scale(${interpolate(cardEnter, [0, 1], [0.9, 1])})`,
        }}
      >
        <GlassCard
          style={{
            width: 960,
            padding: 48,
            border: `2px solid ${isReady ? COLORS.emerald : COLORS.borderBright}`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#fff' }}>
              {isReady ? '✓ Video Workspace Ready!' : 'Pehle Video Workspace Banayein'}
            </div>
            <div
              style={{
                padding: '8px 18px',
                borderRadius: 99,
                backgroundColor: isReady ? 'rgba(16,185,129,0.2)' : 'rgba(34,211,238,0.16)',
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: isReady ? COLORS.emerald : COLORS.cyan,
              }}
            >
              NH_Motion_Video
            </div>
          </div>

          <p style={{ fontFamily: FONT_SANS, fontSize: 22, color: COLORS.textSecondary, marginTop: 14 }}>
            Remotion 4.0.220 + TypeScript + Public Media Pipeline
          </p>

          {/* Steps */}
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Create /NH_Motion_Video/ workspace', threshold: 25 },
              { label: 'Initialize package.json & Remotion 4.0.220', threshold: 60 },
              { label: 'Configure src/Root.tsx (1920x1080 @ 30fps)', threshold: 95 },
            ].map((step) => {
              const done = progress >= step.threshold;
              return (
                <div
                  key={step.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 22px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${done ? COLORS.emerald : COLORS.border}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 900,
                      color: done ? COLORS.emerald : COLORS.textSecondary,
                    }}
                  >
                    {done ? '✓' : '○'}
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 600, color: '#fff' }}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CTA Button or Ready Checkmark */}
          <div style={{ marginTop: 34, display: 'flex', justifyContent: 'center', position: 'relative' }}>
            {!isReady ? (
              <div
                style={{
                  padding: '20px 44px',
                  borderRadius: 18,
                  background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan})`,
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#040710',
                  boxShadow: `0 12px 32px ${COLORS.cyan}44`,
                }}
              >
                ⚡ 1-Tap Create Workspace
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '18px 40px',
                  borderRadius: 18,
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  border: `2px solid ${COLORS.emerald}`,
                  transform: `scale(${interpolate(checkPop, [0, 1], [0.7, 1])})`,
                }}
              >
                <span style={{ fontSize: 30, color: COLORS.emerald }}>✓</span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: COLORS.emerald }}>
                  Video Workspace Ready!
                </span>
              </div>
            )}
            <TapRipple x={430} y={32} startFrame={145} color={COLORS.cyan} />
          </div>
        </GlassCard>
      </div>

      <StudioChrome sceneNum={4} sceneLabel="1-Tap Video Workspace" accent={COLORS.emerald} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (scene_6.mp3, 739 frames) — Attach ElevenLabs .mp3 & Video Skills
// ============================================================================
const Scene5AudioAndSkills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const dialogEnter = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const mp3Attached = frame >= 260;
  const badgePop = spring({ frame: frame - 260, fps, config: { damping: 11, stiffness: 200 } });

  const cues: SubtitleCue[] = [
    { start: 10, end: 135, text: 'Agle step mein Video Skills aur Audio Setup khulega.', highlight: 'Video Skills aur Audio' },
    { start: 136, end: 270, text: 'ElevenLabs se bana MP3 (Max 2 MB) Select MP3 se chuniye.', highlight: 'Select MP3' },
    { start: 271, end: 445, text: 'App automatically public/voiceover.mp3 save kar dega!', highlight: 'voiceover.mp3' },
    { start: 446, end: 600, text: 'Apni pasand ki Video Editing Skills check kijiye...', highlight: 'Video Editing Skills' },
    { start: 601, end: 728, text: 'Aur ✨ Create Video Now par tap kar dijiye!', highlight: 'Create Video Now' },
  ];

  const skills = [
    'FFmpeg Pro Local Editor',
    'Kinetic Captions & Subtitles Pro',
    'Remotion Motion Graphics Architect',
    'Scene-by-Scene Motion Designer',
    'Social Media & Reels Auto-Editor',
    'Ultimate Color, Speed & Audio',
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_6.mp3')} volume={1.0} />
      <Sequence from={215} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.26} />
      </Sequence>
      <Sequence from={260} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.3} />
      </Sequence>
      <Sequence from={650} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.32} />
      </Sequence>

      <StudioBackdrop accent={COLORS.purple} />

      <GlassCard
        style={{
          position: 'absolute',
          left: 150,
          right: 150,
          top: 125,
          height: 690,
          padding: 40,
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.05fr',
          gap: 36,
          opacity: dialogEnter,
          transform: `perspective(1400px) rotateY(${interpolate(dialogEnter, [0, 1], [6, 0])}deg)`,
        }}
      >
        {/* Left Column: Audio Setup */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 28,
            borderRadius: 20,
            backgroundColor: 'rgba(7, 11, 22, 0.85)',
            border: `1px solid ${COLORS.border}`,
            position: 'relative',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: '#fff' }}>
              🎵 Voiceover Audio Setup
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: COLORS.textSecondary, marginTop: 8 }}>
              Attach ElevenLabs .mp3 (Max 2 MB)
            </div>

            <div
              style={{
                marginTop: 28,
                padding: '18px 26px',
                borderRadius: 16,
                backgroundColor: 'rgba(168, 85, 247, 0.2)',
                border: `1.5px solid ${COLORS.purple}`,
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 800,
                color: '#F3E8FF',
                textAlign: 'center',
              }}
            >
              📂 Select .mp3
            </div>
            <TapRipple x={310} y={145} startFrame={215} color={COLORS.purple} />

            {mp3Attached && (
              <div
                style={{
                  marginTop: 24,
                  padding: '16px 20px',
                  borderRadius: 16,
                  backgroundColor: 'rgba(16, 185, 129, 0.16)',
                  border: `1.5px solid ${COLORS.emerald}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transform: `scale(${interpolate(badgePop, [0, 1], [0.82, 1])})`,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: COLORS.emerald }}>
                  ✓ voiceover.mp3
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#A7F3D0' }}>
                  1.42 MB • public/
                </span>
              </div>
            )}
          </div>

          {/* Live Audio Waveform Pulse */}
          <div
            style={{
              height: 110,
              borderRadius: 16,
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '0 20px',
            }}
          >
            {Array.from({ length: 28 }, (_, i) => {
              const h = mp3Attached
                ? 18 + Math.abs(Math.sin(frame * 0.22 + i * 0.55)) * 62
                : 10;
              return (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: h,
                    borderRadius: 99,
                    background: mp3Attached
                      ? `linear-gradient(180deg, ${COLORS.cyan}, ${COLORS.emerald})`
                      : 'rgba(255,255,255,0.15)',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right Column: Video Skills + Create Video Now */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 18 }}>
              🎛️ Active Video Skills
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {skills.map((skill, idx) => {
                const checked = frame >= 360 + idx * 35;
                return (
                  <div
                    key={skill}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '13px 18px',
                      borderRadius: 14,
                      backgroundColor: checked ? 'rgba(34,211,238,0.12)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${checked ? COLORS.cyan : COLORS.border}`,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        backgroundColor: checked ? COLORS.cyan : 'transparent',
                        border: `2px solid ${checked ? COLORS.cyan : COLORS.textSecondary}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        color: '#040710',
                      }}
                    >
                      {checked ? '✓' : ''}
                    </div>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 600, color: '#fff' }}>
                      {skill}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              padding: '20px 32px',
              borderRadius: 18,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan}, ${COLORS.emerald})`,
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 900,
              color: '#040710',
              textAlign: 'center',
              boxShadow: `0 14px 36px ${COLORS.cyan}44`,
            }}
          >
            ✨ Create Video Now
          </div>
          <TapRipple x={360} y={565} startFrame={650} color={COLORS.gold} />
        </div>
      </GlassCard>

      <StudioChrome sceneNum={5} sceneLabel="Voiceover & Video Skills" accent={COLORS.purple} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (scene_7.mp3, 379 frames) — AI Writes Motion Graphics Code
// ============================================================================
const Scene6AICodeGen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const splitEnter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const scanY = interpolate(frame % 120, [0, 120], [0, 560]);

  const codeLines = [
    `import { Series, Audio, spring, interpolate, staticFile } from 'remotion';`,
    `export const MainVideo: React.FC = () => {`,
    `  const frame = useCurrentFrame();`,
    `  const { fps } = useVideoConfig();`,
    `  const pop = spring({ frame, fps, config: { damping: 12 } });`,
    `  return (`,
    `    <Series>`,
    `      <Series.Sequence durationInFrames={571}>`,
    `        <Audio src={staticFile('voiceover.mp3')} volume={1.0} />`,
    `        <KineticSubtitles cues={SCENE_CUES} />`,
    `      </Series.Sequence>`,
    `    </Series>`,
    `  );`,
    `};`,
  ];

  const visibleLines = Math.floor(interpolate(frame, [20, 320], [1, codeLines.length], CLAMP));

  const cues: SubtitleCue[] = [
    { start: 8, end: 130, text: 'Bas! Antigravity AI aapki script ko samajh kar...', highlight: 'Antigravity AI' },
    { start: 131, end: 255, text: 'Smooth spring animations, glowing effects, subtitles,', highlight: 'spring animations' },
    { start: 256, end: 370, text: 'Aur voiceover sync ka pura React code likh dega!', highlight: 'React code' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_7.mp3')} volume={1.0} />
      <Sequence from={30} durationInFrames={20}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.2} />
      </Sequence>

      <StudioBackdrop accent={COLORS.cyan} />

      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 125,
          height: 690,
          display: 'grid',
          gridTemplateColumns: '0.72fr 1.28fr',
          gap: 28,
          opacity: splitEnter,
        }}
      >
        {/* Left: AI Chat Progress */}
        <GlassCard style={{ padding: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#fff' }}>
            🤖 AI Motion Architect
          </div>
          {[
            { file: 'Probing public/*.mp3', status: 'DONE', color: COLORS.emerald },
            { file: 'Updating src/Root.tsx', status: 'DONE', color: COLORS.emerald },
            { file: 'Writing src/MainVideo.tsx', status: 'ACTIVE', color: COLORS.cyan },
            { file: 'Syncing Kinetic Subtitles', status: 'ACTIVE', color: COLORS.gold },
          ].map((task) => (
            <div
              key={task.file}
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: `1px solid ${task.color}55`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: task.color, fontWeight: 700 }}>
                ● {task.status}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 700, color: '#fff', marginTop: 4 }}>
                {task.file}
              </div>
            </div>
          ))}
        </GlassCard>

        {/* Right: Live Code Editor with Cyan Glow Beam */}
        <GlassCard
          style={{
            padding: 30,
            backgroundColor: 'rgba(5, 9, 20, 0.92)',
            border: `1.5px solid ${COLORS.borderBright}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Cyan Glow Scan Beam */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: scanY,
              height: 4,
              background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
              boxShadow: `0 0 24px ${COLORS.cyan}`,
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              color: COLORS.cyan,
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>src/Root.tsx &amp; src/MainVideo.tsx</span>
            <span style={{ color: COLORS.emerald }}>TypeScript Strict ✓</span>
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: 19, lineHeight: 1.75 }}>
            {codeLines.slice(0, visibleLines).map((line, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 18 }}>
                <span style={{ color: 'rgba(148,163,184,0.45)', width: 28, textAlign: 'right' }}>
                  {idx + 1}
                </span>
                <span
                  style={{
                    color: line.includes('Audio')
                      ? COLORS.gold
                      : line.includes('spring') || line.includes('Series')
                      ? COLORS.cyan
                      : '#E2E8F0',
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <StudioChrome sceneNum={6} sceneLabel="AI Writes Motion Code" accent={COLORS.cyan} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7 (scene_8.mp3, 813 frames) — 1-Tap Free Remotion Cloud Render
// ============================================================================
const Scene7CloudRender: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(10);

  const winEnter = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const renderPct = Math.round(interpolate(frame, [260, 770], [0, 100], CLAMP));
  const packetPos = (frame * 5) % 100;

  const cues: SubtitleCue[] = [
    { start: 10, end: 135, text: 'Code ready hote hi Remotion Cloud Render open kijiye.', highlight: 'Remotion Cloud Render' },
    { start: 136, end: 270, text: 'Format chuniye: 16:9 YouTube ya 9:16 Shorts...', highlight: '16:9 YouTube' },
    { start: 271, end: 420, text: 'Aur Start Free Cloud Render par click kar dijiye!', highlight: 'Start Free Cloud Render' },
    { start: 421, end: 615, text: 'GitHub ke free cloud server par 1080p MP4 render hoga...', highlight: 'GitHub ke free cloud' },
    { start: 616, end: 800, text: 'Bina aapke phone ki RAM ya battery kharch kiye!', highlight: 'Zero RAM / Battery' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_8.mp3')} volume={1.0} />
      <Sequence from={250} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.28} />
      </Sequence>

      <StudioBackdrop accent={COLORS.blue} />

      <GlassCard
        style={{
          position: 'absolute',
          left: 150,
          right: 150,
          top: 125,
          height: 690,
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: winEnter,
          transform: `scale(${interpolate(winEnter, [0, 1], [0.92, 1])})`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: '#fff' }}>
            🎞 Remotion Cloud Render (GitHub Actions)
          </div>
          <div
            style={{
              padding: '8px 18px',
              borderRadius: 99,
              backgroundColor: 'rgba(16, 185, 129, 0.18)',
              border: `1px solid ${COLORS.emerald}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.emerald,
            }}
          >
            Zero Phone RAM / Battery Used
          </div>
        </div>

        {/* Format Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div
            style={{
              padding: '20px 26px',
              borderRadius: 18,
              backgroundColor: 'rgba(34, 211, 238, 0.16)',
              border: `2.5px solid ${COLORS.cyan}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: '#fff' }}>
                📺 16:9 YouTube (1920×1080)
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: COLORS.cyan, marginTop: 4 }}>
                Selected • 30fps H.264
              </div>
            </div>
            <span style={{ fontSize: 26, color: COLORS.cyan }}>✓</span>
          </div>

          <div
            style={{
              padding: '20px 26px',
              borderRadius: 18,
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: `1px solid ${COLORS.border}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: 0.75,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: '#CBD5E1' }}>
                📱 9:16 Shorts / Reels (1080×1920)
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: COLORS.textSecondary, marginTop: 4 }}>
                Vertical Auto-Reframe
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline Diagram: Phone -> GitHub Ubuntu Cloud -> 1080p MP4 */}
        <div
          style={{
            padding: '26px 32px',
            borderRadius: 20,
            backgroundColor: 'rgba(5, 8, 17, 0.86)',
            border: `1px solid ${COLORS.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {[
            { icon: '📱', title: 'Android Phone', sub: 'Upload Project' },
            { icon: '☁️', title: 'GitHub Ubuntu Cloud', sub: 'Free Chromium Render' },
            { icon: '🎬', title: '1080p MP4', sub: 'Saved to Gallery' },
          ].map((node, idx) => (
            <React.Fragment key={node.title}>
              <div style={{ textAlign: 'center', width: 250 }}>
                <div style={{ fontSize: 44 }}>{node.icon}</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: '#fff', marginTop: 6 }}>
                  {node.title}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.cyan, marginTop: 2 }}>
                  {node.sub}
                </div>
              </div>
              {idx < 2 && (
                <div
                  style={{
                    flex: 1,
                    height: 6,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: 99,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: `${packetPos}%`,
                      top: -2,
                      width: 48,
                      height: 10,
                      borderRadius: 99,
                      background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan})`,
                      boxShadow: `0 0 16px ${COLORS.cyan}`,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTA & Progress Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              color: '#fff',
            }}
          >
            <span>🚀 Start Free Cloud Render (.mp4)</span>
            <span style={{ color: renderPct === 100 ? COLORS.emerald : COLORS.cyan }}>
              {renderPct}%
            </span>
          </div>
          <div
            style={{
              height: 18,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${renderPct}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan}, ${COLORS.emerald})`,
                boxShadow: `0 0 20px ${COLORS.cyan}88`,
              }}
            />
          </div>
          <TapRipple x={220} y={10} startFrame={250} color={COLORS.cyan} />
        </div>
      </GlassCard>

      <StudioChrome sceneNum={7} sceneLabel="Free Cloud Render" accent={COLORS.blue} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 8 (scene_9.mp3, 903 frames) — Final Exported MP4 Play & Outro
// ============================================================================
const Scene8FinalPlayOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useSceneFade(12);

  // Phase 1 (0..540): Green Play Exported Full HD MP4 button -> Full HD Video Player
  // Phase 2 (540..903): Smooth zoom-out finale + Subscribe CTA + Powered by NH Developer
  const isPlaying = frame >= 150 && frame < 560;
  const isOutro = frame >= 560;

  const playerPop = spring({ frame: frame - 150, fps, config: { damping: 14, stiffness: 115 } });
  const outroPop = spring({ frame: frame - 560, fps, config: { damping: 14, stiffness: 100 } });
  const playBarPct = interpolate(frame, [150, 550], [0, 100], CLAMP);

  const cues: SubtitleCue[] = [
    { start: 10, end: 145, text: '100% Complete! Ab Play Exported Full HD MP4 par tap...', highlight: 'Play Exported Full HD MP4' },
    { start: 146, end: 325, text: 'Crystal-clear ElevenLabs voiceover & studio motion graphics!', highlight: 'ElevenLabs voiceover' },
    { start: 326, end: 520, text: 'Pro transitions... sab kuch sirf ek Android phone se!', highlight: 'ek Android phone' },
    { start: 521, end: 730, text: 'Video pasand aaya toh Like, Subscribe aur Comment zaroor karein!', highlight: 'Like, Subscribe' },
    { start: 731, end: 890, text: 'Milte hain agli video mein — Powered by NH Developer!', highlight: 'Powered by NH Developer' },
  ];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Audio src={staticFile('scene_9.mp3')} volume={1.0} />
      <Sequence from={130} durationInFrames={15}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.3} />
      </Sequence>
      <Sequence from={560} durationInFrames={20}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.22} />
      </Sequence>

      <StudioBackdrop accent={COLORS.emerald} />

      {!isPlaying && !isOutro && (
        /* Tap Green Play Exported Full HD MP4 */
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: COLORS.emerald }}>
            ✓ RENDER 100% COMPLETE • out/video.mp4 (1920×1080)
          </div>
          <div
            style={{
              padding: '28px 54px',
              borderRadius: 24,
              background: `linear-gradient(90deg, ${COLORS.green}, ${COLORS.emerald})`,
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 900,
              color: '#040710',
              boxShadow: `0 20px 60px ${COLORS.emerald}66`,
              position: 'relative',
            }}
          >
            ▶ Play Exported Full HD MP4
            <TapRipple x={260} y={45} startFrame={130} color="#FFFFFF" />
          </div>
        </div>
      )}

      {isPlaying && (
        /* Full HD Video Player Preview */
        <GlassCard
          style={{
            position: 'absolute',
            left: 160,
            right: 160,
            top: 120,
            height: 690,
            overflow: 'hidden',
            border: `2px solid ${COLORS.emerald}`,
            transform: `scale(${interpolate(playerPop, [0, 1], [0.88, 1])})`,
            opacity: playerPop,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              flex: 1,
              background: 'radial-gradient(circle at 50% 45%, #162447 0%, #070B16 80%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <Img src={NH_ARCH_SVG_DATA_URI} style={{ width: 120, height: 120, borderRadius: 28 }} />
            <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: '#fff' }}>
              1080p Full HD MP4 Playing Smoothly
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: COLORS.cyan }}>
              60 FPS Crisp Motion • ElevenLabs Audio • Kinetic Captions
            </div>
          </div>

          {/* Player Controls Bar */}
          <div
            style={{
              height: 76,
              backgroundColor: 'rgba(4, 7, 16, 0.94)',
              borderTop: `1px solid ${COLORS.border}`,
              padding: '0 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <span style={{ fontSize: 24, color: COLORS.emerald }}>▶</span>
            <div
              style={{
                flex: 1,
                height: 8,
                borderRadius: 99,
                backgroundColor: 'rgba(255,255,255,0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${playBarPct}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.emerald})`,
                }}
              />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#fff' }}>
              1080p HD
            </span>
          </div>
        </GlassCard>
      )}

      {isOutro && (
        /* Smooth Zoom-out Finale + Subscribe CTA + Powered by NH Developer */
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            opacity: outroPop,
            transform: `scale(${interpolate(outroPop, [0, 1], [1.08, 1])})`,
          }}
        >
          <Img src={NH_ARCH_SVG_DATA_URI} style={{ width: 132, height: 132, borderRadius: 30 }} />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              color: '#fff',
              letterSpacing: -1,
            }}
          >
            NH Antigravity Linux OS
          </div>

          {/* Like / Subscribe / Comment CTA */}
          <div style={{ display: 'flex', gap: 22 }}>
            {[
              { label: '👍 LIKE', color: COLORS.blue },
              { label: '🔔 SUBSCRIBE', color: COLORS.red },
              { label: '💬 COMMENT', color: COLORS.emerald },
            ].map((cta) => (
              <div
                key={cta.label}
                style={{
                  padding: '16px 32px',
                  borderRadius: 16,
                  backgroundColor: `${cta.color}24`,
                  border: `2px solid ${cta.color}`,
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#fff',
                }}
              >
                {cta.label}
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 12,
              padding: '14px 36px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: `1px solid ${COLORS.borderBright}`,
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 800,
              color: COLORS.cyan,
            }}
          >
            Powered by NH Developer
          </div>
        </div>
      )}

      <StudioChrome sceneNum={8} sceneLabel="Final MP4 & Outro" accent={COLORS.emerald} />
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN VIDEO COMPOSITION
// ============================================================================
export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1}>
          <Scene1HookAppLaunch />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2}>
          <Scene2DesktopTour />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3}>
          <Scene3ScriptPopup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4}>
          <Scene4WorkspaceCreation />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5}>
          <Scene5AudioAndSkills />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene6}>
          <Scene6AICodeGen />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene7}>
          <Scene7CloudRender />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene8}>
          <Scene8FinalPlayOutro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
