import React from 'react';
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_FAMILY } from './StudioChrome';

export type FocusIconType =
  | 'nh'
  | 'github'
  | 'claude'
  | 'video'
  | 'android'
  | 'chrome'
  | 'skillmd'
  | 'download'
  | 'zip'
  | 'folder'
  | 'settings'
  | 'toggle'
  | 'upload'
  | 'timeline'
  | 'trim'
  | 'audio'
  | 'mp4'
  | 'uiux'
  | 'compose'
  | 'shield'
  | 'sync'
  | 'test'
  | 'subscribe';

export type FocusAccent = 'blue' | 'orange' | 'green' | 'purple';

export interface FocusCue {
  icon: FocusIconType;
  label: string;
  sublabel?: string;
  accent?: FocusAccent;
}

const ACCENT_PALETTE: Record<
  FocusAccent,
  { main: string; light: string; border: string; glow: string }
> = {
  blue: {
    main: '#2563EB',
    light: '#EFF6FF',
    border: '#93C5FD',
    glow: 'rgba(37, 99, 235, 0.24)',
  },
  orange: {
    main: '#EA580C',
    light: '#FFF7ED',
    border: '#FDBA74',
    glow: 'rgba(234, 88, 12, 0.24)',
  },
  green: {
    main: '#16A34A',
    light: '#F0FDF4',
    border: '#86EFAC',
    glow: 'rgba(22, 163, 74, 0.24)',
  },
  purple: {
    main: '#7C3AED',
    light: '#F5F3FF',
    border: '#C4B5FD',
    glow: 'rgba(124, 58, 237, 0.24)',
  },
};

export function useActiveCueIndex(cuesCount: number, audioDurationFrames: number): number {
  const frame = useCurrentFrame();
  if (cuesCount <= 1) return 0;
  const usableFrames = Math.max(1, audioDurationFrames - 12);
  const perCue = usableFrames / cuesCount;
  return Math.min(cuesCount - 1, Math.floor(frame / perCue));
}

export const FocusSvgIcon: React.FC<{
  type: FocusIconType;
  color?: string;
  size?: number;
}> = ({ type, color = '#2563EB', size = 28 }) => {
  switch (type) {
    case 'nh':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.53 1.03 1.53 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"
            fill={color}
          />
        </svg>
      );
    case 'claude':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <g stroke={color} strokeWidth="2.4" strokeLinecap="round">
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          </g>
          <circle cx="12" cy="12" r="3" fill="#FFFFFF" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'video':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="5.5" width="13.5" height="13" rx="3" stroke={color} strokeWidth="2.2" />
          <path
            d="M16 10L21.5 7V17L16 14V10Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="8,9.5 12.5,12 8,14.5" fill={color} />
        </svg>
      );
    case 'android':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 14C5 10.134 8.134 7 12 7C15.866 7 19 10.134 19 14V16.5C19 17.328 18.328 18 17.5 18H6.5C5.672 18 5 17.328 5 16.5V14Z"
            stroke={color}
            strokeWidth="2.2"
          />
          <line x1="8" y1="4.5" x2="9.8" y2="7.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="4.5" x2="14.2" y2="7.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="9.5" cy="12" r="1.2" fill={color} />
          <circle cx="14.5" cy="12" r="1.2" fill={color} />
        </svg>
      );
    case 'chrome':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" />
          <circle cx="12" cy="12" r="3.6" stroke={color} strokeWidth="2.2" />
          <line x1="12" y1="8.4" x2="20.2" y2="8.4" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8.8" y1="13.8" x2="4.6" y2="6.6" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="15.2" y1="13.8" x2="11" y2="21" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'skillmd':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M6 3H14L19 8V20C19 20.552 18.552 21 18 21H6C5.448 21 5 20.552 5 20V4C5 3.448 5.448 3 6 3Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M14 3V8H19" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8.5" y1="16.5" x2="13.5" y2="16.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'download':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 4V15M12 15L7.5 10.5M12 15L16.5 10.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 16V18.5C4 19.328 4.672 20 5.5 20H18.5C19.328 20 20 19.328 20 18.5V16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'zip':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="3" width="16" height="18" rx="3" stroke={color} strokeWidth="2.2" />
          <line x1="12" y1="5" x2="12" y2="13" stroke={color} strokeWidth="2.2" strokeDasharray="2 2" />
          <rect x="9.5" y="13.5" width="5" height="4" rx="1" fill={color} />
        </svg>
      );
    case 'folder':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 7C3 5.895 3.895 5 5 5H9.5L11.5 7.5H19C20.105 7.5 21 8.395 21 9.5V17.5C21 18.605 20.105 19.5 19 19.5H5C3.895 19.5 3 18.605 3 17.5V7Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'settings':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3.2" stroke={color} strokeWidth="2.2" />
          <path
            d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'toggle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="7" width="20" height="10" rx="5" stroke={color} strokeWidth="2.2" />
          <circle cx="17" cy="12" r="3" fill={color} />
        </svg>
      );
    case 'upload':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 15V4M12 4L7.5 8.5M12 4L16.5 8.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 16V18.5C4 19.328 4.672 20 5.5 20H18.5C19.328 20 20 19.328 20 18.5V16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'timeline':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="10" height="3.5" rx="1.5" fill={color} />
          <rect x="8" y="10.5" width="13" height="3.5" rx="1.5" fill={color} opacity="0.8" />
          <rect x="4" y="16" width="11" height="3.5" rx="1.5" fill={color} opacity="0.6" />
          <line x1="12" y1="3" x2="12" y2="21" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'trim':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="6.5" cy="7.5" r="2.5" stroke={color} strokeWidth="2.2" />
          <circle cx="6.5" cy="16.5" r="2.5" stroke={color} strokeWidth="2.2" />
          <line x1="8.5" y1="9" x2="19.5" y2="17" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8.5" y1="15" x2="19.5" y2="7" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'audio':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <line x1="4" y1="10" x2="4" y2="14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="8" y1="6" x2="8" y2="18" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="4" x2="12" y2="20" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="16" y1="7" x2="16" y2="17" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="20" y1="10" x2="20" y2="14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'mp4':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke={color} strokeWidth="2.2" />
          <polygon points="10,9 16,12 10,15" fill={color} />
        </svg>
      );
    case 'uiux':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke={color} strokeWidth="2.2" />
          <line x1="3" y1="9.5" x2="21" y2="9.5" stroke={color} strokeWidth="2.2" />
          <rect x="6" y="12.5" width="5" height="4.5" rx="1" fill={color} />
          <line x1="13.5" y1="13.5" x2="18" y2="13.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="13.5" y1="16.5" x2="17" y2="16.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'compose':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <polygon points="12,3 21,8 12,13 3,8" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
          <polyline points="3,12.5 12,17.5 21,12.5" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
          <polyline points="3,17 12,21.5 21,17" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3L4.5 6.2V11.5C4.5 16.4 7.7 20.8 12 22C16.3 20.8 19.5 16.4 19.5 11.5V6.2L12 3Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polyline points="8.5,12.2 11,14.8 15.8,9.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sync':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M20 11A8 8 0 0 0 6.2 5.5L4 7.7" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <polyline points="4,3.5 4,7.8 8.3,7.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 13A8 8 0 0 0 17.8 18.5L20 16.3" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <polyline points="20,20.5 20,16.2 15.7,16.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'test':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" />
          <polyline points="8.5,12.5 11,15 15.8,9.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'subscribe':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.6 6 4.5 8.5 4.5C10.1 4.5 11.4 5.3 12 6.5C12.6 5.3 13.9 4.5 15.5 4.5C18 4.5 20 6.6 20 9.2C20 15.2 12 20.5 12 20.5Z"
            stroke={color}
            strokeWidth="2.2"
            fill={color}
            fillOpacity="0.18"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const VoiceoverFocusStrip: React.FC<{
  cues: FocusCue[];
  audioDurationFrames: number;
  bottom?: number;
}> = ({ cues, audioDurationFrames, bottom = 152 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (cues.length === 0) return null;

  const usableFrames = Math.max(1, audioDurationFrames - 12);
  const perCue = usableFrames / cues.length;
  const activeIdx = Math.min(cues.length - 1, Math.floor(frame / perCue));
  const localFrame = frame - activeIdx * perCue;

  const popSpring = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  return (
    <>
      {cues.map((_, idx) =>
        idx === 0 ? null : (
          <Sequence
            key={`sfx-${idx}`}
            from={Math.round(idx * perCue)}
            durationInFrames={14}
          >
            <Audio src={staticFile('sfx_pop.wav')} volume={0.32} />
          </Sequence>
        )
      )}

      <div
        style={{
          position: 'absolute',
          bottom,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          zIndex: 38,
          maxWidth: 1640,
        }}
      >
        {cues.map((cue, idx) => {
          const isActive = idx === activeIdx;
          const isDone = idx < activeIdx;
          const palette = ACCENT_PALETTE[cue.accent ?? 'blue'];
          const iconPulse = isActive ? 1 + Math.sin(frame / 6) * 0.08 : 1;
          const scale = isActive
            ? interpolate(popSpring, [0, 1], [0.9, 1.08])
            : isDone
              ? 0.96
              : 0.92;
          const translateY = isActive ? interpolate(popSpring, [0, 1], [12, -8]) : 0;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: isActive ? '12px 22px' : '10px 18px',
                borderRadius: 18,
                backgroundColor: isActive ? '#FFFFFF' : isDone ? palette.light : '#F8FAFF',
                border: isActive
                  ? `2.5px solid ${palette.main}`
                  : `1px solid ${isDone ? palette.border : '#E2E8F0'}`,
                boxShadow: isActive
                  ? `0 16px 36px ${palette.glow}, 0 6px 14px rgba(15, 23, 42, 0.08)`
                  : '0 6px 16px rgba(15, 23, 42, 0.04)',
                opacity: isActive ? 1 : isDone ? 0.78 : 0.45,
                transform: `translateY(${translateY}px) scale(${scale})`,
                fontFamily: FONT_FAMILY,
                whiteSpace: 'nowrap',
              }}
            >
              <div
                style={{
                  width: isActive ? 44 : 36,
                  height: isActive ? 44 : 36,
                  borderRadius: 12,
                  backgroundColor: isActive ? palette.light : '#FFFFFF',
                  border: `1px solid ${isActive ? palette.border : '#E2E8F0'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${iconPulse})`,
                }}
              >
                <FocusSvgIcon
                  type={cue.icon}
                  color={isActive || isDone ? palette.main : '#64748B'}
                  size={isActive ? 26 : 21}
                />
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: isActive ? 19 : 16,
                    fontWeight: 800,
                    color: isActive ? '#0F172A' : '#475569',
                  }}
                >
                  {isDone && <span style={{ color: '#16A34A', fontSize: 16 }}>✓</span>}
                  <span>{cue.label}</span>
                  {isActive && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: palette.main,
                        boxShadow: `0 0 10px ${palette.main}`,
                      }}
                    />
                  )}
                </div>
                {isActive && cue.sublabel ? (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: palette.main,
                      marginTop: 2,
                    }}
                  >
                    {cue.sublabel}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export const focusRingStyle = (
  isFocused: boolean,
  accent: FocusAccent = 'blue'
): React.CSSProperties => {
  if (!isFocused) return {};
  const palette = ACCENT_PALETTE[accent];
  return {
    outline: `3px solid ${palette.main}`,
    outlineOffset: 3,
    boxShadow: `0 18px 42px ${palette.glow}`,
  };
};
