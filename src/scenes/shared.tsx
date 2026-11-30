import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Exact frame durations derived from `ffprobe` on `public/scene_1.mp3`..`scene_9.mp3`
 * at 30 fps (`Math.ceil(durationSec * 30) + 8` frames breathing pause).
 */
export const SCENE_DURATIONS = {
  scene1: 555, // 18.207313s -> 547 + 8
  scene2: 903, // 29.805688s -> 895 + 8
  scene3: 813, // 26.827750s -> 805 + 8
  scene4: 379, // 12.355875s -> 371 + 8
  scene5: 739, // 24.346063s -> 731 + 8
  scene6: 396, // 12.930563s -> 388 + 8
  scene7: 478, // 15.647313s -> 470 + 8
  scene8: 526, // 17.240813s -> 518 + 8
  scene9: 571, // 18.755875s -> 563 + 8
} as const;

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.scene1 +
  SCENE_DURATIONS.scene2 +
  SCENE_DURATIONS.scene3 +
  SCENE_DURATIONS.scene4 +
  SCENE_DURATIONS.scene5 +
  SCENE_DURATIONS.scene6 +
  SCENE_DURATIONS.scene7 +
  SCENE_DURATIONS.scene8 +
  SCENE_DURATIONS.scene9;

export const FONT_STACK = "'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif";
export const MONO_STACK = "'JetBrains Mono', 'Fira Code', 'Consolas', monospace";

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

interface ParticleSpec {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  phase: number;
}

const PARTICLES: ParticleSpec[] = Array.from({ length: 24 }, (_, i) => {
  const colors = ['#38BDF8', '#4285F4', '#8B5CF6', '#34D399', '#FBBF24'];
  return {
    id: i,
    x: ((i * 173) % 1840) + 40,
    y: ((i * 257) % 1000) + 40,
    size: 3 + (i % 5) * 1.6,
    speed: 0.35 + (i % 4) * 0.18,
    color: colors[i % colors.length],
    phase: i * 0.7,
  };
});

export const StudioBackground: React.FC<{
  accentColor?: string;
  secondaryColor?: string;
}> = ({ accentColor = '#38BDF8', secondaryColor = '#8B5CF6' }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sweepX = interpolate(frame, [0, durationInFrames], [-400, 2200], {
    extrapolateRight: 'clamp',
  });
  const orbPulse = 0.85 + 0.15 * Math.sin(frame * 0.04);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 30%, #111C38 0%, #070B14 58%, #03050A 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle studio grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, black 30%, transparent 80%)',
        }}
      />

      {/* Ambient radial studio lights */}
      <div
        style={{
          position: 'absolute',
          top: -220,
          left: '18%',
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}24 0%, transparent 70%)`,
          transform: `scale(${orbPulse})`,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -240,
          right: '12%',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${secondaryColor}20 0%, transparent 70%)`,
          transform: `scale(${1.9 - orbPulse})`,
          filter: 'blur(45px)',
        }}
      />

      {/* Diagonal glowing light sweep */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: sweepX,
          width: 260,
          height: 1500,
          background: `linear-gradient(90deg, transparent, ${accentColor}12, transparent)`,
          transform: 'rotate(22deg)',
        }}
      />

      {/* Floating deterministic particles */}
      {PARTICLES.map((p) => {
        const yOffset = ((frame * p.speed + p.phase * 40) % 1120) - 40;
        const xWobble = Math.sin(frame * 0.025 + p.phase) * 18;
        const opacity = 0.18 + 0.25 * (0.5 + 0.5 * Math.sin(frame * 0.05 + p.phase));
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x + xWobble,
              top: 1080 - yOffset,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.color,
              opacity,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const SceneHeader: React.FC<{
  stepTag: string;
  title: string;
  accent?: string;
}> = ({ stepTag, title, accent = '#38BDF8' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 88,
        right: 88,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px)`,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            background: `${accent}22`,
            border: `1.5px solid ${accent}88`,
            color: accent,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: FONT_STACK,
            boxShadow: `0 0 24px ${accent}33`,
          }}
        >
          {stepTag}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: '#F8FAFC',
            fontFamily: FONT_STACK,
            letterSpacing: -0.4,
            textShadow: '0 4px 18px rgba(0,0,0,0.6)',
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          padding: '8px 18px',
          borderRadius: 999,
          background: 'rgba(15, 23, 42, 0.72)',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          color: '#94A3B8',
          fontSize: 18,
          fontWeight: 600,
          fontFamily: MONO_STACK,
        }}
      >
        1920×1080 • 30FPS
      </div>
    </div>
  );
};

export const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
  tiltY?: number;
  tiltX?: number;
  borderColor?: string;
}> = ({
  children,
  style,
  delay = 0,
  tiltY = 0,
  tiltX = 0,
  borderColor = 'rgba(56, 189, 248, 0.32)',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  const floatY = Math.sin((frame + delay) * 0.035) * 5;

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.88), rgba(7, 11, 20, 0.94))',
        border: `1.5px solid ${borderColor}`,
        borderRadius: 28,
        boxShadow:
          '0 28px 70px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(16px)',
        opacity: s,
        transform: `perspective(1200px) rotateY(${tiltY}deg) rotateX(${tiltX}deg) translateY(${
          interpolate(s, [0, 1], [36, 0]) + floatY
        }px) scale(${interpolate(s, [0, 1], [0.94, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const TapCursor: React.FC<{
  x: number;
  y: number;
  tapFrame: number;
  color?: string;
}> = ({ x, y, tapFrame, color = '#38BDF8' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < tapFrame - 15) {
    return null;
  }

  const appear = spring({
    frame: Math.max(0, frame - (tapFrame - 15)),
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const localTap = frame - tapFrame;
  const rippleProgress = localTap >= 0 ? Math.min(1, localTap / 22) : 0;
  const pressScale =
    localTap >= 0 && localTap < 10
      ? interpolate(localTap, [0, 5, 10], [1, 0.82, 1])
      : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 50,
        opacity: appear,
        transform: `translate(-50%, -50%) scale(${pressScale})`,
      }}
    >
      {localTap >= 0 && localTap < 26 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: interpolate(rippleProgress, [0, 1], [24, 110]),
            height: interpolate(rippleProgress, [0, 1], [24, 110]),
            borderRadius: '50%',
            border: `3px solid ${color}`,
            opacity: interpolate(rippleProgress, [0, 1], [0.95, 0]),
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: `radial-gradient(circle, #FFFFFF 0%, ${color} 70%)`,
          border: '3px solid #FFFFFF',
          boxShadow: `0 0 24px ${color}`,
        }}
      />
    </div>
  );
};

export const KineticSubtitle: React.FC<{ cues: SubtitleCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = cues.find((c) => currentSec >= c.startSec && currentSec <= c.endSec);
  if (!activeCue) {
    return null;
  }

  const cueLocalFrame = Math.max(0, Math.round((currentSec - activeCue.startSec) * fps));
  const pop = spring({
    frame: cueLocalFrame,
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const renderText = () => {
    if (!activeCue.highlight || !activeCue.text.includes(activeCue.highlight)) {
      return <span>{activeCue.text}</span>;
    }
    const parts = activeCue.text.split(activeCue.highlight);
    return (
      <>
        <span>{parts[0]}</span>
        <span style={{ color: '#FACC15', textShadow: '0 0 18px rgba(250, 204, 21, 0.55)' }}>
          {activeCue.highlight}
        </span>
        <span>{parts.slice(1).join(activeCue.highlight)}</span>
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 66,
        left: 120,
        right: 120,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          padding: '14px 34px',
          borderRadius: 18,
          background: 'rgba(3, 7, 18, 0.88)',
          border: '2px solid rgba(56, 189, 248, 0.45)',
          boxShadow: '0 14px 38px rgba(0, 0, 0, 0.78)',
          color: '#FFFFFF',
          fontSize: 38,
          fontWeight: 900,
          fontFamily: FONT_STACK,
          letterSpacing: 0.4,
          textAlign: 'center',
          transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px) scale(${interpolate(
            pop,
            [0, 1],
            [0.9, 1]
          )})`,
          opacity: pop,
          textShadow: '0 3px 6px rgba(0,0,0,0.95)',
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};

export const SceneFadeWrapper: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>{children}</AbsoluteFill>;
};
