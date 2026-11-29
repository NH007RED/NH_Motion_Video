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
  obsidian: '#090D16',
  obsidianDeep: '#05080F',
  surface: 'rgba(15, 23, 42, 0.72)',
  surfaceBorder: 'rgba(255, 255, 255, 0.12)',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
} as const;

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

const useSceneOpacity = (durationOverride?: number, fadeFrames = 12): number => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const total = durationOverride ?? durationInFrames;
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], clamp);
  const fadeOut = interpolate(
    frame,
    [total - fadeFrames, total],
    [1, 0],
    clamp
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
  accentColor,
  tiltSeed = 0,
}) => {
  const frame = useCurrentFrame();
  const tiltX = Math.sin((frame + tiltSeed * 25) / 52) * 2.4;
  const tiltY = Math.cos((frame + tiltSeed * 19) / 64) * 3.2;
  const baseTransform = style?.transform ? `${style.transform} ` : '';

  return (
    <div
      style={{
        background:
          'linear-gradient(145deg, rgba(20, 29, 49, 0.84) 0%, rgba(10, 15, 28, 0.9) 100%)',
        border: `1px solid ${accentColor ? `${accentColor}55` : COLORS.surfaceBorder}`,
        borderRadius: 28,
        boxShadow: accentColor
          ? `0 24px 60px rgba(0, 0, 0, 0.55), 0 0 42px ${accentColor}22`
          : '0 24px 60px rgba(0, 0, 0, 0.55)',
        backdropFilter: 'blur(16px)',
        transformStyle: 'preserve-3d',
        ...style,
        transform: `${baseTransform}perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
      }}
    >
      {children}
    </div>
  );
};

interface NeonSweepTitleProps {
  text: string;
  style?: CSSProperties;
  accent?: string;
}

const NeonSweepTitle: React.FC<NeonSweepTitleProps> = ({
  text,
  style,
  accent = COLORS.blue,
}) => {
  const frame = useCurrentFrame();
  const sweepPos = interpolate(frame % 150, [0, 150], [-40, 140], clamp);

  return (
    <span
      style={{
        display: 'inline-block',
        backgroundImage: `linear-gradient(110deg, ${COLORS.textPrimary} ${sweepPos - 22}%, ${accent} ${sweepPos - 6}%, #FFFFFF ${sweepPos}%, ${accent} ${sweepPos + 6}%, ${COLORS.textPrimary} ${sweepPos + 22}%)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        filter: `drop-shadow(0 0 18px ${accent}44)`,
        ...style,
      }}
    >
      {text}
    </span>
  );
};

interface StepHeaderProps {
  step: string;
  title: string;
  subtitle: string;
  accent: string;
}

const StepHeader: React.FC<StepHeaderProps> = ({
  step,
  title,
  subtitle,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        transform: `translateY(${interpolate(enter, [0, 1], [-28, 0])}px)`,
        opacity: enter,
        marginBottom: 40,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 22px',
          borderRadius: 999,
          background: `${accent}1F`,
          border: `1px solid ${accent}77`,
          color: accent,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: accent,
            boxShadow: `0 0 12px ${accent}`,
          }}
        />
        {step}
      </div>
      <h2
        style={{
          margin: 0,
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: -1.2,
          color: COLORS.textPrimary,
          lineHeight: 1.08,
        }}
      >
        <NeonSweepTitle text={title} accent={accent} />
      </h2>
      <p
        style={{
          margin: '12px 0 0',
          fontSize: 28,
          color: COLORS.textSecondary,
          fontWeight: 500,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};

interface ArchLogoProps {
  size?: number;
}

const AntigravityArchLogo: React.FC<ArchLogoProps> = ({ size = 160 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="archGrad" x1="20" y1="140" x2="140" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={COLORS.blue} />
        <stop offset="35%" stopColor={COLORS.green} />
        <stop offset="70%" stopColor={COLORS.yellow} />
        <stop offset="100%" stopColor={COLORS.red} />
      </linearGradient>
    </defs>
    <rect
      x="10"
      y="10"
      width="140"
      height="140"
      rx="36"
      fill="rgba(15, 23, 42, 0.85)"
      stroke="url(#archGrad)"
      strokeWidth="4"
    />
    {/* Stylized Antigravity Arch A */}
    <path
      d="M80 28L36 126H58L80 74L102 126H124L80 28Z"
      fill="url(#archGrad)"
    />
    <path
      d="M58 98C68 90 92 90 102 98"
      stroke={COLORS.textPrimary}
      strokeWidth="7"
      strokeLinecap="round"
    />
    <circle cx="80" cy="48" r="6" fill={COLORS.textPrimary} />
  </svg>
);

const AmbientBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 75) * 45;
  const driftY = Math.cos(frame / 90) * 35;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, #111B33 0%, ${COLORS.obsidian} 58%, ${COLORS.obsidianDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          opacity: 0.65,
        }}
      />
      {/* Google 4-color ambient glows */}
      <div
        style={{
          position: 'absolute',
          top: -180 + driftY,
          left: -140 + driftX,
          width: 620,
          height: 620,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.blue}2E 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -120 - driftY,
          right: -140 - driftX,
          width: 580,
          height: 580,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.red}24 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -200 + driftY,
          left: 340 - driftX,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.green}22 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -180 - driftY,
          right: 260 + driftX,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.yellow}1F 0%, transparent 70%)`,
        }}
      />
      {/* Animated Floating Star Particles */}
      {Array.from({ length: 36 }).map((_, idx) => {
        const seed = idx + 1;
        const baseX = ((seed * 197) % 1840) + 40;
        const baseY = ((seed * 313) % 1020) + 30;
        const size = (seed % 3) * 2 + 2.5;
        const speed = 0.35 + (seed % 5) * 0.14;
        const yPos = ((baseY - frame * speed) % 1120 + 1120) % 1120 - 20;
        const xPos = baseX + Math.sin(frame / (42 + (seed % 20)) + seed) * 18;
        const twinkle = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(frame / (16 + (seed % 14)) + seed * 1.7));
        const palette = [COLORS.blue, '#BAE6FD', COLORS.yellow, COLORS.green, '#FFFFFF'];
        const color = palette[seed % palette.length];

        return (
          <div
            key={seed}
            style={{
              position: 'absolute',
              left: xPos,
              top: yPos,
              width: size,
              height: size,
              borderRadius: '50%',
              background: color,
              opacity: twinkle,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1 (0–8s, 240 frames): Hook & Intro                                   */
/* -------------------------------------------------------------------------- */
const Scene1HookIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const opacity = useSceneOpacity(durationInFrames, 14);

  const logoSlam = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 11, stiffness: 180, mass: 0.9 },
  });
  const titleSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const subSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const pillSpring = spring({
    frame: Math.max(0, frame - 62),
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  const ring1Rot = interpolate(frame, [0, durationInFrames], [0, 260]);
  const ring2Rot = interpolate(frame, [0, durationInFrames], [0, -340]);
  const ring3Rot = interpolate(frame, [0, durationInFrames], [0, 185]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        padding: 96,
      }}
    >
      {/* Glowing Orbital Rings + Satellites */}
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          borderRadius: '50%',
          border: `2px solid ${COLORS.blue}33`,
          borderTopColor: COLORS.blue,
          borderRightColor: COLORS.green,
          boxShadow: `0 0 60px ${COLORS.blue}22`,
          transform: `rotate(${ring1Rot}deg) scale(${interpolate(logoSlam, [0, 1], [0.7, 1])})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -8,
            left: '50%',
            width: 16,
            height: 16,
            marginLeft: -8,
            borderRadius: '50%',
            background: COLORS.blue,
            boxShadow: `0 0 22px ${COLORS.blue}`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: `2px dashed ${COLORS.yellow}44`,
          borderBottomColor: COLORS.red,
          transform: `rotate(${ring2Rot}deg) scale(${interpolate(logoSlam, [0, 1], [0.65, 1])})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: -7,
            left: '50%',
            width: 14,
            height: 14,
            marginLeft: -7,
            borderRadius: '50%',
            background: COLORS.red,
            boxShadow: `0 0 20px ${COLORS.red}`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          width: 430,
          height: 430,
          borderRadius: '50%',
          border: `2px solid ${COLORS.red}33`,
          borderLeftColor: COLORS.yellow,
          transform: `rotate(${ring3Rot}deg)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -7,
            top: '50%',
            width: 14,
            height: 14,
            marginTop: -7,
            borderRadius: '50%',
            background: COLORS.yellow,
            boxShadow: `0 0 20px ${COLORS.yellow}`,
          }}
        />
      </div>

      {/* Arch A Logo Slam */}
      <div
        style={{
          transform: `scale(${interpolate(logoSlam, [0, 1], [2.1, 1])})`,
          opacity: interpolate(logoSlam, [0, 0.4, 1], [0, 1, 1], clamp),
          marginBottom: 34,
          filter: `drop-shadow(0 0 36px ${COLORS.blue}66)`,
        }}
      >
        <AntigravityArchLogo size={164} />
      </div>

      {/* Main Title */}
      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${interpolate(titleSpring, [0, 1], [36, 0])}px) scale(${interpolate(
            titleSpring,
            [0, 1],
            [0.92, 1]
          )})`,
          opacity: titleSpring,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 92,
            fontWeight: 900,
            letterSpacing: -1.5,
            lineHeight: 1.05,
          }}
        >
          <NeonSweepTitle text="NH ANTIGRAVITY LINUX OS" accent={COLORS.blue} />
        </h1>
      </div>

      {/* Subtitle */}
      <p
        style={{
          margin: '22px 0 0',
          fontSize: 40,
          fontWeight: 700,
          color: COLORS.textPrimary,
          textAlign: 'center',
          transform: `translateY(${interpolate(subSpring, [0, 1], [28, 0])}px)`,
          opacity: subSpring,
        }}
      >
        Phone Par Pro Motion Graphics Video —{' '}
        <span style={{ color: COLORS.green }}>100% Free</span>
      </p>

      {/* Google 4-Color Accent Pill */}
      <div
        style={{
          marginTop: 34,
          padding: '14px 32px',
          borderRadius: 999,
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontSize: 24,
          fontWeight: 600,
          color: COLORS.textSecondary,
          transform: `translateY(${interpolate(pillSpring, [0, 1], [24, 0])}px)`,
          opacity: pillSpring,
        }}
      >
        <span style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS.blue }} />
        <span style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS.red }} />
        <span style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS.yellow }} />
        <span style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS.green }} />
        <span style={{ marginLeft: 6, color: COLORS.textPrimary }}>
          Full HD 1080p Tutorial • Android → Cloud MP4
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2 (8–18s, 300 frames): Step 1 — Linux Desktop & Skills               */
/* -------------------------------------------------------------------------- */
const VIDEO_SKILLS = [
  { name: 'FFmpeg Pro Editor', color: COLORS.blue },
  { name: 'Reels Auto-Editor', color: COLORS.red },
  { name: 'Dead-Air Cutter', color: COLORS.yellow },
  { name: 'Color & Audio Grade', color: COLORS.green },
  { name: 'Chat-to-MP4 Director', color: COLORS.blue },
  { name: 'Kinetic Captions', color: COLORS.red },
  { name: 'Motion Overlay', color: COLORS.yellow },
  { name: 'YT Long-to-Shorts', color: COLORS.green },
  { name: 'Remotion Architect', color: COLORS.blue },
  { name: 'Scene Motion Designer', color: COLORS.red },
];

const Scene2LinuxDesktop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(undefined, 12);

  const windowSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const ffmpegSpring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        padding: '64px 96px 96px',
      }}
    >
      <StepHeader
        step="Step 01"
        title="Linux Desktop & Built-in Video Skills"
        subtitle="Phone par full Ubuntu ARM64 environment — pre-loaded & ready"
        accent={COLORS.blue}
      />

      {/* Animated Linux Desktop Mockup Card */}
      <GlassCard
        accentColor={COLORS.blue}
        style={{
          width: 1520,
          padding: 0,
          overflow: 'hidden',
          transform: `translateY(${interpolate(windowSpring, [0, 1], [45, 0])}px) scale(${interpolate(
            windowSpring,
            [0, 1],
            [0.95, 1]
          )})`,
          opacity: windowSpring,
        }}
      >
        {/* Linux Window Titlebar */}
        <div
          style={{
            height: 58,
            background: 'rgba(15, 23, 42, 0.95)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 26px',
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: COLORS.red }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: COLORS.yellow }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: COLORS.green }} />
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              color: COLORS.textSecondary,
            }}
          >
            nh-antigravity-os — ~/NH_Motion_Video
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.green,
            }}
          >
            ● LINUX READY
          </div>
        </div>

        {/* Desktop Content */}
        <div style={{ padding: 38, display: 'flex', flexDirection: 'column', gap: 30 }}>
          {/* 1-Tap FFmpeg 8.1.3 Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px 32px',
              borderRadius: 20,
              background: `linear-gradient(90deg, ${COLORS.green}22 0%, ${COLORS.blue}1A 100%)`,
              border: `1px solid ${COLORS.green}66`,
              transform: `scale(${interpolate(ffmpegSpring, [0, 1], [0.92, 1])})`,
              opacity: ffmpegSpring,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: COLORS.green,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  fontWeight: 900,
                  color: '#051B0D',
                }}
              >
                ▶
              </div>
              <div>
                <div style={{ fontSize: 34, fontWeight: 900, color: COLORS.textPrimary }}>
                  1-Tap FFmpeg 8.1.3
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: COLORS.textSecondary, marginTop: 4 }}>
                  $ ffmpeg -version → 8.1.3-arm64-neon [x264 • aac • libass]
                </div>
              </div>
            </div>
            <div
              style={{
                padding: '10px 24px',
                borderRadius: 999,
                background: COLORS.green,
                color: '#041A0C',
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              INSTALLED
            </div>
          </div>

          {/* 10 Trending Video Skills Grid */}
          <div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.yellow,
                marginBottom: 18,
                letterSpacing: 0.5,
              }}
            >
              ✦ 10 Trending Video Skills Active:
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: 16,
              }}
            >
              {VIDEO_SKILLS.map((skill, idx) => {
                const badgeSpring = spring({
                  frame: Math.max(0, frame - (44 + idx * 10)),
                  fps,
                  config: { damping: 13, stiffness: 170 },
                });
                return (
                  <div
                    key={skill.name}
                    style={{
                      padding: '18px 16px',
                      borderRadius: 16,
                      background: 'rgba(15, 23, 42, 0.86)',
                      border: `1px solid ${skill.color}66`,
                      boxShadow: `0 6px 20px ${skill.color}18`,
                      transform: `scale(${interpolate(badgeSpring, [0, 1], [0.65, 1])}) translateY(${interpolate(
                        badgeSpring,
                        [0, 1],
                        [20, 0]
                      )}px)`,
                      opacity: badgeSpring,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: skill.color,
                        }}
                      />
                      <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.textSecondary }}>
                        SKILL #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1.2 }}>
                      {skill.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </GlassCard>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3 (18–28s, 300 frames): Step 2 — AI Script & Code                    */
/* -------------------------------------------------------------------------- */
const CODE_LINES = [
  'export const MainVideo: React.FC = () => {',
  '  const frame = useCurrentFrame();',
  '  const { fps } = useVideoConfig();',
  '  const pop = spring({ frame, fps });',
  '  return (',
  '    <Series>',
  '      <Series.Sequence durationInFrames={240}>',
  '        <Scene1HookIntro scale={pop} />',
  '      </Series.Sequence>',
  '    </Series>',
  '  );',
  '};',
];

const Scene3AiScriptCode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(undefined, 12);

  const cardSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const promptSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const aiReplySpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const visibleLines = Math.floor(
    interpolate(frame, [60, 220], [0, CODE_LINES.length], clamp)
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        padding: '64px 96px 96px',
      }}
    >
      <StepHeader
        step="Step 02"
        title="Paste Script → AI Writes Remotion Video Code"
        subtitle="Zero manual keyframing — deterministic React & TypeScript animations"
        accent={COLORS.yellow}
      />

      <GlassCard
        accentColor={COLORS.yellow}
        style={{
          width: 1560,
          height: 540,
          display: 'grid',
          gridTemplateColumns: '1fr 1.15fr',
          overflow: 'hidden',
          transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0])}px)`,
          opacity: cardSpring,
        }}
      >
        {/* Left Pane: AI Chat */}
        <div
          style={{
            padding: 36,
            borderRight: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'rgba(15, 23, 42, 0.55)',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.textPrimary,
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: COLORS.yellow,
                }}
              />
              Antigravity AI Agent
            </div>

            {/* User Prompt Bubble */}
            <div
              style={{
                padding: '20px 24px',
                borderRadius: 20,
                background: `${COLORS.blue}29`,
                border: `1px solid ${COLORS.blue}66`,
                marginBottom: 22,
                transform: `translateX(${interpolate(promptSpring, [0, 1], [-30, 0])}px)`,
                opacity: promptSpring,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.blue, marginBottom: 6 }}>
                USER SCRIPT
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1.35 }}>
                “60-sec 1080p tutorial video banao: NH Antigravity Linux OS se Phone par video kaise banaye”
              </div>
            </div>

            {/* AI Reply Bubble */}
            <div
              style={{
                padding: '20px 24px',
                borderRadius: 20,
                background: `${COLORS.green}1F`,
                border: `1px solid ${COLORS.green}66`,
                transform: `translateX(${interpolate(aiReplySpring, [0, 1], [-30, 0])}px)`,
                opacity: aiReplySpring,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.green, marginBottom: 6 }}>
                AI ARCHITECT
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, color: COLORS.textPrimary, lineHeight: 1.4 }}>
                ✓ 6 Scenes planned with &lt;Series&gt;
                <br />✓ spring() &amp; interpolate() motion ready
                <br />✓ Writing src/MainVideo.tsx...
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '14px 20px',
              borderRadius: 14,
              background: 'rgba(255,255,255,0.05)',
              fontSize: 20,
              fontWeight: 700,
              color: COLORS.yellow,
              textAlign: 'center',
            }}
          >
            Paste Script → AI Writes Remotion React Video Code
          </div>
        </div>

        {/* Right Pane: Code Editor */}
        <div
          style={{
            padding: 36,
            background: '#060A12',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 22,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: COLORS.blue, fontWeight: 700 }}>
              src/MainVideo.tsx
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: COLORS.green }}>
              TSX • 1920×1080 @ 30fps
            </span>
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: 22, lineHeight: 1.55 }}>
            {CODE_LINES.map((line, idx) => {
              const shown = idx < visibleLines;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: 18,
                    opacity: shown ? 1 : 0.08,
                    color:
                      line.includes('Series') || line.includes('Scene1')
                        ? COLORS.yellow
                        : line.includes('spring') || line.includes('useCurrentFrame')
                        ? COLORS.blue
                        : COLORS.textPrimary,
                  }}
                >
                  <span style={{ color: '#475569', width: 28, textAlign: 'right' }}>
                    {idx + 1}
                  </span>
                  <span>{line}</span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4 (28–38s, 300 frames): Step 3 — 1-Tap Cloud Render                  */
/* -------------------------------------------------------------------------- */
const Scene4CloudRender: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(undefined, 12);

  const n1 = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14, stiffness: 130 } });
  const n2 = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 14, stiffness: 130 } });
  const n3 = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 14, stiffness: 130 } });

  // Traveling glowing pulse looping smoothly across the pipeline
  const pulseCycle = (frame % 110) / 110;
  const pulseX = interpolate(pulseCycle, [0, 1], [0, 100], clamp);
  const renderPct = Math.round(interpolate(frame, [45, 255], [0, 100], clamp));

  const nodes = [
    {
      title: 'Phone Workspace',
      sub: 'Edit & Push Code',
      tag: 'ANDROID',
      color: COLORS.blue,
      anim: n1,
      icon: '📱',
    },
    {
      title: 'GitHub Actions Ubuntu Server',
      sub: `Rendering MP4 (${renderPct}%)`,
      tag: 'CLOUD RUNNER',
      color: COLORS.yellow,
      anim: n2,
      icon: '⚙️',
    },
    {
      title: '1080p MP4',
      sub: 'Full HD Download Ready',
      tag: 'H.264 • 30FPS',
      color: COLORS.green,
      anim: n3,
      icon: '🎬',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        padding: '64px 96px 96px',
      }}
    >
      <StepHeader
        step="Step 03"
        title="1-Tap Cloud Render Pipeline"
        subtitle="Zero phone overheating — heavy Remotion render runs on GitHub Ubuntu servers"
        accent={COLORS.red}
      />

      {/* Pipeline Container */}
      <div
        style={{
          position: 'relative',
          width: 1620,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 28,
        }}
      >
        {/* Connecting Track behind cards */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 180,
            right: 180,
            height: 12,
            transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 999,
            overflow: 'hidden',
            boxShadow: `0 0 24px ${COLORS.blue}33`,
          }}
        >
          {/* Persistent subtle pipeline beam */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(90deg, ${COLORS.blue}44, ${COLORS.yellow}44, ${COLORS.green}44)`,
            }}
          />
          {/* Traveling glowing pulse */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${pulseX - 18}%`,
              width: '26%',
              borderRadius: 999,
              background: `linear-gradient(90deg, transparent, ${COLORS.blue}, #FFFFFF, ${COLORS.yellow}, ${COLORS.green}, transparent)`,
              boxShadow: `0 0 34px ${COLORS.blue}, 0 0 18px #FFFFFF`,
            }}
          />
        </div>

        {nodes.map((node, idx) => (
          <React.Fragment key={node.title}>
            <GlassCard
              accentColor={node.color}
              style={{
                width: 440,
                padding: '40px 32px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                zIndex: 2,
                transform: `translateY(${interpolate(node.anim, [0, 1], [40, 0])}px) scale(${interpolate(
                  node.anim,
                  [0, 1],
                  [0.88, 1]
                )})`,
                opacity: node.anim,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 26,
                  background: `${node.color}22`,
                  border: `2px solid ${node.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 44,
                  marginBottom: 24,
                  boxShadow: `0 0 32px ${node.color}44`,
                }}
              >
                {node.icon}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                  color: node.color,
                  marginBottom: 10,
                }}
              >
                {node.tag}
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: COLORS.textPrimary,
                  lineHeight: 1.2,
                  marginBottom: 12,
                }}
              >
                {node.title}
              </div>
              <div
                style={{
                  fontSize: 22,
                  color: COLORS.textSecondary,
                  fontWeight: 600,
                }}
              >
                {node.sub}
              </div>
            </GlassCard>

            {idx < 2 && (
              <div
                style={{
                  zIndex: 3,
                  fontSize: 40,
                  fontWeight: 900,
                  color: COLORS.textPrimary,
                  background: COLORS.obsidian,
                  padding: '6px 14px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                ──▶
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5 (38–50s, 360 frames): Step 4 — Features Showcase                   */
/* -------------------------------------------------------------------------- */
const KPI_CARDS = [
  {
    value: '16:9 & 9:16',
    label: 'YouTube, Reels & Shorts Ready',
    detail: 'Switch aspect ratio in 1 line',
    color: COLORS.blue,
  },
  {
    value: '30 / 60 FPS',
    label: 'Silky Smooth Motion Physics',
    detail: 'Deterministic spring() & interpolate()',
    color: COLORS.red,
  },
  {
    value: 'Up to 10 Min Full HD',
    label: '1920×1080 Crisp MP4 Output',
    detail: 'Broadcast H.264 + AAC Audio',
    color: COLORS.yellow,
  },
  {
    value: 'Zero PC Needed',
    label: '100% Built & Rendered From Phone',
    detail: 'NH Antigravity Linux OS + Cloud',
    color: COLORS.green,
  },
];

const Scene5FeaturesShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(undefined, 12);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        padding: '64px 96px 96px',
      }}
    >
      <StepHeader
        step="Step 04"
        title="Pro Studio Capabilities"
        subtitle="Everything you need to produce viral motion-graphics videos"
        accent={COLORS.green}
      />

      <div
        style={{
          width: 1520,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
        }}
      >
        {KPI_CARDS.map((kpi, idx) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - (14 + idx * 14)),
            fps,
            config: { damping: 14, stiffness: 135 },
          });
          const floatY = Math.sin((frame + idx * 20) / 28) * 5;

          return (
            <GlassCard
              key={kpi.value}
              accentColor={kpi.color}
              style={{
                padding: '40px 44px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transform: `translateY(${
                  interpolate(cardSpring, [0, 1], [44, 0]) + floatY
                }px) scale(${interpolate(cardSpring, [0, 1], [0.9, 1])})`,
                opacity: cardSpring,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 8,
                  borderRadius: 999,
                  background: kpi.color,
                  boxShadow: `0 0 18px ${kpi.color}`,
                  marginBottom: 20,
                }}
              />
              <div
                style={{
                  fontSize: 54,
                  fontWeight: 900,
                  color: COLORS.textPrimary,
                  letterSpacing: -1,
                  lineHeight: 1.1,
                }}
              >
                {kpi.value}
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: kpi.color,
                  marginTop: 12,
                }}
              >
                {kpi.label}
              </div>
              <div
                style={{
                  fontSize: 22,
                  color: COLORS.textSecondary,
                  marginTop: 8,
                }}
              >
                {kpi.detail}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 6 (50–60s, 300 frames): Outro                                        */
/* -------------------------------------------------------------------------- */
const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Clean zoom-out finale + smooth fade-out at the end
  const zoomOut = interpolate(frame, [0, durationInFrames], [1.08, 0.92], clamp);
  const fadeIn = interpolate(frame, [0, 16], [0, 1], clamp);
  const fadeOut = interpolate(frame, [durationInFrames - 40, durationInFrames], [1, 0], clamp);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: Math.min(fadeIn, fadeOut),
        padding: 96,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${zoomOut * interpolate(enter, [0, 1], [0.9, 1])})`,
        }}
      >
        <div style={{ marginBottom: 30, filter: `drop-shadow(0 0 32px ${COLORS.blue}55)` }}>
          <AntigravityArchLogo size={140} />
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 78,
            fontWeight: 900,
            color: COLORS.textPrimary,
            letterSpacing: -1.5,
          }}
        >
          <NeonSweepTitle text="Start Creating From Your Phone" accent={COLORS.blue} />
        </h2>

        <div
          style={{
            marginTop: 30,
            padding: '18px 44px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontSize: 36,
            fontWeight: 800,
            color: COLORS.textPrimary,
            boxShadow: `0 16px 48px rgba(0, 0, 0, 0.55)`,
          }}
        >
          Subscribe • Powered by{' '}
          <span style={{ color: COLORS.blue }}>NH Developer</span>
        </div>

        {/* Google 4-color bar */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 34,
          }}
        >
          {[COLORS.blue, COLORS.red, COLORS.yellow, COLORS.green].map((c) => (
            <div
              key={c}
              style={{
                width: 64,
                height: 8,
                borderRadius: 999,
                background: c,
                boxShadow: `0 0 16px ${c}`,
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* KARAOKE-STYLE KINETIC SUBTITLES                                            */
/* -------------------------------------------------------------------------- */
interface SubtitleCue {
  startFrame: number;
  endFrame: number;
  words: string[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Scene 1 (0–480f, 0–16s): Hook & Intro
  {
    startFrame: 6,
    endFrame: 70,
    words: ['NH', 'Antigravity', 'Linux', 'OS!'],
  },
  {
    startFrame: 75,
    endFrame: 255,
    words: ['Ab', 'apne', 'Android', 'phone', 'par', 'pro', 'motion', 'graphics', 'video', 'banao'],
  },
  {
    startFrame: 260,
    endFrame: 465,
    words: ['100%', 'Free,', 'zero', 'PC', 'needed', '—', 'seedha', 'Full', 'HD', '1080p', 'output!'],
  },
  // Scene 2 (480–915f, 16–30.5s): Step 01 Linux Desktop & Skills
  {
    startFrame: 498,
    endFrame: 690,
    words: ['Step', '1:', 'NH', 'Antigravity', 'Linux', 'Desktop', 'aur', 'Video', 'Skills', 'ready', 'hain'],
  },
  {
    startFrame: 695,
    endFrame: 902,
    words: ['Remotion,', 'FFmpeg,', 'Subtitles', 'aur', 'Motion', 'Design', 'sab', 'built-in!'],
  },
  // Scene 3 (915–1470f, 30.5–49s): Step 02 AI Script & Remotion Code
  {
    startFrame: 932,
    endFrame: 1190,
    words: ['Step', '2:', 'Bas', 'ek', 'prompt', 'likho', 'aur', 'AI', 'Remotion', 'code', 'generate', 'karega'],
  },
  {
    startFrame: 1195,
    endFrame: 1455,
    words: ['Deterministic', 'React', 'animations,', 'spring', 'physics', 'aur', 'audio', 'sync!'],
  },
  // Scene 4 (1470–1980f, 49–66s): Step 03 1-Tap Cloud Render
  {
    startFrame: 1485,
    endFrame: 1730,
    words: ['Step', '3:', 'Phone', 'workspace', 'se', 'GitHub', 'Actions', 'Ubuntu', 'server', 'par', 'push', 'karo'],
  },
  {
    startFrame: 1735,
    endFrame: 1968,
    words: ['Zero', 'phone', 'overheating', '—', '1-tap', 'cloud', 'render', 'se', '1080p', 'MP4', 'ready!'],
  },
  // Scene 5 (1980–2355f, 66–78.5s): Features Showcase
  {
    startFrame: 1995,
    endFrame: 2170,
    words: ['100%', 'Free', 'cloud', 'rendering,', '60fps', 'smooth', 'studio', 'quality'],
  },
  {
    startFrame: 2175,
    endFrame: 2342,
    words: ['Pro', 'color', 'grading,', 'SFX', 'aur', 'kinetic', 'captions', 'ke', 'saath!'],
  },
  // Scene 6 (2355–2681f, 78.5–89.37s): Outro
  {
    startFrame: 2375,
    endFrame: 2530,
    words: ['Start', 'creating', 'pro', 'videos', 'directly', 'from', 'your', 'phone!'],
  },
  {
    startFrame: 2535,
    endFrame: 2655,
    words: ['Subscribe', 'karo', '—', 'Powered', 'by', 'NH', 'Developer!'],
  },
];

const KineticSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.startFrame && frame <= cue.endFrame
  );

  if (!activeCue) {
    return null;
  }

  const totalCueFrames = Math.max(1, activeCue.endFrame - activeCue.startFrame);
  const progress = interpolate(
    frame,
    [activeCue.startFrame, activeCue.endFrame],
    [0, activeCue.words.length],
    clamp
  );
  const fadeIn = interpolate(
    frame,
    [activeCue.startFrame, activeCue.startFrame + 6],
    [0, 1],
    clamp
  );
  const fadeOut = interpolate(
    frame,
    [activeCue.endFrame - 6, activeCue.endFrame],
    [1, 0],
    clamp
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const popY = interpolate(
    Math.min(1, (frame - activeCue.startFrame) / Math.min(8, totalCueFrames)),
    [0, 1],
    [12, 0],
    clamp
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 72,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${popY}px)`,
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 12px',
          maxWidth: 1420,
          padding: '14px 32px',
          borderRadius: 20,
          background: 'rgba(5, 8, 15, 0.84)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {activeCue.words.map((word, idx) => {
          const isCurrent = Math.floor(progress) === idx;
          const isSpoken = idx < Math.floor(progress);
          return (
            <span
              key={`${activeCue.startFrame}-${idx}`}
              style={{
                fontSize: 34,
                fontWeight: 800,
                fontFamily: FONT_SANS,
                letterSpacing: -0.3,
                color: isCurrent
                  ? COLORS.yellow
                  : isSpoken
                  ? COLORS.textPrimary
                  : 'rgba(148, 163, 184, 0.85)',
                transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                textShadow: isCurrent
                  ? `0 0 18px ${COLORS.yellow}88, 0 2px 8px rgba(0,0,0,0.9)`
                  : '0 2px 8px rgba(0,0,0,0.9)',
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PERSISTENT BOTTOM PROGRESS BAR                                             */
/* -------------------------------------------------------------------------- */
const BottomProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], clamp);
  const currentSec = Math.floor(frame / fps);
  const totalSec = Math.floor(durationInFrames / fps);
  const fmt = (s: number): string =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          fontWeight: 600,
          color: COLORS.textSecondary,
          fontFamily: FONT_SANS,
          zIndex: 25,
        }}
      >
        <span>NH Antigravity Linux OS • Full HD Tutorial</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontFamily: FONT_MONO }}>
            {fmt(currentSec)} / {fmt(totalSec)} • {Math.round(progress)}%
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 999,
              background: 'rgba(15, 23, 42, 0.82)',
              border: '1px solid rgba(66, 133, 244, 0.4)',
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.textPrimary,
              letterSpacing: 0.4,
            }}
          >
            Powered by <span style={{ color: COLORS.blue }}>NH Developer</span>
          </span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(255, 255, 255, 0.08)',
          zIndex: 25,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.red}, ${COLORS.yellow}, ${COLORS.green})`,
            boxShadow: `0 0 16px ${COLORS.blue}88`,
          }}
        />
      </div>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* MAIN COMPOSITION                                                           */
/* -------------------------------------------------------------------------- */
const WHOOSH_FRAMES = [472, 907, 1462, 1972, 2347];
const POP_FRAMES = [
  6,
  62,
  495,
  540,
  930,
  990,
  1482,
  1506,
  1530,
  1992,
  2010,
  2028,
  2375,
];

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_SANS,
        color: COLORS.textPrimary,
        backgroundColor: COLORS.obsidian,
      }}
    >
      {/* Master Voiceover */}
      <Audio src={staticFile('voiceover.mp3')} volume={1.0} />

      {/* Scene Transition Whooshes */}
      {WHOOSH_FRAMES.map((from) => (
        <Sequence key={`whoosh-${from}`} from={from} durationInFrames={15}>
          <Audio src={staticFile('sfx_whoosh.wav')} volume={0.35} />
        </Sequence>
      ))}

      {/* Card & Badge Entrance Pops */}
      {POP_FRAMES.map((from) => (
        <Sequence key={`pop-${from}`} from={from} durationInFrames={10}>
          <Audio src={staticFile('sfx_pop.wav')} volume={0.28} />
        </Sequence>
      ))}

      <AmbientBackground />

      <Series>
        {/* Scene 1: 0–16s (480 frames) */}
        <Series.Sequence durationInFrames={480}>
          <Scene1HookIntro />
        </Series.Sequence>

        {/* Scene 2: 16–30.5s (435 frames) */}
        <Series.Sequence durationInFrames={435}>
          <Scene2LinuxDesktop />
        </Series.Sequence>

        {/* Scene 3: 30.5–49s (555 frames) */}
        <Series.Sequence durationInFrames={555}>
          <Scene3AiScriptCode />
        </Series.Sequence>

        {/* Scene 4: 49–66s (510 frames) */}
        <Series.Sequence durationInFrames={510}>
          <Scene4CloudRender />
        </Series.Sequence>

        {/* Scene 5: 66–78.5s (375 frames) */}
        <Series.Sequence durationInFrames={375}>
          <Scene5FeaturesShowcase />
        </Series.Sequence>

        {/* Scene 6: 78.5–89.37s (326 frames) */}
        <Series.Sequence durationInFrames={326}>
          <Scene6Outro />
        </Series.Sequence>
      </Series>

      <KineticSubtitles />
      <BottomProgressBar />
    </AbsoluteFill>
  );
};
