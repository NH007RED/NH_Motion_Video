import React, { CSSProperties } from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const COLORS = {
  bgDeep: '#050811',
  bgMid: '#0B1221',
  surface: 'rgba(15, 23, 42, 0.78)',
  surfaceBorder: 'rgba(255, 255, 255, 0.12)',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  blue: '#4285F4',
  cyan: '#22D3EE',
  purple: '#A855F7',
  green: '#34A853',
  emerald: '#10B981',
  yellow: '#FBBC05',
  red: '#EA4335',
  chatgpt: '#10A37F',
} as const;

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

const useSceneFade = (fadeFrames = 12): number => {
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

interface GlassCardProps {
  children: React.ReactNode;
  style?: CSSProperties;
  accentColor?: string;
  tiltSeed?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  accentColor = COLORS.blue,
  tiltSeed = 0,
}) => {
  const frame = useCurrentFrame();
  const tiltX = Math.sin((frame + tiltSeed * 25) / 55) * 1.4;
  const tiltY = Math.cos((frame + tiltSeed * 19) / 65) * 1.8;
  const baseTransform = style?.transform ? `${style.transform} ` : '';

  return (
    <div
      style={{
        background:
          'linear-gradient(145deg, rgba(20, 30, 52, 0.86) 0%, rgba(9, 14, 26, 0.92) 100%)',
        border: `1px solid ${accentColor}44`,
        borderRadius: 24,
        boxShadow: `0 24px 64px rgba(0, 0, 0, 0.55), 0 0 38px ${accentColor}1E`,
        backdropFilter: 'blur(16px)',
        ...style,
        transform: `${baseTransform}perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
      }}
    >
      {children}
    </div>
  );
};

const PARTICLES = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  x: ((idx * 173) % 1840) + 40,
  y: ((idx * 257) % 980) + 40,
  size: (idx % 3) * 2 + 3,
  speed: 0.4 + (idx % 5) * 0.18,
  phase: idx * 1.3,
  color:
    idx % 3 === 0
      ? COLORS.blue
      : idx % 3 === 1
        ? COLORS.cyan
        : COLORS.chatgpt,
}));

const AnimatedBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const orb1X = Math.sin(frame / 90) * 80;
  const orb1Y = Math.cos(frame / 110) * 50;
  const orb2X = Math.cos(frame / 100) * 90;
  const orb2Y = Math.sin(frame / 85) * 60;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${COLORS.bgMid} 0%, ${COLORS.bgDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Glowing orbs */}
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.blue}26 0%, transparent 70%)`,
          top: -160 + orb1Y,
          left: -120 + orb1X,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.chatgpt}22 0%, transparent 70%)`,
          bottom: -180 + orb2Y,
          right: -120 + orb2X,
        }}
      />
      {/* Floating particles */}
      {PARTICLES.map((p) => {
        const py = (p.y - frame * p.speed + 1080) % 1080;
        const px = p.x + Math.sin(frame / 45 + p.phase) * 18;
        const opacity = 0.2 + 0.25 * Math.sin(frame / 30 + p.phase);
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: px,
              top: py,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.color,
              opacity,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

interface AntigravityLogoProps {
  size?: number;
}

const AntigravityLogo: React.FC<AntigravityLogoProps> = ({ size = 64 }) => {
  const frame = useCurrentFrame();
  const floatY = Math.sin(frame / 22) * 4;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ transform: `translateY(${floatY}px)` }}
    >
      <defs>
        <linearGradient id="agGrad" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={COLORS.blue} />
          <stop offset="50%" stopColor={COLORS.cyan} />
          <stop offset="100%" stopColor={COLORS.purple} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#0F172A" stroke="url(#agGrad)" strokeWidth="2.5" />
      <path d="M32 14L48 46H38.5L32 32.5L25.5 46H16L32 14Z" fill="url(#agGrad)" />
      <circle cx="32" cy="43" r="4" fill={COLORS.yellow} />
    </svg>
  );
};

interface ChatGPTLogoProps {
  size?: number;
}

const ChatGPTLogo: React.FC<ChatGPTLogoProps> = ({ size = 64 }) => {
  const frame = useCurrentFrame();
  const rot = (frame * 0.4) % 360;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#0D2621" stroke={COLORS.chatgpt} strokeWidth="2.5" />
      <g transform={`translate(32, 32) rotate(${rot})`}>
        <circle cx="0" cy="0" r="14" stroke={COLORS.chatgpt} strokeWidth="3" strokeDasharray="10 6" />
        <circle cx="0" cy="0" r="6" fill={COLORS.chatgpt} />
      </g>
    </svg>
  );
};

interface ClickCursorProps {
  x: number;
  y: number;
  clickFrame: number;
  label?: string;
}

const ClickCursor: React.FC<ClickCursorProps> = ({ x, y, clickFrame, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - (clickFrame - 22)),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const isClicked = frame >= clickFrame;
  const rippleProgress = isClicked
    ? interpolate(frame, [clickFrame, clickFrame + 24], [0, 1], CLAMP)
    : 0;
  const pressScale = isClicked
    ? interpolate(frame, [clickFrame, clickFrame + 5, clickFrame + 12], [1, 0.84, 1], CLAMP)
    : 1;

  const cursorX = interpolate(enter, [0, 1], [x + 90, x], CLAMP);
  const cursorY = interpolate(enter, [0, 1], [y + 70, y], CLAMP);
  const opacity = interpolate(enter, [0, 0.2], [0, 1], CLAMP);

  return (
    <div
      style={{
        position: 'absolute',
        left: cursorX,
        top: cursorY,
        opacity,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      {/* Click pulse ring */}
      {isClicked && rippleProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: '50%',
            border: `3px solid ${COLORS.yellow}`,
            transform: `scale(${0.4 + rippleProgress * 1.9})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      {/* Pointer SVG */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          transform: `scale(${pressScale})`,
          filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.65))',
        }}
      >
        <path
          d="M5 3L19 12L12 14L9 21L5 3Z"
          fill={COLORS.yellow}
          stroke="#090D16"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {label && (
        <div
          style={{
            marginTop: 4,
            marginLeft: 18,
            padding: '5px 12px',
            borderRadius: 999,
            backgroundColor: COLORS.yellow,
            color: '#090D16',
            fontFamily: FONT_SANS,
            fontWeight: 800,
            fontSize: 14,
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

interface KineticSubtitlesProps {
  cues: SubtitleCue[];
}

const KineticSubtitles: React.FC<KineticSubtitlesProps> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find((c) => frame >= c.start && frame < c.end);
  if (!active) return null;

  const localFrame = frame - active.start;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const fadeOut = interpolate(
    frame,
    [active.end - 8, active.end],
    [1, 0],
    CLAMP
  );

  const renderText = () => {
    if (!active.highlight || !active.text.includes(active.highlight)) {
      return active.text;
    }
    const idx = active.text.indexOf(active.highlight);
    const before = active.text.slice(0, idx);
    const after = active.text.slice(idx + active.highlight.length);
    return (
      <>
        {before}
        <span style={{ color: COLORS.yellow, fontWeight: 800 }}>
          {active.highlight}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: '50%',
        transform: `translate(-50%, ${interpolate(pop, [0, 1], [16, 0])}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
        opacity: Math.min(pop, fadeOut),
        maxWidth: 1380,
        padding: '16px 34px',
        borderRadius: 18,
        backgroundColor: 'rgba(5, 8, 17, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
        textAlign: 'center',
        zIndex: 50,
      }}
    >
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 30,
          fontWeight: 700,
          lineHeight: 1.35,
          color: COLORS.textPrimary,
          textShadow: '0 2px 6px rgba(0,0,0,0.8)',
        }}
      >
        {renderText()}
      </span>
    </div>
  );
};

interface SceneHeaderProps {
  partLabel: string;
  title: string;
  accent?: string;
}

const SceneHeader: React.FC<SceneHeaderProps> = ({
  partLabel,
  title,
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px)`,
        opacity: enter,
      }}
    >
      <div
        style={{
          padding: '6px 16px',
          borderRadius: 999,
          backgroundColor: `${accent}22`,
          border: `1px solid ${accent}66`,
          color: accent,
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 1.2,
          textTransform: 'uppercase',
        }}
      >
        {partLabel}
      </div>
      <h2
        style={{
          margin: 0,
          fontFamily: FONT_SANS,
          fontSize: 52,
          fontWeight: 800,
          color: COLORS.textPrimary,
          letterSpacing: -0.8,
        }}
      >
        {title}
      </h2>
    </div>
  );
};

/* ============================================================================
 * SCENE 1: OPENING & TITLE CARD (210 frames / 7.0s)
 * ========================================================================== */
const Scene1Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const logoScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const titleIn = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const cardIn = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 70,
      text: 'Hello dosto! Aaj hum Google Antigravity install karna seekhenge,',
      highlight: 'Google Antigravity',
    },
    {
      start: 70,
      end: 140,
      text: 'first-time setup karenge, aur ChatGPT ke saath coding workflow banayenge.',
      highlight: 'ChatGPT',
    },
    {
      start: 140,
      end: 210,
      text: 'Video end tak dekhiye — har step par exact click point dikhaunga!',
      highlight: 'exact click point',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '80px 120px' }}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          paddingBottom: 70,
        }}
      >
        {/* Dual Brand Logos */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            transform: `scale(${logoScale})`,
          }}
        >
          <AntigravityLogo size={96} />
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 40,
              fontWeight: 800,
              color: COLORS.yellow,
            }}
          >
            +
          </div>
          <ChatGPTLogo size={96} />
        </div>

        {/* Kinetic Title */}
        <div
          style={{
            textAlign: 'center',
            transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px)`,
            opacity: titleIn,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(66, 133, 244, 0.16)',
              border: `1px solid ${COLORS.blue}66`,
              color: COLORS.cyan,
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            COMPLETE BEGINNER TUTORIAL • SCREENSHOT & CLICK-POINT GUIDE
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.1,
              color: COLORS.textPrimary,
              letterSpacing: -1.5,
            }}
          >
            Google Antigravity + ChatGPT
          </h1>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_SANS,
              fontSize: 38,
              fontWeight: 700,
              color: COLORS.yellow,
            }}
          >
            Complete Installation &amp; Copy-Paste Workflow
          </div>
        </div>

        {/* Important Desktop OS Note Card */}
        <GlassCard
          accentColor={COLORS.cyan}
          style={{
            padding: '22px 36px',
            maxWidth: 1120,
            transform: `translateY(${interpolate(cardIn, [0, 1], [30, 0])}px)`,
            opacity: cardIn,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              padding: '8px 14px',
              borderRadius: 12,
              backgroundColor: `${COLORS.yellow}22`,
              color: COLORS.yellow,
              fontFamily: FONT_MONO,
              fontWeight: 800,
              fontSize: 18,
            }}
          >
            NOTE
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 23,
              color: COLORS.textSecondary,
              lineHeight: 1.4,
            }}
          >
            Requires a supported <strong style={{ color: COLORS.textPrimary }}>Desktop OS</strong> (Windows, macOS, or Linux) — not an Android phone app. Uses a clean <strong style={{ color: COLORS.textPrimary }}>copy-paste workflow</strong> between ChatGPT and Antigravity.
          </div>
        </GlassCard>
      </div>
      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: PART 1 — DOWNLOAD ANTIGRAVITY (Steps 1–3, 420 frames / 14.0s)
 * ========================================================================== */
const Scene2Download: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const urlText = 'https://antigravity.google/download';
  const typedLen = Math.floor(interpolate(frame, [18, 95], [0, urlText.length], CLAMP));
  const showStep2 = frame >= 130;
  const showStep3 = frame >= 280;

  const dlProgress = interpolate(frame, [295, 385], [0, 100], CLAMP);

  const osCards = [
    { name: 'Windows', arch: 'x64 (Intel/AMD) • ARM64', badge: '.exe', active: true },
    { name: 'macOS', arch: 'Apple Silicon • Intel', badge: '.dmg', active: false },
    { name: 'Linux', arch: 'x64 • ARM64 Package', badge: '.deb / .tar', active: false },
  ];

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 130,
      text: 'Step 1: Browser open karke official URL antigravity.google/download type karein.',
      highlight: 'antigravity.google/download',
    },
    {
      start: 130,
      end: 280,
      text: 'Step 2: Apne OS aur processor architecture (x64 / ARM64 / Apple Silicon) choose karein.',
      highlight: 'OS aur processor architecture',
    },
    {
      start: 280,
      end: 420,
      text: 'Step 3: Download complete hone dein aur file source verify karke installer open karein.',
      highlight: 'file source verify',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 1 • Steps 1–3"
        title="Download Google Antigravity"
        accent={COLORS.blue}
      />

      {/* Browser Mockup */}
      <GlassCard
        accentColor={COLORS.blue}
        style={{
          marginTop: 28,
          padding: 0,
          overflow: 'hidden',
          position: 'relative',
          height: 670,
        }}
      >
        {/* Browser Chrome */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '18px 28px',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderBottom: `1px solid ${COLORS.surfaceBorder}`,
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: COLORS.red }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: COLORS.yellow }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: COLORS.green }} />
          </div>
          <div
            style={{
              flex: 1,
              padding: '12px 22px',
              borderRadius: 12,
              backgroundColor: '#050811',
              border: `1.5px solid ${frame < 130 ? COLORS.cyan : COLORS.surfaceBorder}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              color: COLORS.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>
              {urlText.slice(0, typedLen)}
              {frame < 110 && frame % 16 < 8 && (
                <span style={{ color: COLORS.cyan }}>|</span>
              )}
            </span>
            <span
              style={{
                fontSize: 15,
                color: COLORS.emerald,
                fontWeight: 700,
              }}
            >
              OFFICIAL HTTPS
            </span>
          </div>
        </div>

        {/* Browser Body */}
        <div style={{ padding: '36px 48px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Step 2: OS Selector */}
          <div
            style={{
              opacity: showStep2 ? spring({ frame: frame - 130, fps, config: { damping: 16 } }) : 0.35,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.textPrimary,
                marginBottom: 18,
              }}
            >
              Select Operating System &amp; Architecture
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              {osCards.map((os, i) => {
                const highlight = showStep2 && os.active;
                return (
                  <div
                    key={os.name}
                    style={{
                      flex: 1,
                      padding: '24px 26px',
                      borderRadius: 18,
                      backgroundColor: highlight
                        ? 'rgba(66, 133, 244, 0.18)'
                        : 'rgba(15, 23, 42, 0.65)',
                      border: `2px solid ${highlight ? COLORS.blue : COLORS.surfaceBorder}`,
                      transform: `translateY(${interpolate(
                        spring({
                          frame: Math.max(0, frame - (135 + i * 10)),
                          fps,
                          config: { damping: 16 },
                        }),
                        [0, 1],
                        [20, 0]
                      )}px)`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT_SANS,
                          fontSize: 28,
                          fontWeight: 800,
                          color: COLORS.textPrimary,
                        }}
                      >
                        {os.name}
                      </span>
                      <span
                        style={{
                          padding: '4px 12px',
                          borderRadius: 8,
                          backgroundColor: 'rgba(255,255,255,0.08)',
                          fontFamily: FONT_MONO,
                          fontSize: 16,
                          color: COLORS.cyan,
                        }}
                      >
                        {os.badge}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        fontFamily: FONT_SANS,
                        fontSize: 19,
                        color: COLORS.textSecondary,
                      }}
                    >
                      {os.arch}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Downloads Bar */}
          {showStep3 && (
            <div
              style={{
                padding: '24px 30px',
                borderRadius: 18,
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: `1.5px solid ${COLORS.emerald}66`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 28,
                opacity: spring({ frame: frame - 280, fps, config: { damping: 16 } }),
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
                  }}
                >
                  Antigravity-Setup-x64.exe
                </div>
                <div
                  style={{
                    marginTop: 12,
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${dlProgress}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.emerald})`,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  padding: '12px 24px',
                  borderRadius: 12,
                  backgroundColor: dlProgress >= 100 ? COLORS.emerald : COLORS.blue,
                  color: '#050811',
                  fontFamily: FONT_SANS,
                  fontWeight: 800,
                  fontSize: 20,
                }}
              >
                {dlProgress >= 100 ? 'Verified • Open Installer' : `${Math.round(dlProgress)}%`}
              </div>
            </div>
          )}
        </div>

        {/* Animated Click Points */}
        {frame < 130 && <ClickCursor x={420} y={34} clickFrame={22} label="Address Bar" />}
        {frame >= 130 && frame < 280 && (
          <ClickCursor x={280} y={280} clickFrame={185} label="Select OS + Arch" />
        )}
        {frame >= 280 && (
          <ClickCursor x={1440} y={450} clickFrame={390} label="Open Verified File" />
        )}
      </GlassCard>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: PART 2 — INSTALL, LAUNCH & SIGN IN (Steps 4–7, 450 frames / 15.0s)
 * ========================================================================== */
const Scene3InstallSignIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const activeStep =
    frame < 120 ? 4 : frame < 210 ? 5 : frame < 330 ? 6 : 7;

  const steps = [
    {
      num: 'STEP 4',
      title: 'Run Installer',
      desc: 'Windows: Setup Wizard • macOS: Drag DMG to Applications • Linux: Official package',
      accent: COLORS.blue,
    },
    {
      num: 'STEP 5',
      title: 'Launch App',
      desc: 'Open from Start Menu / Applications. Allow initial setup to finish.',
      accent: COLORS.cyan,
    },
    {
      num: 'STEP 6',
      title: 'Google Sign-In',
      desc: 'Complete browser auth. Never share password or verification codes.',
      accent: COLORS.yellow,
    },
    {
      num: 'STEP 7',
      title: 'Workspace Setup',
      desc: 'Select "Software Engineering" role for coding and click Continue.',
      accent: COLORS.emerald,
    },
  ];

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 120,
      text: 'Step 4: Installer run karein — Windows wizard, macOS DMG drag, ya Linux package follow karein.',
      highlight: 'Installer run karein',
    },
    {
      start: 120,
      end: 210,
      text: 'Step 5: Antigravity launch karein; first launch par initial setup mein thoda time lag sakta hai.',
      highlight: 'Antigravity launch',
    },
    {
      start: 210,
      end: 330,
      text: 'Step 6: Sign in par click karke official Google authentication complete karein. Password share na karein.',
      highlight: 'Google authentication',
    },
    {
      start: 330,
      end: 450,
      text: 'Step 7: First-time setup mein coding ke liye Software Engineering workspace select karein.',
      highlight: 'Software Engineering',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 2 • Steps 4–7"
        title="Install, Sign In & First-Time Setup"
        accent={COLORS.emerald}
      />

      <div
        style={{
          marginTop: 32,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          position: 'relative',
        }}
      >
        {steps.map((s, idx) => {
          const stepNum = idx + 4;
          const isCurrent = activeStep === stepNum;
          const isDone = activeStep > stepNum;
          const cardIn = spring({
            frame: Math.max(0, frame - idx * 12),
            fps,
            config: { damping: 16 },
          });

          return (
            <GlassCard
              key={s.num}
              accentColor={isCurrent ? s.accent : COLORS.surfaceBorder}
              tiltSeed={idx}
              style={{
                padding: '30px 34px',
                opacity: cardIn,
                transform: `scale(${isCurrent ? 1.02 : 0.98})`,
                borderWidth: isCurrent ? 2 : 1,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    backgroundColor: `${s.accent}22`,
                    color: s.accent,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  {s.num}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: isDone
                      ? COLORS.emerald
                      : isCurrent
                        ? COLORS.yellow
                        : COLORS.textSecondary,
                  }}
                >
                  {isDone ? '✓ COMPLETED' : isCurrent ? '● ACTIVE' : 'UPCOMING'}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COLORS.textPrimary,
                  marginBottom: 10,
                }}
              >
                {s.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  color: COLORS.textSecondary,
                  lineHeight: 1.45,
                }}
              >
                {s.desc}
              </div>

              {stepNum === 6 && isCurrent && (
                <div
                  style={{
                    marginTop: 18,
                    padding: '10px 16px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(234, 67, 53, 0.16)',
                    border: `1px solid ${COLORS.red}66`,
                    color: '#FCA5A5',
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  Privacy Tip: Hide email &amp; profile details when recording!
                </div>
              )}

              {stepNum === 7 && isCurrent && (
                <div
                  style={{
                    marginTop: 18,
                    display: 'inline-block',
                    padding: '10px 22px',
                    borderRadius: 12,
                    backgroundColor: COLORS.emerald,
                    color: '#050811',
                    fontFamily: FONT_SANS,
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  Software Engineering → Continue
                </div>
              )}
            </GlassCard>
          );
        })}

        {activeStep === 6 && (
          <ClickCursor x={320} y={470} clickFrame={255} label="Sign in with Google" />
        )}
        {activeStep === 7 && (
          <ClickCursor x={1080} y={535} clickFrame={385} label="Select & Continue" />
        )}
      </div>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: PART 3 — PREPARE CHATGPT BRIEF (Steps 8–10, 420 frames / 14.0s)
 * ========================================================================== */
const Scene4ChatGPTBrief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const samplePrompt =
    'Act as a senior software engineer. Help me plan a [PROJECT TYPE] project. Provide requirements, architecture, folder structure, milestones, and test plan.';
  const typedCount = Math.floor(interpolate(frame, [95, 235], [0, samplePrompt.length], CLAMP));
  const showResponse = frame >= 270;
  const copied = frame >= 360;

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 100,
      text: 'Step 8: Ab chatgpt.com open kijiye aur New Chat mein message box select karein.',
      highlight: 'chatgpt.com',
    },
    {
      start: 100,
      end: 280,
      text: 'Step 9: Project brief prompt paste karein — architecture, folder structure aur test plan banwayein.',
      highlight: 'Project brief prompt',
    },
    {
      start: 280,
      end: 420,
      text: 'Step 10: Useful instructions copy karein. Private API keys ya passwords kabhi paste na karein.',
      highlight: 'Private API keys',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 3 • Steps 8–10"
        title="Prepare Project Brief in ChatGPT"
        accent={COLORS.chatgpt}
      />

      <GlassCard
        accentColor={COLORS.chatgpt}
        style={{
          marginTop: 28,
          padding: '30px 38px',
          height: 650,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
        }}
      >
        {/* ChatGPT Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${COLORS.surfaceBorder}`,
            paddingBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <ChatGPTLogo size={44} />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              chatgpt.com — New Chat
            </span>
          </div>
          <div
            style={{
              padding: '8px 16px',
              borderRadius: 10,
              backgroundColor: 'rgba(234, 67, 53, 0.16)',
              border: `1px solid ${COLORS.red}55`,
              color: '#FCA5A5',
              fontFamily: FONT_SANS,
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            Never paste API keys, passwords, or private tokens
          </div>
        </div>

        {/* ChatGPT Response Area */}
        <div style={{ flex: 1, padding: '24px 0', overflow: 'hidden' }}>
          {showResponse ? (
            <div
              style={{
                padding: '24px 28px',
                borderRadius: 18,
                backgroundColor: 'rgba(16, 163, 127, 0.12)',
                border: `1.5px solid ${COLORS.chatgpt}66`,
                opacity: spring({ frame: frame - 270, fps, config: { damping: 16 } }),
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 800,
                    color: COLORS.chatgpt,
                  }}
                >
                  CHATGPT PROJECT BRIEF READY
                </span>
                <span
                  style={{
                    padding: '8px 20px',
                    borderRadius: 10,
                    backgroundColor: copied ? COLORS.emerald : COLORS.chatgpt,
                    color: '#050811',
                    fontFamily: FONT_SANS,
                    fontWeight: 800,
                    fontSize: 18,
                  }}
                >
                  {copied ? '✓ Copied Instructions' : 'Copy Response'}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  lineHeight: 1.55,
                  color: COLORS.textPrimary,
                }}
              >
                1. Requirements &amp; Scope • 2. Architecture &amp; Tech Stack
                <br />
                3. Folder Structure • 4. Milestones &amp; Test Checklist
              </div>
            </div>
          ) : (
            <div
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_SANS,
                fontSize: 26,
                color: COLORS.textSecondary,
              }}
            >
              Step 8 &amp; 9: Enter your structured project prompt below...
            </div>
          )}
        </div>

        {/* Composer Box */}
        <div
          style={{
            padding: '20px 24px',
            borderRadius: 18,
            backgroundColor: '#050811',
            border: `2px solid ${frame < 270 ? COLORS.chatgpt : COLORS.surfaceBorder}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              color: COLORS.textPrimary,
              lineHeight: 1.45,
              flex: 1,
            }}
          >
            {typedCount > 0
              ? samplePrompt.slice(0, typedCount)
              : 'Message ChatGPT...'}
          </div>
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              backgroundColor: COLORS.chatgpt,
              color: '#050811',
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 20,
            }}
          >
            Send ↑
          </div>
        </div>

        {frame < 100 && (
          <ClickCursor x={280} y={530} clickFrame={45} label="Message Box" />
        )}
        {frame >= 220 && frame < 270 && (
          <ClickCursor x={1520} y={530} clickFrame={248} label="Send Prompt" />
        )}
        {frame >= 270 && (
          <ClickCursor x={1440} y={145} clickFrame={360} label="Copy Brief" />
        )}
      </GlassCard>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: PART 4A — WORKSPACE & AGENT PROMPT (Steps 11–13, 420 frames / 14.0s)
 * ========================================================================== */
const Scene5AgentPrompt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const followUp =
    'Review this project brief and workspace. First inspect existing files and propose a step-by-step plan. Do not overwrite files without asking.';
  const pasted = frame >= 250;

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 130,
      text: 'Step 11: Antigravity mein dedicated project folder open karein. Important files ka backup rakhein.',
      highlight: 'dedicated project folder',
    },
    {
      start: 130,
      end: 240,
      text: 'Step 12: Agent panel open karke ek naya task conversation start karein.',
      highlight: 'Agent panel',
    },
    {
      start: 240,
      end: 420,
      text: 'Step 13: ChatGPT ka brief paste karein aur Agent ko pehle plan aur file inspection karne ko kahein.',
      highlight: 'plan aur file inspection',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 4 • Steps 11–13"
        title="Open Workspace & Paste Brief in Agent"
        accent={COLORS.purple}
      />

      <div
        style={{
          marginTop: 28,
          display: 'grid',
          gridTemplateColumns: '1fr 1.35fr',
          gap: 28,
          height: 640,
          position: 'relative',
        }}
      >
        {/* Left: Workspace & Folder */}
        <GlassCard
          accentColor={frame < 130 ? COLORS.cyan : COLORS.surfaceBorder}
          style={{ padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <AntigravityLogo size={42} />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Workspace Explorer
            </span>
          </div>
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 14,
              backgroundColor: 'rgba(34, 211, 238, 0.14)',
              border: `1.5px solid ${COLORS.cyan}66`,
              fontFamily: FONT_MONO,
              fontSize: 20,
              color: COLORS.textPrimary,
            }}
          >
            📁 my-project-folder/
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: COLORS.textSecondary,
              lineHeight: 1.8,
              paddingLeft: 12,
            }}
          >
            ├── src/
            <br />
            ├── tests/
            <br />
            ├── package.json
            <br />
            └── README.md
          </div>
          <div
            style={{
              marginTop: 'auto',
              padding: '14px 18px',
              borderRadius: 12,
              backgroundColor: 'rgba(251, 188, 5, 0.14)',
              border: `1px solid ${COLORS.yellow}55`,
              color: COLORS.yellow,
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Tip: Keep a backup of existing important files!
          </div>
        </GlassCard>

        {/* Right: Agent Panel */}
        <GlassCard
          accentColor={frame >= 130 ? COLORS.purple : COLORS.surfaceBorder}
          style={{
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: `1px solid ${COLORS.surfaceBorder}`,
              paddingBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Antigravity Agent Panel
            </span>
            <span
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                backgroundColor: `${COLORS.purple}28`,
                border: `1px solid ${COLORS.purple}`,
                color: COLORS.textPrimary,
                fontFamily: FONT_SANS,
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              + New Conversation
            </span>
          </div>

          <div
            style={{
              padding: '22px 24px',
              borderRadius: 16,
              backgroundColor: '#050811',
              border: `2px solid ${pasted ? COLORS.purple : COLORS.surfaceBorder}`,
              opacity: pasted
                ? spring({ frame: frame - 250, fps, config: { damping: 16 } })
                : 0.45,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15,
                color: COLORS.cyan,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              PASTED BRIEF + SAFETY FOLLOW-UP PROMPT
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                lineHeight: 1.5,
                color: COLORS.textPrimary,
              }}
            >
              {pasted ? followUp : 'Paste ChatGPT project brief here...'}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                padding: '12px 28px',
                borderRadius: 12,
                backgroundColor: COLORS.purple,
                color: COLORS.textPrimary,
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              Send to Agent →
            </div>
          </div>
        </GlassCard>

        {frame < 130 && (
          <ClickCursor x={220} y={135} clickFrame={55} label="Open Folder" />
        )}
        {frame >= 130 && frame < 240 && (
          <ClickCursor x={1480} y={55} clickFrame={180} label="New Conversation" />
        )}
        {frame >= 240 && (
          <ClickCursor x={1490} y={565} clickFrame={340} label="Send Prompt" />
        )}
      </div>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: PART 4B — REVIEW DIFF, BUILD & TEST (Steps 14–15, 390 frames / 13.0s)
 * ========================================================================== */
const Scene6ReviewBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const isBuildPhase = frame >= 200;
  const buildDone = frame >= 310;

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 200,
      text: 'Step 14: Agent ke plan aur code diff ko dhyan se review karein. Har change blindly approve mat kijiye.',
      highlight: 'code diff ko dhyan se review',
    },
    {
      start: 200,
      end: 390,
      text: 'Step 15: Build aur tests run karein. Error aaye to exact message Agent ko dein aur dobara verify karein.',
      highlight: 'Build aur tests run',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 4 • Steps 14–15"
        title="Review Diffs, Build & Run Real Tests"
        accent={COLORS.yellow}
      />

      <div
        style={{
          marginTop: 28,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          height: 640,
          position: 'relative',
        }}
      >
        {/* Step 14: Diff Review */}
        <GlassCard
          accentColor={!isBuildPhase ? COLORS.yellow : COLORS.surfaceBorder}
          style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Step 14: Plan &amp; Code Diff
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: `${COLORS.yellow}22`,
                color: COLORS.yellow,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              REVIEW FIRST
            </span>
          </div>

          <div
            style={{
              padding: '20px 22px',
              borderRadius: 16,
              backgroundColor: '#050811',
              fontFamily: FONT_MONO,
              fontSize: 19,
              lineHeight: 1.65,
            }}
          >
            <div style={{ color: '#F87171' }}>- const port = 3000;</div>
            <div style={{ color: '#34D399' }}>+ const port = Number(env.PORT ?? 3000);</div>
            <div style={{ color: '#34D399' }}>+ export function validateConfig() {'{ ... }'}</div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 'auto',
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 19, color: COLORS.textSecondary }}>
              Understand every edit before accepting
            </span>
            <div style={{ display: 'flex', gap: 12 }}>
              <div
                style={{
                  padding: '10px 20px',
                  borderRadius: 10,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: COLORS.textPrimary,
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 18,
                }}
              >
                Inspect
              </div>
              <div
                style={{
                  padding: '10px 20px',
                  borderRadius: 10,
                  backgroundColor: COLORS.emerald,
                  color: '#050811',
                  fontFamily: FONT_SANS,
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                Accept
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Step 15: Terminal Build & Test */}
        <GlassCard
          accentColor={isBuildPhase ? COLORS.emerald : COLORS.surfaceBorder}
          style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Step 15: Build &amp; Test Output
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: buildDone ? `${COLORS.emerald}22` : `${COLORS.cyan}22`,
                color: buildDone ? COLORS.emerald : COLORS.cyan,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {buildDone ? '✓ VERIFIED PASS' : 'TERMINAL'}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: '20px 22px',
              borderRadius: 16,
              backgroundColor: '#050811',
              fontFamily: FONT_MONO,
              fontSize: 19,
              lineHeight: 1.7,
              color: COLORS.textPrimary,
            }}
          >
            <div style={{ color: COLORS.cyan }}>$ npm run build &amp;&amp; npm test</div>
            {isBuildPhase && (
              <div style={{ opacity: spring({ frame: frame - 205, fps, config: { damping: 16 } }) }}>
                <div>Compiling TypeScript modules...</div>
                <div>Running unit &amp; integration tests...</div>
              </div>
            )}
            {buildDone && (
              <div
                style={{
                  marginTop: 12,
                  color: COLORS.emerald,
                  fontWeight: 800,
                  opacity: spring({ frame: frame - 310, fps, config: { damping: 16 } }),
                }}
              >
                ✓ Build succeeded • All tests passed (0 errors)
              </div>
            )}
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: COLORS.textSecondary }}>
            If an error occurs, send the exact message to Agent and re-test.
          </div>
        </GlassCard>

        {!isBuildPhase && (
          <ClickCursor x={685} y={555} clickFrame={135} label="Accept Reviewed Diff" />
        )}
        {isBuildPhase && (
          <ClickCursor x={1150} y={180} clickFrame={235} label="Run Build & Tests" />
        )}
      </div>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7: PART 5 — CONNECTION CLARIFIED (300 frames / 10.0s)
 * ========================================================================== */
const Scene7ConnectionClarified: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(12);

  const slideLeft = spring({ frame, fps, config: { damping: 16 } });
  const slideRight = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 16 } });
  const bridge = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 14 } });

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 150,
      text: 'Important: ChatGPT Free/Plus account Antigravity mein directly sign in karke connect nahi hota.',
      highlight: 'directly sign in karke connect nahi hota',
    },
    {
      start: 150,
      end: 300,
      text: 'Hum copy-paste workflow use kar rahe hain. Dono tools ka sign-in aur billing alag ho sakta hai.',
      highlight: 'copy-paste workflow',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <SceneHeader
        partLabel="Part 5 • Important Clarification"
        title="How ChatGPT & Antigravity Work Together"
        accent={COLORS.cyan}
      />

      <div
        style={{
          marginTop: 42,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
          height: 460,
        }}
      >
        <GlassCard
          accentColor={COLORS.chatgpt}
          style={{
            flex: 1,
            height: '100%',
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 18,
            transform: `translateX(${interpolate(slideLeft, [0, 1], [-60, 0])}px)`,
            opacity: slideLeft,
          }}
        >
          <ChatGPTLogo size={84} />
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.textPrimary }}>
            ChatGPT
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: COLORS.textSecondary, lineHeight: 1.4 }}>
            Planning, Architecture &amp; Briefs
            <br />
            (Separate Sign-In &amp; Billing)
          </div>
        </GlassCard>

        {/* Copy-Paste Bridge */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            transform: `scale(${bridge})`,
            opacity: bridge,
          }}
        >
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 999,
              backgroundColor: COLORS.yellow,
              color: '#050811',
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            COPY → PASTE
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: COLORS.textSecondary }}>
            No Direct Account Link
          </div>
        </div>

        <GlassCard
          accentColor={COLORS.blue}
          style={{
            flex: 1,
            height: '100%',
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 18,
            transform: `translateX(${interpolate(slideRight, [0, 1], [60, 0])}px)`,
            opacity: slideRight,
          }}
        >
          <AntigravityLogo size={84} />
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.textPrimary }}>
            Google Antigravity
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: COLORS.textSecondary, lineHeight: 1.4 }}>
            Workspace, Agent Execution &amp; Diffs
            <br />
            (Google Auth &amp; Own Models)
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 8: CHECKLIST RECAP & OUTRO (270 frames / 9.0s)
 * ========================================================================== */
const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneFade(14);

  const pillars = [
    'Official Download Only',
    'Protect Credentials & Backups',
    'Review Every Diff & Plan',
    'Verify Real Build & Tests',
  ];

  const cues: SubtitleCue[] = [
    {
      start: 0,
      end: 135,
      text: 'Official site se download karein, backup rakhein, aur AI ke har change ko review karein.',
      highlight: 'review karein',
    },
    {
      start: 135,
      end: 270,
      text: 'Tutorial pasand aaya ho to Like, Subscribe aur Comment karein. Milte hain next video mein. Jai Hind!',
      highlight: 'Like, Subscribe aur Comment',
    },
  ];

  return (
    <AbsoluteFill style={{ opacity, padding: '68px 110px' }}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          paddingBottom: 60,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 58,
            fontWeight: 900,
            color: COLORS.textPrimary,
            textAlign: 'center',
          }}
        >
          Ready to Build with Antigravity + ChatGPT!
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%', maxWidth: 1240 }}>
          {pillars.map((item, i) => {
            const pIn = spring({
              frame: Math.max(0, frame - i * 10),
              fps,
              config: { damping: 16 },
            });
            return (
              <GlassCard
                key={item}
                accentColor={COLORS.emerald}
                style={{
                  padding: '22px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  opacity: pIn,
                  transform: `translateY(${interpolate(pIn, [0, 1], [24, 0])}px)`,
                }}
              >
                <span style={{ color: COLORS.emerald, fontSize: 28, fontWeight: 900 }}>✓</span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: COLORS.textPrimary }}>
                  {item}
                </span>
              </GlassCard>
            );
          })}
        </div>

        {/* Official Links & CTA */}
        <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
          {['👍 LIKE', '🔔 SUBSCRIBE', '💬 COMMENT IDEA'].map((cta, idx) => {
            const ctaIn = spring({
              frame: Math.max(0, frame - (120 + idx * 10)),
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={cta}
                style={{
                  padding: '14px 28px',
                  borderRadius: 999,
                  backgroundColor: idx === 1 ? COLORS.red : 'rgba(255,255,255,0.1)',
                  border: `1.5px solid ${idx === 1 ? COLORS.red : COLORS.surfaceBorder}`,
                  color: COLORS.textPrimary,
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  transform: `scale(${ctaIn})`,
                }}
              >
                {cta}
              </div>
            );
          })}
        </div>
      </div>

      <KineticSubtitles cues={cues} />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * MAIN COMPOSITION
 * ========================================================================== */
const SCENE_DURATIONS = [210, 420, 450, 420, 420, 390, 300, 270] as const;

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], CLAMP);

  let acc = 0;
  const transitionFrames = SCENE_DURATIONS.slice(0, -1).map((dur) => {
    acc += dur;
    return acc;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <AnimatedBackground />

      {/* Subtle SFX on transitions & key clicks (using verified files in public/) */}
      <Sequence from={0} durationInFrames={45}>
        <Audio src={staticFile('sfx_whoosh.wav')} volume={0.25} />
      </Sequence>
      {transitionFrames.map((startFrame) => (
        <Sequence key={startFrame} from={startFrame} durationInFrames={45}>
          <Audio src={staticFile('sfx_whoosh.wav')} volume={0.25} />
        </Sequence>
      ))}
      <Sequence from={210 + 185} durationInFrames={25}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={1080 + 248} durationInFrames={25}>
        <Audio src={staticFile('sfx_pop.wav')} volume={0.22} />
      </Sequence>

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[0]}>
          <Scene1Opening />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[1]}>
          <Scene2Download />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[2]}>
          <Scene3InstallSignIn />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[3]}>
          <Scene4ChatGPTBrief />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[4]}>
          <Scene5AgentPrompt />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[5]}>
          <Scene6ReviewBuild />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[6]}>
          <Scene7ConnectionClarified />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS[7]}>
          <Scene8Outro />
        </Series.Sequence>
      </Series>

      {/* Top Animated Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${progressPct}%`,
          height: 5,
          background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.cyan}, ${COLORS.chatgpt})`,
          zIndex: 60,
        }}
      />

      {/* Subtle Footer Credit */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          right: 36,
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 600,
          color: 'rgba(148, 163, 184, 0.65)',
          letterSpacing: 0.6,
          zIndex: 60,
        }}
      >
        Powered by NH Developer
      </div>
    </AbsoluteFill>
  );
};
