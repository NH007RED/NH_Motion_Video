import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
  style?: React.CSSProperties;
}

export const AntigravityLogoIcon: React.FC<IconProps> = ({
  size = 28,
  color = '#38BDF8',
  secondaryColor = '#818CF8',
  style,
}) => {
  const rawId = React.useId();
  const gradId = `ag-grad-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{ display: 'block', flexShrink: 0, ...style }}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="13.5" stroke={color} strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="13.5" stroke={`url(#${gradId})`} strokeWidth="2.2" strokeDasharray="6 3" />
      <path
        d="M16 5.5L23.5 23.5L16 19.5L8.5 23.5L16 5.5Z"
        fill={`url(#${gradId})`}
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="14" r="2.3" fill="#0F172A" stroke="#FFFFFF" strokeWidth="0.8" />
    </svg>
  );
};

export const CodeLayersIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#EC4899',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'block', flexShrink: 0, ...style }}
  >
    <path
      d="M12 3L21 7.5L12 12L3 7.5L12 3Z"
      fill={color}
      fillOpacity="0.28"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M3 12L12 16.5L21 12"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 16.5L12 21L21 16.5"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RocketLaunchIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#38BDF8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'block', flexShrink: 0, ...style }}
  >
    <path
      d="M14.5 3.5C17.8 3.5 20.5 6.2 20.5 9.5C20.5 13.8 16 17.5 11.5 19L5 12.5C6.5 8 10.2 3.5 14.5 3.5Z"
      fill={color}
      fillOpacity="0.22"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <circle cx="14.5" cy="9.5" r="2" fill={color} />
    <path
      d="M5 12.5L3 14.5L6.5 15.5L8.5 17.5L9.5 21L11.5 19"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({
  size = 22,
  color = '#38BDF8',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z"
      fill={color}
      fillOpacity="0.22"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z"
      fill={color}
    />
  </svg>
);

export const MicWaveIcon: React.FC<IconProps> = ({
  size = 22,
  color = '#818CF8',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <rect
      x="9"
      y="3"
      width="6"
      height="11"
      rx="3"
      fill={color}
      fillOpacity="0.22"
      stroke={color}
      strokeWidth="1.8"
    />
    <path
      d="M5 11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M12 18V21M9 21H15" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const CloudPlayIcon: React.FC<IconProps> = ({
  size = 22,
  color = '#22C55E',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M7.5 18.5H17C19.4853 18.5 21.5 16.4853 21.5 14C21.5 11.714 19.7955 9.82615 17.5877 9.5389C16.8857 6.64761 14.2816 4.5 11.1765 4.5C7.54442 4.5 4.6 7.44442 4.6 11.0765C4.6 11.3516 4.61689 11.6227 4.64974 11.8891C3.13339 12.4841 2.06 13.9597 2.06 15.6857C2.06 17.24 3.32 18.5 4.87429 18.5H7.5Z"
      fill={color}
      fillOpacity="0.2"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M10.5 10.5L15 13L10.5 15.5V10.5Z" fill={color} />
  </svg>
);

export const CrosshairIcon: React.FC<IconProps> = ({
  size = 18,
  color = '#FF2D55',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="2.5" fill={color} />
    <path
      d="M12 2V5M12 19V22M2 12H5M19 12H22"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const TapIcon: React.FC<IconProps> = ({
  size = 16,
  color = '#FFFFFF',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M8 13V5.5C8 4.67157 8.67157 4 9.5 4C10.3284 4 11 4.67157 11 5.5V11M11 10.5C11 9.67157 11.6716 9 12.5 9C13.3284 9 14 9.67157 14 10.5V12M14 11.5C14 10.6716 14.6716 10 15.5 10C16.3284 10 17 10.6716 17 11.5V13M17 12.5C17 11.6716 17.6716 11 18.5 11C19.3284 11 20 11.6716 20 12.5V16.5C20 19.5376 17.5376 22 14.5 22H12.5C10.1 22 8.2 20.7 7.1 18.6L4.6 14.1C4.2 13.4 4.5 12.5 5.2 12.1C5.9 11.7 6.8 11.9 7.2 12.6L8 13Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckBoltIcon: React.FC<IconProps> = ({
  size = 16,
  color = '#22C55E',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="12" cy="12" r="9" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2" />
    <path
      d="M8.5 12.5L10.8 14.8L15.8 9.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LikeThumbIcon: React.FC<IconProps> = ({
  size = 34,
  color = '#38BDF8',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M7 10V20M7 10L10.6 4.2C11.1 3.4 12.2 3.3 12.8 3.9C13.3 4.4 13.5 5.1 13.3 5.8L12.5 9H18.2C19.5 9 20.5 10.2 20.2 11.5L18.8 17.8C18.5 19.1 17.4 20 16 20H7M7 10H4.5C3.7 10 3 10.7 3 11.5V18.5C3 19.3 3.7 20 4.5 20H7"
      fill={color}
      fillOpacity="0.2"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SubscribeBellIcon: React.FC<IconProps> = ({
  size = 36,
  color = '#FFFFFF',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M18 8.5C18 5.46243 15.3137 3 12 3C8.68629 3 6 5.46243 6 8.5C6 14 3.5 16 3.5 16H20.5C20.5 16 18 14 18 8.5Z"
      fill={color}
      fillOpacity="0.22"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 19C10.4 20.2 11.1 21 12 21C12.9 21 13.6 20.2 14 19"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="18.5" cy="5.5" r="2.5" fill="#FACC15" />
  </svg>
);

export const ShareNodesIcon: React.FC<IconProps> = ({
  size = 34,
  color = '#22C55E',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <circle cx="18" cy="5.5" r="2.8" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.9" />
    <circle cx="6" cy="12" r="2.8" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.9" />
    <circle cx="18" cy="18.5" r="2.8" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.9" />
    <path
      d="M8.5 10.7L15.5 6.8M8.5 13.3L15.5 17.2"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const FilmStudioIcon: React.FC<IconProps> = ({
  size = 18,
  color = '#38BDF8',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <rect x="3" y="5" width="18" height="14" rx="3" stroke={color} strokeWidth="1.8" />
    <path d="M10 9.5L15 12L10 14.5V9.5Z" fill={color} />
  </svg>
);

export const SceneStepIcon: React.FC<{
  sceneId: number;
  size?: number;
  color: string;
}> = ({ sceneId, size = 24, color }) => {
  switch (sceneId) {
    case 1:
      // App Launch: Smartphone + Rocket Spark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" stroke={color} strokeWidth="1.9" fill={color} fillOpacity="0.14" />
          <path d="M12 8L14.5 13.5L12 12.2L9.5 13.5L12 8Z" fill={color} />
          <circle cx="12" cy="18" r="1" fill={color} />
        </svg>
      );
    case 2:
      // Main Interface & Side Menu
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke={color} strokeWidth="1.9" />
          <path d="M9 4V20" stroke={color} strokeWidth="1.9" />
          <path d="M5.5 8.5H6.5M5.5 12H6.5M5.5 15.5H6.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <rect x="11.5" y="8" width="7" height="3.5" rx="1" fill={color} fillOpacity="0.35" />
          <rect x="11.5" y="13.5" width="5" height="2.5" rx="1" fill={color} />
        </svg>
      );
    case 3:
      // Paste Script in AI Chat
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 6.5C4 5.11929 5.11929 4 6.5 4H17.5C18.8807 4 20 5.11929 20 6.5V14.5C20 15.8807 18.8807 17 17.5 17H9L4.5 20.5V17.5C4.18 16.95 4 15.8 4 14.5V6.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M8.5 9.5H15.5M8.5 12.8H13" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 4:
      // Smart VIDEO / CODE Choice
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="14" rx="2.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.9" />
          <path d="M8.5 9.5L6 12L8.5 14.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 9.5L17.5 12L13 14.5V9.5Z" fill={color} />
        </svg>
      );
    case 5:
      // 1-Tap Workspace Setup
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3.5 7C3.5 5.61929 4.61929 4.5 6 4.5H9.5L11.5 6.8H18C19.3807 6.8 20.5 7.91929 20.5 9.3V17C20.5 18.3807 19.3807 19.5 18 19.5H6C4.61929 19.5 3.5 18.3807 3.5 17V7Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M13 10L10.5 13.5H13L11.5 17L15 13H12.5L13 10Z" fill={color} />
        </svg>
      );
    case 6:
      // Open ElevenLabs Studio
      return <MicWaveIcon size={size} color={color} />;
    case 7:
      // 1-Tap Generate & Auto-Save
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.5V14.5M12 14.5L8 10.5M12 14.5L16 10.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 16.5V18C4.5 19.3807 5.61929 20.5 7 20.5H17C18.3807 20.5 19.5 19.3807 19.5 18V16.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 8:
      // Attach Screenshots & Click Marker
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.9" />
          <circle cx="9" cy="9.5" r="1.6" fill={color} />
          <path d="M5.5 17L10.5 12.5L13.5 15L16 12.8L19 17" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 9:
      // AI Builds Complete Motion Graphics
      return <SparklesIcon size={size} color={color} />;
    case 10:
    default:
      // Cloud Render & Play
      return <CloudPlayIcon size={size} color={color} />;
  }
};
