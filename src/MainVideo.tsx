import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Exact frame counts derived from ffprobe durations at 30fps + 8 frames breathing pause:
 * scene_1.mp3  (16.770563s) -> ceil(503.12) + 8 = 512
 * scene_2.mp3  (19.069375s) -> ceil(572.08) + 8 = 581
 * scene_3.mp3  (13.087313s) -> ceil(392.62) + 8 = 401
 * scene_4.mp3  ( 5.877500s) -> ceil(176.33) + 8 = 185
 * scene_5.mp3  (18.207313s) -> ceil(546.22) + 8 = 555
 * scene_6.mp3  (18.991000s) -> ceil(569.73) + 8 = 578
 * scene_7.mp3  (22.204063s) -> ceil(666.12) + 8 = 675
 * scene_8.mp3  (19.957500s) -> ceil(598.73) + 8 = 607
 * scene_9.mp3  (23.248938s) -> ceil(697.47) + 8 = 706
 * scene_10.mp3 ( 5.146063s) -> ceil(154.38) + 8 = 163
 */
export const SCENE_DURATIONS = [
  512, 581, 401, 185, 555, 578, 675, 607, 706, 163,
] as const;

export const TOTAL_FRAMES = SCENE_DURATIONS.reduce((acc, d) => acc + d, 0);

const NH_LOGO_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="55%" stop-color="#6366F1"/>
          <stop offset="100%" stop-color="#A855F7"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="28" fill="#0B1224"/>
      <rect x="4" y="4" width="112" height="112" rx="24" fill="none" stroke="url(#g)" stroke-width="4"/>
      <path d="M30 84V36h12l24 30V36h12v48H66L42 54v30H30z" fill="url(#g)"/>
      <circle cx="92" cy="30" r="7" fill="#FACC15"/>
    </svg>`
  );

const FONT_FAMILY =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

interface SubtitleChunk {
  text: string;
  highlight?: string;
}

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  baseX: ((i * 173) % 1840) + 40,
  baseY: ((i * 251) % 980) + 50,
  size: 3 + (i % 5) * 1.5,
  speedX: ((i % 3) - 1) * 0.35 + 0.15,
  speedY: -0.25 - (i % 4) * 0.14,
  hue: i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#A855F7' : '#FACC15',
  phase: i * 0.7,
}));

const StudioBackdrop: React.FC<{ accent?: string }> = ({
  accent = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const sweepX = interpolate(frame % 240, [0, 240], [-700, 2400]);
  const gridShift = (frame * 0.6) % 80;
  const orbPulse = 0.85 + 0.15 * Math.sin(frame * 0.04);

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 25%, #132247 0%, #070B16 58%, #03050B 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Studio Grid */}
      <div
        style={{
          position: 'absolute',
          inset: -80,
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.045) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `translate3d(${gridShift}px, ${gridShift * 0.5}px, 0)`,
        }}
      />

      {/* Ambient Glow Orbs */}
      <div
        style={{
          position: 'absolute',
          top: -220,
          left: -140,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
          transform: `scale(${orbPulse})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -260,
          right: -120,
          width: 820,
          height: 820,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, transparent 70%)',
          transform: `scale(${1.1 - (orbPulse - 0.85)})`,
        }}
      />

      {/* Diagonal Light Sweep */}
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: sweepX,
          width: 320,
          height: 1700,
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.045), transparent)',
          transform: 'rotate(22deg)',
        }}
      />

      {/* Floating Particles */}
      {PARTICLES.map((p) => {
        const x = (p.baseX + frame * p.speedX + 1920) % 1920;
        const y = (p.baseY + frame * p.speedY + 1080) % 1080;
        const opacity = 0.22 + 0.32 * Math.sin(frame * 0.06 + p.phase);
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.hue,
              opacity: Math.max(0.08, opacity),
              boxShadow: `0 0 ${p.size * 3}px ${p.hue}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const SceneBadge: React.FC<{
  stepLabel: string;
  title: string;
  accent?: string;
}> = ({ stepLabel, title, accent = '#38BDF8' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 130 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: 72,
        right: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transform: `translateY(${interpolate(enter, [0, 1], [-28, 0])}px)`,
        opacity: enter,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <Img
          src={NH_LOGO_DATA_URI}
          style={{
            width: 54,
            height: 54,
            borderRadius: 14,
            boxShadow: `0 0 24px ${accent}55`,
          }}
        />
        <div>
          <div
            style={{
              display: 'inline-block',
              padding: '4px 14px',
              borderRadius: 999,
              background: `${accent}22`,
              border: `1px solid ${accent}66`,
              color: accent,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 1.6,
              marginBottom: 6,
            }}
          >
            {stepLabel}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: '#F8FAFC',
              letterSpacing: -0.5,
              textShadow: '0 4px 18px rgba(0,0,0,0.65)',
            }}
          >
            {title}
          </div>
        </div>
      </div>

      <div
        style={{
          padding: '10px 20px',
          borderRadius: 999,
          background: 'rgba(15, 23, 42, 0.78)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          color: '#CBD5E1',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 0.8,
        }}
      >
        NH ANTIGRAVITY LINUX OS
      </div>
    </div>
  );
};

const KineticSubtitles: React.FC<{ chunks: SubtitleChunk[] }> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const activeFrames = Math.max(1, durationInFrames - 8);
  const chunkDuration = activeFrames / chunks.length;
  const currentIdx = Math.min(
    chunks.length - 1,
    Math.floor(frame / chunkDuration)
  );
  const localFrame = frame - currentIdx * chunkDuration;
  const pop = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const current = chunks[currentIdx];
  if (!current) {
    return null;
  }

  const words = current.text.split(' ');
  const highlightLower = current.highlight?.toLowerCase();

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 66,
        left: 120,
        right: 120,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          padding: '14px 34px',
          borderRadius: 20,
          background: 'rgba(3, 7, 18, 0.86)',
          border: '2px solid rgba(56, 189, 248, 0.38)',
          boxShadow: '0 14px 40px rgba(0,0,0,0.72)',
          transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])}) translateY(${interpolate(pop, [0, 1], [12, 0])}px)`,
          opacity: pop,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: 0.4,
            lineHeight: 1.25,
            textShadow: '0 3px 8px #000000',
          }}
        >
          {words.map((word, idx) => {
            const clean = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
            const isHighlighted =
              highlightLower !== undefined && clean === highlightLower;
            return (
              <span
                key={`${currentIdx}-${idx}`}
                style={{
                  color: isHighlighted ? '#FACC15' : '#FFFFFF',
                  marginRight: idx < words.length - 1 ? 10 : 0,
                }}
              >
                {word}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
};

const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  rotateY?: number;
  rotateX?: number;
}> = ({ children, style, rotateY = 0, rotateX = 0 }) => (
  <div
    style={{
      background: 'rgba(13, 21, 38, 0.88)',
      border: '1px solid rgba(148, 163, 184, 0.26)',
      borderRadius: 26,
      boxShadow:
        '0 28px 65px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
      transform: `perspective(1400px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

const PhoneFrame: React.FC<{
  children: React.ReactNode;
  rotateY?: number;
  scale?: number;
  width?: number;
  height?: number;
}> = ({ children, rotateY = -8, scale = 1, width = 370, height = 710 }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 46,
      padding: 12,
      background: 'linear-gradient(145deg, #334155, #0F172A)',
      boxShadow:
        '0 34px 80px rgba(0, 0, 0, 0.78), 0 0 40px rgba(56, 189, 248, 0.18)',
      transform: `perspective(1400px) rotateY(${rotateY}deg) scale(${scale})`,
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <div
      style={{
        flex: 1,
        borderRadius: 36,
        background: '#060B16',
        overflow: 'hidden',
        position: 'relative',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Status Bar */}
      <div
        style={{
          height: 34,
          padding: '0 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 13,
          fontWeight: 700,
          color: '#CBD5E1',
          background: 'rgba(15, 23, 42, 0.85)',
        }}
      >
        <span>09:41</span>
        <div
          style={{
            width: 72,
            height: 16,
            borderRadius: 999,
            background: '#020617',
          }}
        />
        <span>5G 100%</span>
      </div>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  </div>
);

const ClickTarget: React.FC<{
  x: number | string;
  y: number | string;
  label?: string;
  delay?: number;
}> = ({ x, y, label, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 180 } });
  const pulse = 1 + 0.24 * Math.sin(local * 0.22);

  if (frame < delay) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${pop})`,
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: '50%',
          border: '3px solid #EF4444',
          background: 'rgba(239, 68, 68, 0.18)',
          transform: `scale(${pulse})`,
          boxShadow: '0 0 28px rgba(239, 68, 68, 0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: '#EF4444',
            border: '2px solid #FFFFFF',
          }}
        />
      </div>
      {label ? (
        <div
          style={{
            marginTop: 8,
            padding: '4px 12px',
            borderRadius: 999,
            background: '#EF4444',
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            textAlign: 'center',
            boxShadow: '0 6px 16px rgba(239,68,68,0.5)',
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};

/* ============================================================================
 * SCENE 1: Intro & App Launch (512 frames)
 * ========================================================================== */
const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const heroEnter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const phoneFloat = Math.sin(frame * 0.05) * 8;
  const arrowSlide = interpolate(frame % 90, [0, 90], [0, 18]);

  const badges = [
    { label: 'No Laptop / PC Needed', color: '#38BDF8', delay: 25 },
    { label: 'NH Antigravity Linux OS', color: '#A855F7', delay: 45 },
    { label: 'Full HD 1080p @ 30fps', color: '#22C55E', delay: 65 },
    { label: 'App Open → Final MP4', color: '#FACC15', delay: 85 },
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#38BDF8" />
      <SceneBadge stepLabel="INTRO • TUTORIAL" title="Full HD Motion Graphics From Android" />

      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 88,
          right: 88,
          bottom: 155,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 56,
        }}
      >
        {/* Left Hero Typography + Feature Pills */}
        <div
          style={{
            flex: 1.15,
            transform: `translateY(${interpolate(heroEnter, [0, 1], [36, 0])}px)`,
            opacity: heroEnter,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              color: '#FFFFFF',
              marginBottom: 22,
            }}
          >
            Bina Laptop Ke{' '}
            <span style={{ color: '#38BDF8' }}>Studio Video</span>{' '}
            Banayein!
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#94A3B8',
              lineHeight: 1.45,
              marginBottom: 34,
            }}
          >
            Step-by-step complete workflow: App launch se lekar cloud-rendered{' '}
            <b style={{ color: '#FACC15' }}>1080p MP4</b> playback tak.
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 18,
            }}
          >
            {badges.map((b) => {
              const s = spring({
                frame: Math.max(0, frame - b.delay),
                fps,
                config: { damping: 14, stiffness: 140 },
              });
              return (
                <div
                  key={b.label}
                  style={{
                    padding: '18px 22px',
                    borderRadius: 18,
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: `1px solid ${b.color}55`,
                    transform: `scale(${s})`,
                    opacity: s,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: b.color,
                      boxShadow: `0 0 14px ${b.color}`,
                    }}
                  />
                  <span style={{ fontSize: 21, fontWeight: 700, color: '#F1F5F9' }}>
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 3D Phone Launching App */}
        <div
          style={{
            flex: 0.85,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `translateY(${phoneFloat}px)`,
          }}
        >
          <PhoneFrame rotateY={-10} width={360} height={680}>
            <div
              style={{
                height: '100%',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                background:
                  'radial-gradient(circle at 50% 30%, #1E293B, #020617)',
              }}
            >
              <Img
                src={NH_LOGO_DATA_URI}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 26,
                  boxShadow: '0 0 40px rgba(56, 189, 248, 0.45)',
                  marginBottom: 22,
                }}
              />
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textAlign: 'center',
                }}
              >
                NH Antigravity
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: '#38BDF8',
                  fontWeight: 700,
                  marginTop: 6,
                  marginBottom: 28,
                }}
              >
                Linux OS • Remotion Studio
              </div>
              <div
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 16,
                  background: 'linear-gradient(90deg, #38BDF8, #6366F1)',
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: 800,
                  textAlign: 'center',
                  transform: `translateX(${arrowSlide * 0.2}px)`,
                }}
              >
                Launching Workspace →
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Namaste dosto! Step-by-step guide', highlight: 'Namaste' },
          { text: 'Sirf apne Android phone se', highlight: 'Android' },
          { text: 'Bina kisi laptop ya PC ke', highlight: 'laptop' },
          { text: 'NH Antigravity Linux OS mein', highlight: 'Antigravity' },
          { text: 'Full HD Motion Graphics Video', highlight: 'Motion' },
          { text: 'App open se Final MP4 tak!', highlight: 'MP4' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: Step 1 — Linux Desktop & Built-in Tools (581 frames)
 * ========================================================================== */
const Scene2LinuxDesktop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const win1 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14 } });
  const win2 = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14 } });
  const win3 = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 14 } });

  const ramPercent = Math.round(54 + 8 * Math.sin(frame * 0.06));
  const romPercent = 68;

  const skills = [
    'FFmpeg Pro',
    'Reels 9:16',
    'Dead-Air Cut',
    'Color Grade',
    'Speed Ramp',
    'Kinetic Subs',
    'Motion Overlay',
    'YT Shorts',
    'Remotion TSX',
    'Scene Sync',
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#A855F7" />
      <SceneBadge
        stepLabel="STEP 01"
        title="Linux Desktop & 10 Built-in Editing Skills"
        accent="#A855F7"
      />

      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 82,
          right: 82,
          bottom: 165,
          display: 'grid',
          gridTemplateColumns: '1fr 1.15fr',
          gap: 32,
        }}
      >
        {/* Left Column: RAM/ROM + Linux Terminal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <GlassCard
            rotateY={4}
            style={{
              padding: 28,
              transform: `perspective(1400px) rotateY(4deg) scale(${win1})`,
              opacity: win1,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 18,
                fontSize: 22,
                fontWeight: 800,
                color: '#38BDF8',
              }}
            >
              <span>LIVE SYSTEM MONITOR</span>
              <span style={{ color: '#22C55E' }}>● ONLINE</span>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 19,
                  color: '#E2E8F0',
                  marginBottom: 8,
                }}
              >
                <span>RAM Usage (Linux Container)</span>
                <b>{ramPercent}%</b>
              </div>
              <div
                style={{
                  height: 14,
                  borderRadius: 999,
                  background: '#1E293B',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${ramPercent}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #38BDF8, #6366F1)',
                  }}
                />
              </div>
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 19,
                  color: '#E2E8F0',
                  marginBottom: 8,
                }}
              >
                <span>ROM Storage</span>
                <b>{romPercent}%</b>
              </div>
              <div
                style={{
                  height: 14,
                  borderRadius: 999,
                  background: '#1E293B',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${romPercent}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #A855F7, #EC4899)',
                  }}
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard
            rotateY={4}
            style={{
              flex: 1,
              padding: 26,
              background: 'rgba(5, 10, 22, 0.94)',
              transform: `perspective(1400px) rotateY(4deg) scale(${win2})`,
              opacity: win2,
              fontFamily: 'monospace',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#EF4444' }} />
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#FACC15' }} />
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#22C55E' }} />
              <span style={{ marginLeft: 10, color: '#64748B', fontSize: 16 }}>
                nh-linux-terminal — bash
              </span>
            </div>
            <div style={{ fontSize: 19, color: '#22C55E', lineHeight: 1.7 }}>
              <div>$ ffprobe -v error public/scene_1.mp3</div>
              <div style={{ color: '#94A3B8' }}>duration=16.770563s • 30fps sync</div>
              <div>$ ffmpeg -y -i input.mp4 -crf 20 out.mp4</div>
              <div style={{ color: '#38BDF8' }}>✓ 1-Tap FFmpeg Engine Ready</div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Draggable Desktop & 10 Skills */}
        <GlassCard
          rotateY={-4}
          style={{
            padding: 32,
            transform: `perspective(1400px) rotateY(-4deg) scale(${win3})`,
            opacity: win3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 900,
                color: '#FFFFFF',
                marginBottom: 10,
              }}
            >
              Laptop Jaisa Linux Desktop
            </div>
            <div style={{ fontSize: 20, color: '#94A3B8', marginBottom: 26 }}>
              Draggable floating windows + 1-Tap FFmpeg + 10 Trending Video Skills
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
              }}
            >
              {skills.map((skill, idx) => {
                const s = spring({
                  frame: Math.max(0, frame - (80 + idx * 8)),
                  fps,
                  config: { damping: 14, stiffness: 160 },
                });
                return (
                  <div
                    key={skill}
                    style={{
                      padding: '14px 18px',
                      borderRadius: 14,
                      background: 'rgba(30, 41, 59, 0.78)',
                      border: '1px solid rgba(168, 85, 247, 0.35)',
                      fontSize: 19,
                      fontWeight: 700,
                      color: '#F1F5F9',
                      transform: `scale(${s})`,
                      opacity: s,
                    }}
                  >
                    ⚡ {skill}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              padding: '14px 20px',
              borderRadius: 14,
              background: 'rgba(34, 197, 94, 0.14)',
              border: '1px solid rgba(34, 197, 94, 0.45)',
              color: '#4ADE80',
              fontSize: 20,
              fontWeight: 800,
              textAlign: 'center',
            }}
          >
            All 10 Video Editing Skills Pre-Loaded & Ready
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Phone par NH Antigravity open karein', highlight: 'Antigravity' },
          { text: 'Pura Linux laptop jaisa desktop', highlight: 'Linux' },
          { text: 'Draggable floating windows & monitor', highlight: 'floating' },
          { text: 'Built-in Terminal aur 1-Tap FFmpeg', highlight: 'FFmpeg' },
          { text: '10 trending video editing skills ready!', highlight: '10' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: Step 2 — Paste Script in AI Chat & Tap Send (401 frames)
 * ========================================================================== */
const Scene3ScriptMode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardEnter = spring({ frame, fps, config: { damping: 15 } });
  const typedChars = Math.min(
    96,
    Math.floor(interpolate(frame, [20, 250], [0, 96], { extrapolateRight: 'clamp' }))
  );
  const sampleScript =
    '=SCENE= TITLE: Intro & App Launch | VO: Namaste dosto! Aaj main aapko step by step dikhaunga...';

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#22C55E" />
      <SceneBadge
        stepLabel="STEP 02"
        title="Paste Script in AI Chat & Tap Send"
        accent="#22C55E"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 160,
          right: 160,
          bottom: 170,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GlassCard
          style={{
            width: '100%',
            padding: 42,
            transform: `scale(${cardEnter})`,
            opacity: cardEnter,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: '#F8FAFC' }}>
              AI Chat — Paste ChatGPT / Gemini / Custom Script
            </div>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(56, 189, 248, 0.16)',
                color: '#38BDF8',
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              Auto-Detect Mode
            </div>
          </div>

          <div
            style={{
              padding: 30,
              borderRadius: 18,
              background: '#060B16',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              minHeight: 175,
              fontSize: 26,
              color: '#E2E8F0',
              fontFamily: 'monospace',
              lineHeight: 1.55,
            }}
          >
            {sampleScript.slice(0, typedChars)}
            <span style={{ color: '#38BDF8' }}>|</span>
          </div>

          <div
            style={{
              marginTop: 26,
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <div
              style={{
                padding: '16px 40px',
                borderRadius: 16,
                background: 'linear-gradient(90deg, #38BDF8, #6366F1)',
                color: '#FFFFFF',
                fontSize: 24,
                fontWeight: 800,
                boxShadow: '0 0 28px rgba(56, 189, 248, 0.4)',
                position: 'relative',
              }}
            >
              Send ➤
              <ClickTarget x="50%" y="50%" label="Tap Send" delay={275} />
            </div>
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Step 2: Paste script & choose video mode', highlight: 'script' },
          { text: 'ChatGPT, Gemini ya khud ki script', highlight: 'ChatGPT' },
          { text: 'Seedha AI chat mein paste kijiye', highlight: 'paste' },
          { text: 'Aur Send button par tap kijiye!', highlight: 'Send' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: Step 2B — Smart Mode Popup: CODE vs VIDEO (185 frames)
 * ========================================================================== */
const Scene4SmartPopup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popupEnter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#22C55E" />
      <SceneBadge
        stepLabel="STEP 02"
        title="Smart Mode Popup → Tap VIDEO Button"
        accent="#22C55E"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 200,
          right: 200,
          bottom: 170,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GlassCard
          style={{
            width: '100%',
            padding: 48,
            border: '2px solid rgba(34, 197, 94, 0.55)',
            transform: `scale(${popupEnter})`,
            opacity: popupEnter,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 34,
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>
              Smart Mode Detected!
            </div>
            <div style={{ fontSize: 22, color: '#94A3B8', marginTop: 10 }}>
              Choose how NH Antigravity should process your prompt:
            </div>
          </div>

          <div style={{ display: 'flex', gap: 36, position: 'relative' }}>
            <div
              style={{
                padding: '22px 48px',
                borderRadius: 18,
                background: '#1E293B',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                color: '#94A3B8',
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              &lt;/&gt; CODE
            </div>
            <div
              style={{
                padding: '22px 54px',
                borderRadius: 18,
                background: 'linear-gradient(90deg, #22C55E, #16A34A)',
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: 900,
                boxShadow: '0 0 36px rgba(34, 197, 94, 0.6)',
                position: 'relative',
              }}
            >
              🎬 VIDEO
              <ClickTarget x="50%" y="50%" label="Tap VIDEO" delay={75} />
            </div>
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Turant screen par smart popup aayega', highlight: 'popup' },
          { text: 'CODE ya VIDEO? Bas VIDEO click kijiye!', highlight: 'VIDEO' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: Step 3 — 1-Tap Video Workspace Setup (555 frames)
 * ========================================================================== */
const Scene5WorkspaceSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const modalPop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const files = [
    'package.json (Remotion 4.0)',
    'src/Root.tsx (1920x1080 @ 30fps)',
    'src/MainVideo.tsx',
    'public/ (Audio & Media Ready)',
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#FACC15" />
      <SceneBadge
        stepLabel="STEP 03"
        title="1-Tap Video Workspace Auto-Setup"
        accent="#FACC15"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 240,
          right: 240,
          bottom: 170,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GlassCard
          style={{
            width: '100%',
            padding: 42,
            transform: `scale(${modalPop})`,
            opacity: modalPop,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 28,
            }}
          >
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                NH_Motion_Video Workspace
              </div>
              <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 4 }}>
                Zero manual coding or terminal setup required
              </div>
            </div>
            <div
              style={{
                padding: '16px 28px',
                borderRadius: 16,
                background: 'linear-gradient(90deg, #FACC15, #F59E0B)',
                color: '#090D16',
                fontSize: 21,
                fontWeight: 900,
                boxShadow: '0 0 28px rgba(250, 204, 21, 0.45)',
                position: 'relative',
              }}
            >
              ⚡ 1-Tap Create Workspace
              <ClickTarget x="50%" y="50%" label="1-Tap Setup" delay={140} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {files.map((file, idx) => {
              const s = spring({
                frame: Math.max(0, frame - (190 + idx * 50)),
                fps,
                config: { damping: 14, stiffness: 170 },
              });
              return (
                <div
                  key={file}
                  style={{
                    padding: '18px 22px',
                    borderRadius: 16,
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(34, 197, 94, 0.45)',
                    color: '#E2E8F0',
                    fontSize: 20,
                    fontWeight: 700,
                    transform: `scale(${s})`,
                    opacity: s,
                  }}
                >
                  <span style={{ color: '#22C55E', marginRight: 10 }}>✓</span>
                  {file}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Step 3: Tap Video Workspace Setup', highlight: 'Workspace' },
          { text: '1-Tap Create Workspace ka option dikhega', highlight: '1-Tap' },
          { text: 'Complete Remotion workspace auto-set', highlight: 'Remotion' },
          { text: 'Bina kisi manual coding ya setup ke!', highlight: 'coding' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: Step 4 — Scene-by-Scene Voice Copy & Upload (578 frames)
 * ========================================================================== */
const Scene6VoiceUpload: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { id: 'Scene 01', title: 'Intro & App Launch', size: '0.28 MB', delay: 20 },
    { id: 'Scene 02', title: 'Linux Desktop & Tools', size: '0.32 MB', delay: 50 },
    { id: 'Scene 03', title: 'Paste Script & VIDEO', size: '0.22 MB', delay: 80 },
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#38BDF8" />
      <SceneBadge
        stepLabel="STEP 04"
        title="Scene-by-Scene Voice Copy & MP3 Upload"
        accent="#38BDF8"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 96,
          right: 96,
          bottom: 170,
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 36,
          alignItems: 'center',
        }}
      >
        {/* Left: Auto-fetched Scene Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {cards.map((c, idx) => {
            const s = spring({
              frame: Math.max(0, frame - c.delay),
              fps,
              config: { damping: 14 },
            });
            return (
              <GlassCard
                key={c.id}
                style={{
                  padding: '22px 26px',
                  transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
                  opacity: s,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#38BDF8' }}>
                    {c.id} • AUTO-FETCHED
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>
                    {c.title}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div
                    style={{
                      padding: '10px 18px',
                      borderRadius: 12,
                      background: '#1E293B',
                      border: '1px solid #475569',
                      color: '#E2E8F0',
                      fontSize: 17,
                      fontWeight: 700,
                    }}
                  >
                    📋 Copy
                  </div>
                  <div
                    style={{
                      padding: '10px 18px',
                      borderRadius: 12,
                      background:
                        idx === 0 || frame > 260
                          ? 'rgba(34, 197, 94, 0.2)'
                          : 'rgba(56, 189, 248, 0.2)',
                      border: '1px solid #22C55E',
                      color: '#4ADE80',
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    🎵 MP3 ({c.size})
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Right: ElevenLabs Flow Card */}
        <GlassCard
          rotateY={-6}
          style={{
            padding: 34,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: '#FACC15' }}>
            ElevenLabs Voice Workflow
          </div>
          <div style={{ fontSize: 20, color: '#CBD5E1', lineHeight: 1.5 }}>
            1. Tap <b>Copy</b> on each scene card
            <br />
            2. Generate crisp voiceover in ElevenLabs
            <br />
            3. Keep each file under <b>2 MB</b>
            <br />
            4. Upload via <b>MP3</b> button
          </div>
          {/* Animated Waveform */}
          <div
            style={{
              height: 76,
              padding: '0 16px',
              borderRadius: 16,
              background: '#060B16',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 6,
            }}
          >
            {Array.from({ length: 22 }, (_, i) => {
              const h = 16 + Math.abs(Math.sin(frame * 0.18 + i * 0.6)) * 42;
              return (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: h,
                    borderRadius: 999,
                    background: 'linear-gradient(180deg, #38BDF8, #A855F7)',
                  }}
                />
              );
            })}
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Saare scenes automatic fetch ho jayenge', highlight: 'automatic' },
          { text: 'Copy button se ElevenLabs mein paste', highlight: 'ElevenLabs' },
          { text: '2 MB ke andar MP3 voiceover banayein', highlight: '2' },
          { text: 'Wapas aakar MP3 button se upload karein', highlight: 'upload' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7: Step 5 — Photos, Free AI Images & Click Marker (675 frames)
 * ========================================================================== */
const Scene7MediaAndMarker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#EF4444" />
      <SceneBadge
        stepLabel="STEP 05"
        title="Real Photos, Free AI Images & Exact Click Marker"
        accent="#EF4444"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 110,
          right: 110,
          bottom: 170,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 28,
          transform: `scale(${enter})`,
          opacity: enter,
        }}
      >
        <GlassCard style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>
            📸 Photo Button
          </div>
          <div style={{ fontSize: 19, color: '#94A3B8' }}>
            Apne phone ka real screenshot attach karein for 100% authenticity.
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #1E293B, #0F172A)',
              border: '1px dashed rgba(56, 189, 248, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38BDF8',
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            Real App Screenshot.png
          </div>
        </GlassCard>

        <GlassCard style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#A855F7' }}>
            ✨ AI Img (100% Free)
          </div>
          <div style={{ fontSize: 19, color: '#94A3B8' }}>
            Ek tap mein realistic 3D & studio AI visuals bilkul free generate karein.
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: 18,
              background:
                'radial-gradient(circle at 30% 30%, rgba(168,85,247,0.35), #090D16)',
              border: '1px solid rgba(168, 85, 247, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#E9D5FF',
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            AI Realistic Visual Ready
          </div>
        </GlassCard>

        <GlassCard
          style={{
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            position: 'relative',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: '#EF4444' }}>
            🎯 Mark Exact Click
          </div>
          <div style={{ fontSize: 19, color: '#94A3B8' }}>
            Kisi exact button par red highlight target lock karein!
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: 18,
              background: '#060B16',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                padding: '14px 28px',
                borderRadius: 12,
                background: '#22C55E',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: 19,
              }}
            >
              Export Video
            </div>
            <ClickTarget x="50%" y="50%" label="Exact Target" delay={420} />
          </div>
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Photo button se real screenshot lagayein', highlight: 'screenshot' },
          { text: 'AI Img se free realistic image banayein', highlight: 'free' },
          { text: 'Mark Exact Click se red target set karein', highlight: 'red' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 8: Step 6 — AI Builds Motion Graphics Code (607 frames)
 * ========================================================================== */
const Scene8AICodeBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const syncProgress = Math.min(
    100,
    Math.round(interpolate(frame, [40, 420], [0, 100], { extrapolateRight: 'clamp' }))
  );

  const codeLines = [
    "import { Series, Audio, spring, interpolate } from 'remotion';",
    'export const MainVideo: React.FC = () => {',
    '  // Syncing 10 scene MP3s via ffprobe @ 30fps',
    '  return (',
    '    <Series>',
    '      <Series.Sequence durationInFrames={512}>',
    "        <Audio src={staticFile('scene_1.mp3')} />",
    '        <Scene1Intro />',
    '      </Series.Sequence>',
    '    </Series>',
    '  );',
    '};',
  ];

  const visibleLines = Math.min(
    codeLines.length,
    Math.floor(interpolate(frame, [30, 320], [1, codeLines.length], { extrapolateRight: 'clamp' }))
  );

  const tracks = ['Scene Audios (10x MP3)', 'Realistic Images', 'Click Markers', 'Kinetic Subtitles'];

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#6366F1" />
      <SceneBadge
        stepLabel="STEP 06"
        title="AI Auto-Syncs & Writes Full HD Remotion Code"
        accent="#6366F1"
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 88,
          right: 88,
          bottom: 170,
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: 32,
        }}
      >
        <GlassCard style={{ padding: 30, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 16,
              background: 'linear-gradient(90deg, #6366F1, #A855F7)',
              color: '#FFFFFF',
              fontSize: 22,
              fontWeight: 900,
              textAlign: 'center',
            }}
          >
            🚀 Create Video Now — {syncProgress}% Synced
          </div>

          {tracks.map((track, idx) => {
            const s = spring({
              frame: Math.max(0, frame - (35 + idx * 25)),
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={track}
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  background: '#060B16',
                  border: '1px solid rgba(99, 102, 241, 0.45)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: `scale(${s})`,
                  opacity: s,
                }}
              >
                <span style={{ fontSize: 20, fontWeight: 700, color: '#E2E8F0' }}>{track}</span>
                <span style={{ fontSize: 18, fontWeight: 800, color: '#22C55E' }}>100% SYNC</span>
              </div>
            );
          })}
        </GlassCard>

        <GlassCard
          rotateY={-4}
          style={{
            padding: 28,
            background: 'rgba(4, 8, 18, 0.95)',
            fontFamily: 'monospace',
            fontSize: 19,
            lineHeight: 1.65,
            color: '#93C5FD',
          }}
        >
          <div style={{ color: '#64748B', marginBottom: 12 }}>
            // Auto-generating src/MainVideo.tsx...
          </div>
          {codeLines.slice(0, visibleLines).map((line, i) => (
            <div key={i} style={{ whiteSpace: 'pre-wrap' }}>
              <span style={{ color: '#475569', marginRight: 14 }}>{i + 1}</span>
              {line}
            </div>
          ))}
        </GlassCard>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Create Video Now par tap karein', highlight: 'Now' },
          { text: 'Audios, images, markers aur subtitles', highlight: 'markers' },
          { text: '100% sync hokar code auto-likha jayega', highlight: '100%' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 9: Step 7 — Free Cloud Render & Final 1080p MP4 Playback (706 frames)
 * ========================================================================== */
const Scene9CloudRenderAndMP4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  const phase1Opacity = interpolate(frame, [315, 340], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phase2Opacity = interpolate(frame, [325, 355], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const buildPct = Math.min(
    100,
    Math.round(
      interpolate(frame, [350, 570], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );

  return (
    <AbsoluteFill>
      <StudioBackdrop accent={frame < 330 ? '#38BDF8' : '#22C55E'} />
      <SceneBadge
        stepLabel="STEP 07"
        title={
          frame < 330
            ? 'Side Menu → 1-Tap Free Cloud Render'
            : '1080p Cloud Render Complete → Instant Phone Play'
        }
        accent={frame < 330 ? '#38BDF8' : '#22C55E'}
      />

      {/* Phase 1: Cloud Render Selector & Start Button */}
      {phase1Opacity > 0 ? (
        <div
          style={{
            position: 'absolute',
            top: 185,
            left: 160,
            right: 160,
            bottom: 170,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${enter})`,
            opacity: enter * phase1Opacity,
          }}
        >
          <GlassCard style={{ width: '100%', padding: 40, position: 'relative' }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF', marginBottom: 24 }}>
              ☁️ Remotion Cloud Render (GitHub Free Server)
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 30 }}>
              <div
                style={{
                  padding: 26,
                  borderRadius: 20,
                  background: 'rgba(56, 189, 248, 0.16)',
                  border: '2px solid #38BDF8',
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: '#38BDF8' }}>
                  16:9 YouTube
                </div>
                <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 6 }}>
                  1920x1080 Full HD Landscape
                </div>
              </div>

              <div
                style={{
                  padding: 26,
                  borderRadius: 20,
                  background: 'rgba(30, 41, 59, 0.65)',
                  border: '1px solid rgba(148, 163, 184, 0.3)',
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: '#E2E8F0' }}>
                  9:16 Shorts / Reels
                </div>
                <div style={{ fontSize: 18, color: '#94A3B8', marginTop: 6 }}>
                  1080x1920 Vertical Social
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '22px 34px',
                borderRadius: 18,
                background: 'linear-gradient(90deg, #22C55E, #10B981)',
                color: '#FFFFFF',
                fontSize: 26,
                fontWeight: 900,
                textAlign: 'center',
                boxShadow: '0 0 36px rgba(34, 197, 94, 0.45)',
                position: 'relative',
              }}
            >
              ▶ Start Free Cloud Render
              <ClickTarget x="50%" y="50%" label="1-Tap Render" delay={210} />
            </div>
          </GlassCard>
        </div>
      ) : null}

      {/* Phase 2: GitHub Actions 1080p Render & Instant Phone Playback */}
      {phase2Opacity > 0 ? (
        <div
          style={{
            position: 'absolute',
            top: 175,
            left: 96,
            right: 96,
            bottom: 165,
            display: 'grid',
            gridTemplateColumns: '1fr 0.9fr',
            gap: 44,
            alignItems: 'center',
            opacity: phase2Opacity,
          }}
        >
          <GlassCard style={{ padding: 34, display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF' }}>
              GitHub Actions Cloud Server
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 20,
                  color: '#E2E8F0',
                  marginBottom: 10,
                }}
              >
                <span>Rendering out/video.mp4 (1080p)</span>
                <b style={{ color: '#22C55E' }}>{buildPct}%</b>
              </div>
              <div style={{ height: 18, borderRadius: 999, background: '#1E293B', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${buildPct}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #38BDF8, #22C55E)',
                  }}
                />
              </div>
            </div>
            <div
              style={{
                padding: 20,
                borderRadius: 16,
                background: '#060B16',
                border: '1px solid rgba(34, 197, 94, 0.45)',
                color: '#4ADE80',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {buildPct === 100
                ? '✓ Render Complete! Ready on Android Phone'
                : '⏳ Encoding H.264 + AAC Audio...'}
            </div>
          </GlassCard>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <PhoneFrame rotateY={-8} width={350} height={650}>
              <div
                style={{
                  height: '100%',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 18,
                  background: '#040812',
                }}
              >
                <div
                  style={{
                    height: 220,
                    borderRadius: 18,
                    background: 'linear-gradient(135deg, #172554, #312E81)',
                    border: '2px solid #38BDF8',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{ fontSize: 44 }}>▶</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#FFFFFF', marginTop: 8 }}>
                    video.mp4 • 1080p
                  </div>
                </div>
                <div style={{ fontSize: 17, color: '#22C55E', fontWeight: 800, textAlign: 'center' }}>
                  Playing Directly on Android!
                </div>
              </div>
            </PhoneFrame>
          </div>
        </div>
      ) : null}

      <KineticSubtitles
        chunks={[
          { text: 'Side menu se Remotion Cloud Render open karein', highlight: 'Cloud' },
          { text: '16:9 YouTube ya 9:16 Shorts choose karein', highlight: '16:9' },
          { text: 'Start Free Cloud Render par tap karein', highlight: 'Free' },
          { text: 'GitHub server se 1080p MP4 render complete', highlight: '1080p' },
          { text: 'Seedha aapke phone mein play ho jayega!', highlight: 'phone' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 10: Outro & Subscribe CTA (163 frames)
 * ========================================================================== */
const Scene10Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <StudioBackdrop accent="#FACC15" />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${pop})`,
          opacity: pop,
        }}
      >
        <Img
          src={NH_LOGO_DATA_URI}
          style={{
            width: 120,
            height: 120,
            borderRadius: 30,
            marginBottom: 24,
            boxShadow: '0 0 50px rgba(56, 189, 248, 0.5)',
          }}
        />
        <div style={{ fontSize: 64, fontWeight: 900, color: '#FFFFFF', marginBottom: 16 }}>
          Like 👍 &amp; Subscribe 🔔
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#FACC15', marginBottom: 30 }}>
          NH Developer
        </div>
      </div>

      <KineticSubtitles
        chunks={[
          { text: 'Video pasand aaya toh Like kijiye', highlight: 'Like' },
          { text: 'NH Developer ko Subscribe zaroor karein!', highlight: 'Subscribe' },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * MAIN COMPOSITION
 * ========================================================================== */
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  const scenes: Array<{
    audio: string;
    duration: number;
    component: React.ReactNode;
  }> = [
    { audio: 'scene_1.mp3', duration: SCENE_DURATIONS[0], component: <Scene1Intro /> },
    { audio: 'scene_2.mp3', duration: SCENE_DURATIONS[1], component: <Scene2LinuxDesktop /> },
    { audio: 'scene_3.mp3', duration: SCENE_DURATIONS[2], component: <Scene3ScriptMode /> },
    { audio: 'scene_4.mp3', duration: SCENE_DURATIONS[3], component: <Scene4SmartPopup /> },
    { audio: 'scene_5.mp3', duration: SCENE_DURATIONS[4], component: <Scene5WorkspaceSetup /> },
    { audio: 'scene_6.mp3', duration: SCENE_DURATIONS[5], component: <Scene6VoiceUpload /> },
    { audio: 'scene_7.mp3', duration: SCENE_DURATIONS[6], component: <Scene7MediaAndMarker /> },
    { audio: 'scene_8.mp3', duration: SCENE_DURATIONS[7], component: <Scene8AICodeBuild /> },
    { audio: 'scene_9.mp3', duration: SCENE_DURATIONS[8], component: <Scene9CloudRenderAndMP4 /> },
    { audio: 'scene_10.mp3', duration: SCENE_DURATIONS[9], component: <Scene10Outro /> },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, backgroundColor: '#03050B' }}>
      <Series>
        {scenes.map((scene) => (
          <Series.Sequence key={scene.audio} durationInFrames={scene.duration}>
            <Audio src={staticFile(scene.audio)} volume={1.0} />
            {scene.component}
          </Series.Sequence>
        ))}
      </Series>

      {/* Subtle Footer Credit + Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 19,
          fontWeight: 700,
          color: 'rgba(148, 163, 184, 0.78)',
          pointerEvents: 'none',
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
          background: 'linear-gradient(90deg, #38BDF8, #6366F1, #A855F7, #FACC15)',
        }}
      />
    </AbsoluteFill>
  );
};
