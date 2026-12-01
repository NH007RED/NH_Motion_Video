import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CursorPointer, FONT_FAMILY } from './StudioChrome';

/**
 * 1. Blur-to-Sharp Depth-of-Field Kinetic Text (Inspired by Ref Videos 2 & 6)
 */
export const BlurFocusText: React.FC<{
  children: React.ReactNode;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
}> = ({
  children,
  startFrame = 0,
  fontSize = 36,
  color = '#0F172A',
  fontWeight = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const blurPx = interpolate(p, [0, 1], [14, 0], { extrapolateRight: 'clamp' });
  const scale = interpolate(p, [0, 1], [1.1, 1]);
  const letterSpacing = interpolate(p, [0, 1], [3, -0.5]);

  return (
    <div
      style={{
        fontFamily: FONT_FAMILY,
        fontSize,
        fontWeight,
        color,
        filter: `blur(${blurPx}px)`,
        transform: `scale(${scale})`,
        letterSpacing,
        opacity: interpolate(p, [0, 0.35, 1], [0, 0.85, 1]),
      }}
    >
      {children}
    </div>
  );
};

/**
 * 2. Floating Pill Search Bar with Flanking Circular Buttons & Typewriter
 *    (Inspired by Ref Videos 2 & 4)
 */
export const FloatingSearchPill: React.FC<{
  query: string;
  startFrame?: number;
  charsPerFrame?: number;
  theme?: 'light' | 'dark';
  width?: number;
}> = ({
  query,
  startFrame = 15,
  charsPerFrame = 0.85,
  theme = 'light',
  width = 560,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - Math.max(0, startFrame - 10)),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const typedLen = Math.min(
    query.length,
    Math.max(0, Math.floor((frame - startFrame) * charsPerFrame))
  );
  const caretOn = Math.floor(frame / 12) % 2 === 0;
  const isDark = theme === 'dark';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])}) translateY(${interpolate(
          enter,
          [0, 1],
          [18, 0]
        )}px)`,
        opacity: enter,
      }}
    >
      {/* Left Back Circle */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
          boxShadow: isDark
            ? '0 10px 26px rgba(0,0,0,0.4)'
            : '0 10px 26px rgba(15,23,42,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isDark ? '#E2E8F0' : '#0F172A',
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        ‹
      </div>

      {/* Main Search Pill */}
      <div
        style={{
          width,
          height: 58,
          borderRadius: 999,
          backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
          border: `1.5px solid ${isDark ? 'rgba(34, 211, 238, 0.45)' : '#E2E8F0'}`,
          boxShadow: isDark
            ? '0 0 28px rgba(34, 211, 238, 0.2), 0 14px 30px rgba(0,0,0,0.45)'
            : '0 14px 34px rgba(15, 23, 42, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 22px',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ color: isDark ? '#38BDF8' : '#64748B', fontSize: 18, fontWeight: 700 }}>
            =
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: isDark ? '#F8FAFC' : '#0F172A',
            }}
          >
            {typedLen > 0 ? query.slice(0, typedLen) : (
              <span style={{ color: isDark ? '#64748B' : '#94A3B8' }}>search...</span>
            )}
            <span
              style={{
                display: 'inline-block',
                width: 2.5,
                height: 20,
                backgroundColor: isDark ? '#38BDF8' : '#2563EB',
                marginLeft: 3,
                verticalAlign: 'middle',
                opacity: caretOn ? 1 : 0,
              }}
            />
          </span>
        </div>
        <span style={{ color: isDark ? '#38BDF8' : '#475569', fontSize: 19, fontWeight: 700 }}>
          ↻
        </span>
      </div>

      {/* Right Copy Circle */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
          boxShadow: isDark
            ? '0 10px 26px rgba(0,0,0,0.4)'
            : '0 10px 26px rgba(15,23,42,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect
            x="9"
            y="9"
            width="11"
            height="11"
            rx="2.5"
            stroke={isDark ? '#E2E8F0' : '#0F172A'}
            strokeWidth="2"
          />
          <path
            d="M6 15H5C3.895 15 3 14.105 3 13V5C3 3.895 3.895 3 5 3H13C14.105 3 15 3.895 15 5V6"
            stroke={isDark ? '#E2E8F0' : '#0F172A'}
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
};

/**
 * 3. Concentric Glowing Orbital Rings with Orbiting Badges
 *    (Inspired by Ref Video 4 - ClickUp Style)
 */
export interface OrbitalBadge {
  label: string;
  color: string;
  ring: 1 | 2 | 3;
  baseAngleDeg: number;
}

export const OrbitalAppRings: React.FC<{
  centerTitle: string;
  centerSub?: string;
  badges: OrbitalBadge[];
  size?: number;
}> = ({ centerTitle, centerSub, badges, size = 430 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 15, stiffness: 110 } });

  const radii = { 1: size * 0.25, 2: size * 0.36, 3: size * 0.47 };

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: 28,
        background: 'radial-gradient(circle at 50% 50%, #0F272E 0%, #091116 70%, #05080B 100%)',
        border: '1px solid rgba(34, 211, 238, 0.25)',
        boxShadow: '0 22px 54px rgba(15, 23, 42, 0.24)',
        overflow: 'hidden',
        transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
        opacity: pop,
      }}
    >
      {/* Concentric Glowing Rings */}
      {[1, 2, 3].map((rIdx) => {
        const r = radii[rIdx as 1 | 2 | 3];
        const pulse = 0.55 + 0.25 * Math.sin(frame * 0.06 + rIdx);
        return (
          <div
            key={rIdx}
            style={{
              position: 'absolute',
              left: size / 2 - r,
              top: size / 2 - r,
              width: r * 2,
              height: r * 2,
              borderRadius: '50%',
              border: `2px solid rgba(34, 211, 238, ${pulse})`,
              boxShadow: '0 0 18px rgba(34, 211, 238, 0.32)',
            }}
          />
        );
      })}

      {/* Center Hub Text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: FONT_FAMILY,
          padding: 20,
          zIndex: 4,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2 }}>
          {centerTitle}
        </div>
        {centerSub ? (
          <div style={{ fontSize: 12, fontWeight: 600, color: '#67E8F9', marginTop: 4 }}>
            {centerSub}
          </div>
        ) : null}
      </div>

      {/* Orbiting App/Skill Pills */}
      {badges.map((b, i) => {
        const r = radii[b.ring];
        const speed = b.ring === 1 ? 0.85 : b.ring === 2 ? -0.6 : 0.45;
        const angleRad = ((b.baseAngleDeg + frame * speed) * Math.PI) / 180;
        const bx = size / 2 + Math.cos(angleRad) * r;
        const by = size / 2 + Math.sin(angleRad) * r;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: bx,
              top: by,
              transform: 'translate(-50%, -50%)',
              padding: '6px 12px',
              borderRadius: 999,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${b.color}`,
              boxShadow: `0 6px 18px ${b.color}55`,
              fontFamily: FONT_FAMILY,
              fontSize: 12,
              fontWeight: 800,
              color: '#0F172A',
              whiteSpace: 'nowrap',
              zIndex: 5,
            }}
          >
            {b.label}
          </div>
        );
      })}
    </div>
  );
};

/**
 * 4. 3D Glossy Folder Drop with Rotated Floating Feature Tiles
 *    (Inspired by Ref Video 3 - Keny Pack Style)
 */
export interface FolderTile {
  tag: string;
  title: string;
  bg: string;
  rotateDeg: number;
}

export const FolderDropShowcase: React.FC<{
  folderLabel: string;
  tiles: FolderTile[];
  startFrame?: number;
}> = ({ folderLabel, tiles, startFrame = 15 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: 'relative',
        width: 440,
        height: 290,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Floating Rotated Tiles */}
      <div style={{ position: 'relative', width: '100%', height: 145 }}>
        {tiles.map((t, idx) => {
          const drop = spring({
            frame: Math.max(0, frame - (startFrame + idx * 10)),
            fps,
            config: { damping: 12, stiffness: 120 },
          });
          const floatY = Math.sin(frame / 22 + idx * 1.4) * 5;
          const xPos = 24 + idx * 96;
          const yPos = interpolate(drop, [0, 1], [-45, 22 + (idx % 2) * 20]) + floatY;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: xPos,
                top: yPos,
                width: 96,
                height: 82,
                borderRadius: 18,
                background: t.bg,
                boxShadow: '0 12px 26px rgba(15, 23, 42, 0.16)',
                transform: `rotate(${t.rotateDeg}deg) scale(${drop})`,
                opacity: drop,
                padding: 10,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,0.9)' }}>
                {t.tag}
              </span>
              <span
                style={{
                  alignSelf: 'flex-end',
                  backgroundColor: '#FFFFFF',
                  color: '#0F172A',
                  fontSize: 12,
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: 8,
                  boxShadow: '0 3px 8px rgba(0,0,0,0.12)',
                }}
              >
                {t.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* 3D Glossy Cyan/Blue Folder */}
      <div
        style={{
          position: 'relative',
          width: 310,
          height: 132,
          borderRadius: 24,
          background: 'linear-gradient(180deg, #38BDF8 0%, #0EA5E9 55%, #0284C7 100%)',
          boxShadow: '0 18px 40px rgba(14, 165, 233, 0.34), inset 0 2px 6px rgba(255,255,255,0.6)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
          padding: 16,
        }}
      >
        {/* Folder Tab */}
        <div
          style={{
            position: 'absolute',
            top: -16,
            left: 18,
            width: 115,
            height: 24,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            background: '#38BDF8',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.28)',
            border: '1px solid rgba(255,255,255,0.45)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 800,
          }}
        >
          <span>{folderLabel}</span>
          <span
            style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
            }}
          >
            +
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * 5. Dark-Mode Modal with Cursor Glide, Input Typing & Button Press
 *    (Inspired by Ref Video 6 - Claude Settings Modal Style)
 */
export const DarkModalCursorFlow: React.FC<{
  title: string;
  field1Label: string;
  field1Value: string;
  field2Label: string;
  field2Value: string;
  buttonText?: string;
}> = ({
  title,
  field1Label,
  field1Value,
  field2Label,
  field2Value,
  buttonText = 'Continue',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 120 } });

  const f1Len = Math.min(field1Value.length, Math.max(0, Math.floor((frame - 22) * 0.9)));
  const f2Len = Math.min(field2Value.length, Math.max(0, Math.floor((frame - 48) * 1.1)));

  const cursorX = interpolate(frame, [0, 18, 44, 85, 110], [420, 170, 220, 415, 415], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [0, 18, 44, 85, 110], [260, 108, 178, 250, 250], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btnClicked = frame >= 106;

  return (
    <div
      style={{
        position: 'relative',
        width: 500,
        padding: 24,
        borderRadius: 22,
        backgroundColor: '#17191E',
        border: '1px solid #2D323D',
        boxShadow: '0 24px 60px rgba(249, 115, 22, 0.16), 0 18px 42px rgba(15, 23, 42, 0.25)',
        fontFamily: FONT_FAMILY,
        transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        opacity: enter,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, color: '#F97316', marginBottom: 4 }}>
        ✳ Claude Settings
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC', marginBottom: 16 }}>
        {title}
      </div>

      {/* Field 1 */}
      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 5 }}>{field1Label}</div>
      <div
        style={{
          padding: '10px 14px',
          borderRadius: 10,
          backgroundColor: '#0F1115',
          border: frame >= 18 && frame < 44 ? '1.5px solid #3B82F6' : '1px solid #2D323D',
          color: '#F8FAFC',
          fontSize: 15,
          fontWeight: 600,
          marginBottom: 14,
          minHeight: 40,
        }}
      >
        {field1Value.slice(0, f1Len)}
      </div>

      {/* Field 2 */}
      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 5 }}>{field2Label}</div>
      <div
        style={{
          padding: '10px 14px',
          borderRadius: 10,
          backgroundColor: '#0F1115',
          border: frame >= 44 && frame < 85 ? '1.5px solid #3B82F6' : '1px solid #2D323D',
          color: '#38BDF8',
          fontSize: 14,
          fontWeight: 600,
          marginBottom: 18,
          minHeight: 40,
        }}
      >
        {field2Value.slice(0, f2Len)}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <div
          style={{
            padding: '8px 16px',
            borderRadius: 10,
            border: '1px solid #2D323D',
            color: '#94A3B8',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          Cancel
        </div>
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 10,
            backgroundColor: btnClicked ? '#10B981' : '#3B82F6',
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 800,
            transform: `scale(${frame >= 104 && frame <= 112 ? 0.94 : 1})`,
          }}
        >
          {btnClicked ? `✓ ${buttonText}` : buttonText}
        </div>
      </div>

      <CursorPointer x={cursorX} y={cursorY} clickFrame={105} />
    </div>
  );
};

/**
 * 6. Curving 3D Filmstrip Ribbon with Icon Frames
 *    (Inspired by Ref Video 1 - PickUs Filmstrip Style)
 */
export const FilmstripRibbon: React.FC<{
  frames?: { label: string; bg: string }[];
}> = ({
  frames = [
    { label: 'HOOK', bg: '#DBEAFE' },
    { label: 'CUT', bg: '#FEF3C7' },
    { label: 'AUDIO', bg: '#FCE7F3' },
    { label: 'FX', bg: '#DCFCE7' },
    { label: '1080p', bg: '#EDE9FE' },
    { label: 'MP4', bg: '#FFEDD5' },
  ],
}) => {
  const frame = useCurrentFrame();
  const offset = (frame * 3.2) % 240;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 118,
        overflow: 'hidden',
        borderRadius: 18,
        backgroundColor: '#0F172A',
        border: '2px solid #1E293B',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 16px 34px rgba(15, 23, 42, 0.2)',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 14,
          transform: `translateX(-${offset}px) rotate(-1.5deg)`,
          paddingLeft: 16,
        }}
      >
        {[...frames, ...frames, ...frames].map((f, idx) => {
          const waveY = Math.sin(frame * 0.08 + idx * 0.65) * 6;
          return (
            <div
              key={idx}
              style={{
                width: 112,
                height: 82,
                borderRadius: 10,
                backgroundColor: f.bg,
                border: '3px solid #FFFFFF',
                transform: `translateY(${waveY}px)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_FAMILY,
                fontSize: 15,
                fontWeight: 900,
                color: '#0F172A',
                flexShrink: 0,
              }}
            >
              {f.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 7. iMessage-Style Blue Chat Bubble CTA (Inspired by Ref Video 2)
 */
export const ChatBubbleCTA: React.FC<{
  text: string;
  startFrame?: number;
}> = ({ text, startFrame = 25 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  return (
    <div
      style={{
        display: 'inline-block',
        padding: '14px 26px',
        borderRadius: '26px 26px 6px 26px',
        background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
        color: '#FFFFFF',
        fontFamily: FONT_FAMILY,
        fontSize: 22,
        fontWeight: 800,
        boxShadow: '0 14px 32px rgba(37, 99, 235, 0.3)',
        transform: `scale(${pop}) translateY(${interpolate(pop, [0, 1], [16, 0])}px)`,
        opacity: pop,
      }}
    >
      {text}
    </div>
  );
};
