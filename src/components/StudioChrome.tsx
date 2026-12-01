import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const FONT_FAMILY =
  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export interface SubtitleCue {
  text: string;
}

export const WhiteGridBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const sweepX = interpolate(frame % 240, [0, 240], [-30, 130]);

  const spheres = [
    {
      x: 72,
      y: 120,
      size: 130,
      gradient: 'radial-gradient(circle at 32% 28%, #93C5FD 0%, #3B82F6 45%, #1D4ED8 100%)',
      phase: 0,
      blur: 0,
      opacity: 0.92,
    },
    {
      x: 1740,
      y: 110,
      size: 150,
      gradient: 'radial-gradient(circle at 30% 28%, #FEF08A 0%, #FBBF24 50%, #D97706 100%)',
      phase: 1.4,
      blur: 0,
      opacity: 0.9,
    },
    {
      x: 110,
      y: 830,
      size: 165,
      gradient: 'radial-gradient(circle at 32% 30%, #FDE68A 0%, #F59E0B 55%, #B45309 100%)',
      phase: 2.3,
      blur: 1,
      opacity: 0.84,
    },
    {
      x: 1750,
      y: 810,
      size: 145,
      gradient: 'radial-gradient(circle at 32% 28%, #60A5FA 0%, #2563EB 52%, #1E3A8A 100%)',
      phase: 0.8,
      blur: 0,
      opacity: 0.9,
    },
    {
      x: 920,
      y: 68,
      size: 74,
      gradient: 'radial-gradient(circle at 35% 30%, #BFDBFE 0%, #3B82F6 60%, #1D4ED8 100%)',
      phase: 3.1,
      blur: 3,
      opacity: 0.45,
    },
  ];

  const particles = Array.from({ length: 14 }, (_, i) => {
    const baseX = (i * 147 + 80) % 1840;
    const baseY = (i * 211 + 110) % 980;
    const floatY = Math.sin(frame / 36 + i * 0.9) * 18;
    const floatX = Math.cos(frame / 44 + i * 0.7) * 12;
    return { x: baseX + floatX, y: baseY + floatY, size: 5 + (i % 4) * 2, isBlue: i % 2 === 0 };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        backgroundImage:
          'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        overflow: 'hidden',
      }}
    >
      {/* Subtle studio light sweep */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 65% 55% at ${sweepX}% 28%, rgba(37, 99, 235, 0.08) 0%, rgba(249, 115, 22, 0.04) 45%, transparent 75%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Floating ambient particles */}
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.isBlue ? 'rgba(37, 99, 235, 0.18)' : 'rgba(249, 115, 22, 0.18)',
          }}
        />
      ))}

      {/* Glossy 3D Spheres */}
      {spheres.map((s, idx) => {
        const yOffset = Math.sin(frame / 28 + s.phase) * 14;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: s.x,
              top: s.y + yOffset,
              width: s.size,
              height: s.size,
              borderRadius: '50%',
              background: s.gradient,
              opacity: s.opacity,
              filter: s.blur ? `blur(${s.blur}px)` : undefined,
              boxShadow:
                '0 22px 44px rgba(15, 23, 42, 0.16), inset -8px -12px 24px rgba(15, 23, 42, 0.18)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const TopHeaderPill: React.FC<{
  stepLabel: string;
  accent?: 'blue' | 'orange';
}> = ({ stepLabel, accent = 'blue' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 15, stiffness: 140 } });

  const pillBg =
    accent === 'blue'
      ? 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)'
      : 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 34,
        left: '50%',
        transform: `translateX(-50%) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '10px 14px 10px 22px',
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)',
        zIndex: 30,
      }}
    >
      <span
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 20,
          fontWeight: 800,
          color: '#0F172A',
          letterSpacing: -0.3,
        }}
      >
        <span style={{ color: '#2563EB', marginRight: 6 }}>&lt;&gt;</span>
        NH Developer Tutorial
      </span>
      <div
        style={{
          padding: '6px 16px',
          borderRadius: 999,
          background: pillBg,
          color: '#FFFFFF',
          fontFamily: FONT_FAMILY,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: 1.1,
          boxShadow: '0 6px 16px rgba(37, 99, 235, 0.25)',
        }}
      >
        {stepLabel}
      </div>
    </div>
  );
};

export const KineticHeadline: React.FC<{
  prefix: string;
  highlight: string;
  accent?: 'blue' | 'orange';
  subtitle?: string;
  delay?: number;
}> = ({ prefix, highlight, accent = 'blue', subtitle, delay = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14, stiffness: 130 } });

  const gradient =
    accent === 'blue'
      ? 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)'
      : 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)';

  const focusBlur = interpolate(s, [0, 1], [12, 0], { extrapolateRight: 'clamp' });
  const focusScale = interpolate(s, [0, 1], [1.06, 1]);

  return (
    <div
      style={{
        textAlign: 'center',
        transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px) scale(${focusScale})`,
        filter: `blur(${focusBlur}px)`,
        opacity: s,
      }}
    >
      <h1
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.1,
          margin: 0,
          color: '#0F172A',
          letterSpacing: -1.4,
        }}
      >
        {prefix}{' '}
        <span
          style={{
            background: gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {highlight}
        </span>
      </h1>
      {subtitle ? (
        <p
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 25,
            fontWeight: 600,
            color: '#475569',
            marginTop: 10,
            marginBottom: 0,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};

export const StrikeMyth: React.FC<{
  myth: string;
  truth: string;
  startFrame?: number;
}> = ({ myth, truth, startFrame = 45 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const strikeProgress = interpolate(frame, [startFrame, startFrame + 16], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const truthSpring = spring({
    frame: Math.max(0, frame - (startFrame + 10)),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 18,
        padding: '12px 24px',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        boxShadow: '0 10px 28px rgba(15, 23, 42, 0.06)',
        fontFamily: FONT_FAMILY,
        fontSize: 22,
        fontWeight: 700,
      }}
    >
      <span style={{ position: 'relative', color: '#64748B' }}>
        {myth}
        <span
          style={{
            position: 'absolute',
            left: -4,
            top: '50%',
            height: 4,
            width: `${strikeProgress}%`,
            backgroundColor: '#EF4444',
            borderRadius: 2,
            transform: 'translateY(-50%)',
          }}
        />
      </span>
      <span style={{ color: '#94A3B8' }}>→</span>
      <span
        style={{
          color: '#16A34A',
          opacity: truthSpring,
          transform: `scale(${interpolate(truthSpring, [0, 1], [0.85, 1])})`,
          display: 'inline-block',
        }}
      >
        ✓ {truth}
      </span>
    </div>
  );
};

export const UiCard: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  padding?: number;
  delay?: number;
  tiltDeg?: number;
  style?: React.CSSProperties;
}> = ({ children, width = 920, padding = 32, delay = 8, tiltDeg = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  return (
    <div
      style={{
        width,
        padding,
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)',
        transform: `perspective(1200px) rotateY(${tiltDeg}deg) translateY(${interpolate(
          enter,
          [0, 1],
          [34, 0]
        )}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        opacity: enter,
        fontFamily: FONT_FAMILY,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CursorPointer: React.FC<{
  x: number;
  y: number;
  clickFrame?: number;
}> = ({ x, y, clickFrame }) => {
  const frame = useCurrentFrame();
  const isClicking = clickFrame !== undefined && frame >= clickFrame && frame <= clickFrame + 10;
  const clickScale = isClicking
    ? interpolate(frame, [clickFrame!, clickFrame! + 4, clickFrame! + 10], [1, 0.88, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const rippleProgress =
    clickFrame !== undefined && frame >= clickFrame
      ? interpolate(frame, [clickFrame, clickFrame + 22], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {rippleProgress > 0 && rippleProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -18,
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '3px solid #2563EB',
            transform: `scale(${interpolate(rippleProgress, [0, 1], [0.4, 2.2])})`,
            opacity: interpolate(rippleProgress, [0, 1], [0.85, 0]),
          }}
        />
      )}
      <svg
        width="36"
        height="36"
        viewBox="0 0 28 28"
        style={{
          transform: `scale(${clickScale})`,
          filter: 'drop-shadow(0 6px 10px rgba(15, 23, 42, 0.25))',
        }}
      >
        <path
          d="M4 3L23 12.5L14.5 15.2L11.5 23.5L4 3Z"
          fill="#0F172A"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const TypingBox: React.FC<{
  text: string;
  startFrame?: number;
  charsPerFrame?: number;
  label?: string;
}> = ({ text, startFrame = 15, charsPerFrame = 1.2, label = 'CLAUDE PROMPT' }) => {
  const frame = useCurrentFrame();
  const visibleCount = Math.min(
    text.length,
    Math.max(0, Math.floor((frame - startFrame) * charsPerFrame))
  );
  const caretOn = Math.floor(frame / 14) % 2 === 0;

  return (
    <div
      style={{
        padding: '18px 22px',
        borderRadius: 16,
        backgroundColor: '#F8FAFF',
        border: '1px solid #CBD5E1',
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 800,
          color: '#2563EB',
          letterSpacing: 1.1,
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 21, fontWeight: 600, color: '#0F172A', lineHeight: 1.45, minHeight: 60 }}>
        {text.slice(0, visibleCount)}
        <span
          style={{
            display: 'inline-block',
            width: 3,
            height: 22,
            backgroundColor: '#2563EB',
            marginLeft: 3,
            verticalAlign: 'middle',
            opacity: caretOn ? 1 : 0,
          }}
        />
      </div>
    </div>
  );
};

export const AudioWaveform: React.FC<{ bars?: number; color?: string }> = ({
  bars = 26,
  color = '#2563EB',
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 52 }}>
      {Array.from({ length: bars }, (_, i) => {
        const h =
          12 +
          Math.abs(Math.sin(frame * 0.25 + i * 0.65)) * 28 +
          Math.abs(Math.cos(frame * 0.14 + i * 1.1)) * 12;
        return (
          <div
            key={i}
            style={{
              width: 7,
              height: h,
              borderRadius: 99,
              background: i % 3 === 0 ? '#F97316' : color,
            }}
          />
        );
      })}
    </div>
  );
};

export const RainbowProgressBar: React.FC<{
  startFrame: number;
  endFrame: number;
  label?: string;
}> = ({ startFrame, endFrame, label = 'Processing...' }) => {
  const frame = useCurrentFrame();
  const pct = Math.round(
    interpolate(frame, [startFrame, endFrame], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 18,
          fontWeight: 700,
          color: '#334155',
          marginBottom: 8,
        }}
      >
        <span>{label}</span>
        <span style={{ color: pct === 100 ? '#16A34A' : '#2563EB' }}>{pct}%</span>
      </div>
      <div
        style={{
          width: '100%',
          height: 14,
          borderRadius: 999,
          backgroundColor: '#E2E8F0',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: 999,
            background:
              'linear-gradient(90deg, #2563EB 0%, #8B5CF6 35%, #EC4899 65%, #F97316 100%)',
          }}
        />
      </div>
    </div>
  );
};

export const KineticSubtitles: React.FC<{
  cues: SubtitleCue[];
  audioDurationFrames: number;
}> = ({ cues, audioDurationFrames }) => {
  const frame = useCurrentFrame();
  if (cues.length === 0) return null;

  const usableFrames = Math.max(1, audioDurationFrames - 12);
  const perCue = usableFrames / cues.length;
  const idx = Math.min(cues.length - 1, Math.floor(frame / perCue));
  const localFrame = frame - idx * perCue;
  const fade = interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 66,
        left: '50%',
        transform: `translateX(-50%) translateY(${interpolate(fade, [0, 1], [8, 0])}px)`,
        opacity: fade,
        maxWidth: 1380,
        padding: '12px 28px',
        borderRadius: 16,
        backgroundColor: 'rgba(15, 23, 42, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 14px 32px rgba(15, 23, 42, 0.18)',
        color: '#FFFFFF',
        fontFamily: FONT_FAMILY,
        fontSize: 25,
        fontWeight: 700,
        textAlign: 'center',
        lineHeight: 1.35,
        zIndex: 40,
      }}
    >
      {cues[idx].text}
    </div>
  );
};

export const FooterCredit: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, totalFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          left: 48,
          right: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
          fontSize: 17,
          fontWeight: 600,
          color: '#64748B',
          zIndex: 35,
        }}
      >
        <span>Powered by NH Developer</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 6,
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #2563EB 0%, #F97316 100%)',
          zIndex: 35,
        }}
      />
    </>
  );
};

export const ClaudeLogo: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect width="64" height="64" rx="18" fill="#D97706" />
    <g stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round">
      <line x1="32" y1="14" x2="32" y2="50" />
      <line x1="14" y1="32" x2="50" y2="32" />
      <line x1="19" y1="19" x2="45" y2="45" />
      <line x1="45" y1="19" x2="19" y2="45" />
    </g>
    <circle cx="32" cy="32" r="6" fill="#D97706" />
  </svg>
);

export const GitHubLogo: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect width="64" height="64" rx="18" fill="#0F172A" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M32 14C22.058 14 14 22.058 14 32C14 39.956 19.156 46.696 26.308 49.078C27.208 49.242 27.538 48.688 27.538 48.212C27.538 47.784 27.522 46.652 27.514 45.152C22.508 46.24 21.452 42.738 21.452 42.738C20.634 40.66 19.454 40.106 19.454 40.106C17.822 38.99 19.578 39.012 19.578 39.012C21.384 39.138 22.334 40.866 22.334 40.866C23.938 43.614 26.544 42.82 27.57 42.36C27.734 41.198 28.2 40.404 28.714 39.954C24.718 39.5 20.518 37.956 20.518 31.064C20.518 29.102 21.22 27.498 22.37 26.24C22.184 25.786 21.568 23.956 22.546 21.482C22.546 21.482 24.056 20.998 27.496 23.326C28.932 22.926 30.47 22.728 32 22.72C33.53 22.728 35.068 22.926 36.506 23.326C39.944 20.998 41.452 21.482 41.452 21.482C42.432 23.956 41.816 25.786 41.63 26.24C42.782 27.498 43.48 29.102 43.48 31.064C43.48 37.972 39.272 39.496 35.266 39.94C35.912 40.496 36.486 41.594 36.486 43.274C36.486 45.684 36.464 47.628 36.464 48.212C36.464 48.692 36.79 49.25 37.702 49.076C44.848 46.69 50 39.952 50 32C50 22.058 41.942 14 32 14Z"
      fill="#FFFFFF"
    />
  </svg>
);
