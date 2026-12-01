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

export type NodeIconKind =
  | 'trigger'
  | 'prompt'
  | 'router'
  | 'agent'
  | 'processor'
  | 'merge'
  | 'success';

export type NodeStageColor = 'amber' | 'blue' | 'cyan' | 'emerald';

export interface GraphNodeDef {
  id: string;
  label: string;
  subtitle: string;
  icon: NodeIconKind;
  stage: NodeStageColor;
  /** Center X on the 3200px virtual canvas */
  x: number;
  /** Center Y on the virtual canvas */
  y: number;
  /** Frame when the incoming energy pulse ignites this node */
  activateFrame: number;
  /** Optional status pill shown when active */
  beatCaption?: string;
}

export interface GraphEdgeDef {
  id: string;
  from: string;
  to: string;
  startFrame: number;
  endFrame: number;
  cometColor?: 'gold' | 'cyan';
}

export interface AINodeGraphPipelineProps {
  nodes: GraphNodeDef[];
  edges: GraphEdgeDef[];
  graphId: string;
  width?: number | string;
  height?: number;
  /** Virtual canvas dimensions (default 3200 x 720) */
  canvasWidth?: number;
  canvasHeight?: number;
  /** Optional overview zoom-out frame at the end of the pipeline */
  overviewFrame?: number;
  /** Enable procedural pulse & success SFX */
  enableSfx?: boolean;
  /** Optional top-left title inside the dark studio frame */
  studioTitle?: string;
}

const STAGE_COLORS: Record<
  NodeStageColor,
  { hex: string; glow: string; bgTint: string; label: string }
> = {
  amber: {
    hex: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.55)',
    bgTint: 'rgba(245, 158, 11, 0.14)',
    label: 'TRIGGER',
  },
  blue: {
    hex: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.55)',
    bgTint: 'rgba(59, 130, 246, 0.14)',
    label: 'ROUTER',
  },
  cyan: {
    hex: '#22D3EE',
    glow: 'rgba(34, 211, 238, 0.52)',
    bgTint: 'rgba(34, 211, 238, 0.14)',
    label: 'AI AGENT',
  },
  emerald: {
    hex: '#10B981',
    glow: 'rgba(16, 185, 129, 0.62)',
    bgTint: 'rgba(16, 185, 129, 0.16)',
    label: 'COMPLETE',
  },
};

const NODE_W = 280;
const NODE_H = 156;

const NodeSvgIcon: React.FC<{ kind: NodeIconKind; color: string; size?: number }> = ({
  kind,
  color,
  size = 38,
}) => {
  switch (kind) {
    case 'trigger':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={`${color}26`}
          />
        </svg>
      );
    case 'prompt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 20H8L18.5 9.5C19.328 8.672 19.328 7.328 18.5 6.5L17.5 5.5C16.672 4.672 15.328 4.672 14.5 5.5L4 16V20Z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
            fill={`${color}22`}
          />
          <path d="M12.5 7.5L16.5 11.5" stroke={color} strokeWidth="2.1" />
        </svg>
      );
    case 'router':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="12" r="2.5" stroke={color} strokeWidth="2.1" fill={`${color}33`} />
          <circle cx="18" cy="6" r="2.5" stroke={color} strokeWidth="2.1" fill={`${color}33`} />
          <circle cx="18" cy="18" r="2.5" stroke={color} strokeWidth="2.1" fill={`${color}33`} />
          <path
            d="M8.5 12H11.5C13 12 13.5 6 15.5 6M8.5 12H11.5C13 12 13.5 18 15.5 18"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'agent':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x="4"
            y="7"
            width="16"
            height="12"
            rx="3.5"
            stroke={color}
            strokeWidth="2.1"
            fill={`${color}22`}
          />
          <path d="M12 3V7" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="12" cy="2.5" r="1.2" fill={color} />
          <circle cx="9" cy="12.5" r="1.4" fill={color} />
          <circle cx="15" cy="12.5" r="1.4" fill={color} />
          <path d="M9.5 16H14.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'processor':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="3"
            stroke={color}
            strokeWidth="2.1"
            fill={`${color}22`}
          />
          <path
            d="M9 12L11.5 9.5M9 12L11.5 14.5M9 12H15M15 12L12.5 9.5M15 12L12.5 14.5"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'merge':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="6" r="2.3" stroke={color} strokeWidth="2.1" fill={`${color}28`} />
          <circle cx="6" cy="18" r="2.3" stroke={color} strokeWidth="2.1" fill={`${color}28`} />
          <circle cx="18" cy="12" r="2.7" stroke={color} strokeWidth="2.1" fill={`${color}35`} />
          <path
            d="M8.3 6C11.5 6 11.5 12 15.3 12M8.3 18C11.5 18 11.5 12 15.3 12"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'success':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" fill={`${color}28`} />
          <path
            d="M8 12.2L10.8 15L16.5 9.3"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const AINodeGraphPipeline: React.FC<AINodeGraphPipelineProps> = ({
  nodes,
  edges,
  graphId,
  width = 1240,
  height = 410,
  canvasWidth = 3200,
  canvasHeight = 680,
  overviewFrame,
  enableSfx = true,
  studioTitle = 'AI NODE-GRAPH PIPELINE',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numericWidth = typeof width === 'number' ? width : 1240;

  // Map nodes by id for fast lookup
  const nodeMap = new Map<string, GraphNodeDef>();
  for (const n of nodes) {
    nodeMap.set(n.id, n);
  }

  // Determine the currently focused node (latest activated node)
  let activeNode = nodes[0];
  for (const n of nodes) {
    if (frame >= n.activateFrame) {
      activeNode = n;
    }
  }

  // Smooth 2.5D virtual camera panning across the 3200px+ wide canvas
  const sortedByTime = [...nodes].sort((a, b) => a.activateFrame - b.activateFrame);
  const camTimes = sortedByTime.map((n) => n.activateFrame);
  const camXs = sortedByTime.map((n) => n.x);
  const camYs = sortedByTime.map((n) => n.y);

  // Deduplicate strictly increasing timestamps for interpolate()
  const inputRange: number[] = [];
  const xRange: number[] = [];
  const yRange: number[] = [];
  const scaleRange: number[] = [];

  for (let i = 0; i < camTimes.length; i++) {
    const t = camTimes[i];
    if (inputRange.length === 0 || t > inputRange[inputRange.length - 1]) {
      inputRange.push(t);
      xRange.push(camXs[i]);
      yRange.push(camYs[i]);
      scaleRange.push(0.92);
    }
  }

  const minX = Math.min(...nodes.map((n) => n.x)) - 220;
  const maxX = Math.max(...nodes.map((n) => n.x)) + 220;
  const graphSpanX = Math.max(800, maxX - minX);
  const fitScale = Math.min(0.86, (numericWidth * 0.92) / graphSpanX);
  const centerAllX = (minX + maxX) / 2;
  const centerAllY = canvasHeight / 2;

  if (
    overviewFrame !== undefined &&
    inputRange.length > 0 &&
    overviewFrame > inputRange[inputRange.length - 1]
  ) {
    inputRange.push(overviewFrame);
    xRange.push(centerAllX);
    yRange.push(centerAllY);
    scaleRange.push(fitScale);
  }

  const focusX =
    inputRange.length >= 2
      ? interpolate(frame, inputRange, xRange, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : xRange[0] ?? canvasWidth / 2;

  const focusY =
    inputRange.length >= 2
      ? interpolate(frame, inputRange, yRange, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : yRange[0] ?? canvasHeight / 2;

  const camScale =
    inputRange.length >= 2
      ? interpolate(frame, inputRange, scaleRange, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0.9;

  const translateX = numericWidth / 2 - focusX * camScale;
  const translateY = height / 2 - focusY * camScale + 12;

  const activeColor = STAGE_COLORS[activeNode?.stage ?? 'amber'];
  const captionText =
    activeNode?.beatCaption ?? `${activeNode?.label}: ${activeNode?.subtitle}`;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 24,
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #111318 0%, #171A21 100%)',
        border: '1.5px solid #2A2F3A',
        boxShadow: '0 24px 60px rgba(15, 23, 42, 0.35)',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Procedural SFX triggered when each comet hits a node */}
      {enableSfx &&
        nodes.map((n, idx) => {
          if (idx === 0 && n.activateFrame <= 2) return null;
          const isSuccess = n.stage === 'emerald' || n.icon === 'success';
          return (
            <Sequence
              key={`sfx-${n.id}`}
              from={Math.max(0, n.activateFrame)}
              durationInFrames={isSuccess ? 30 : 14}
            >
              <Audio
                src={staticFile(isSuccess ? 'sfx_success.wav' : 'sfx_pulse.wav')}
                volume={isSuccess ? 0.55 : 0.42}
              />
            </Sequence>
          );
        })}

      {/* Subtle Dark Dot Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.2) 1.25px, transparent 1.25px)',
          backgroundSize: '26px 26px',
          pointerEvents: 'none',
        }}
      />

      {/* Soft Radial Ambient Glow following active stage color */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 60% 55% at 50% 52%, ${activeColor.bgTint} 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      {/* 2.5D Virtual Camera Layer */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: canvasWidth,
          height: canvasHeight,
          transformOrigin: '0 0',
          transform: `translate(${translateX}px, ${translateY}px) scale(${camScale})`,
        }}
      >
        {/* SVG Cubic Bezier Pipelines & Comet Pulses */}
        <svg
          width={canvasWidth}
          height={canvasHeight}
          style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
        >
          <defs>
            <filter id={`${graphId}-glow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {edges.map((edge) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const x1 = fromNode.x + NODE_W / 2;
            const y1 = fromNode.y;
            const x2 = toNode.x - NODE_W / 2;
            const y2 = toNode.y;
            const dx = Math.abs(x2 - x1) * 0.5;
            const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

            const edgeProgress = interpolate(
              frame,
              [edge.startFrame, edge.endFrame],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const isTraveling = frame >= edge.startFrame && frame <= edge.endFrame + 8;
            const isLit = frame >= edge.endFrame;
            const cometHex = edge.cometColor === 'cyan' ? '#38BDF8' : '#FBBF24';

            // Approximate path length for dash animation
            const approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.18;
            const cometLen = 95;
            const cometOffset = interpolate(
              edgeProgress,
              [0, 1],
              [approxLen + cometLen, -cometLen]
            );

            return (
              <g key={edge.id}>
                {/* Dim base pipeline */}
                <path
                  d={d}
                  fill="none"
                  stroke="#2A2F3A"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />

                {/* Illuminated active pipeline */}
                {(isTraveling || isLit) && (
                  <path
                    d={d}
                    fill="none"
                    stroke={cometHex}
                    strokeOpacity={isLit ? 0.42 : 0.25}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                )}

                {/* Glowing Comet Light-Pulse */}
                {isTraveling && (
                  <path
                    d={d}
                    fill="none"
                    stroke={cometHex}
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeDasharray={`${cometLen} ${approxLen + cometLen}`}
                    strokeDashoffset={cometOffset}
                    filter={`url(#${graphId}-glow)`}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Glassmorphism Nodes */}
        {nodes.map((node) => {
          const isActive = frame >= node.activateFrame;
          const igniteSpring = spring({
            frame: Math.max(0, frame - node.activateFrame),
            fps,
            config: { damping: 13, stiffness: 150 },
          });

          const palette = STAGE_COLORS[node.stage];
          const nodeScale = isActive ? interpolate(igniteSpring, [0, 1], [0.94, 1.03]) : 0.96;
          const borderColor = isActive ? palette.hex : '#2A2F3A';
          const iconColor = isActive ? palette.hex : '#64748B';

          // Expanding circular shockwave light rays for Success node
          const shockProgress =
            node.stage === 'success' && isActive
              ? interpolate(
                  (frame - node.activateFrame) % 90,
                  [0, 75],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                )
              : 0;

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                left: node.x - NODE_W / 2,
                top: node.y - NODE_H / 2,
                width: NODE_W,
                height: NODE_H,
                transform: `scale(${nodeScale})`,
              }}
            >
              {/* Shockwave rings on final Emerald Success node */}
              {node.stage === 'success' && isActive && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      inset: -18,
                      borderRadius: 30,
                      border: `2px solid ${palette.hex}`,
                      opacity: interpolate(shockProgress, [0, 0.2, 1], [0.85, 0.55, 0]),
                      transform: `scale(${interpolate(shockProgress, [0, 1], [0.95, 1.38])})`,
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: -8,
                      borderRadius: 26,
                      border: `1.5px solid #34D399`,
                      opacity: interpolate(shockProgress, [0, 0.3, 1], [0.7, 0.4, 0]),
                      transform: `scale(${interpolate(shockProgress, [0, 1], [0.95, 1.22])})`,
                      pointerEvents: 'none',
                    }}
                  />
                </>
              )}

              {/* Dark Glass Card */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 20,
                  backgroundColor: isActive ? 'rgba(30, 33, 40, 0.96)' : 'rgba(24, 27, 34, 0.85)',
                  border: `1.5px solid ${borderColor}`,
                  boxShadow: isActive
                    ? `0 0 28px ${palette.glow}, inset 0 1px 0 rgba(255,255,255,0.08)`
                    : '0 10px 24px rgba(0, 0, 0, 0.35)',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      backgroundColor: isActive ? palette.bgTint : 'rgba(42, 47, 58, 0.5)',
                      border: `1px solid ${isActive ? palette.hex : '#334155'}`,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <NodeSvgIcon kind={node.icon} color={iconColor} size={32} />
                  </div>

                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: isActive ? palette.bgTint : 'rgba(42, 47, 58, 0.5)',
                      color: isActive ? palette.hex : '#64748B',
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: 0.8,
                    }}
                  >
                    {isActive ? palette.label : 'IDLE'}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: isActive ? '#F8FAFC' : '#94A3B8',
                      lineHeight: 1.2,
                    }}
                  >
                    {node.label}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: isActive ? '#CBD5E1' : '#64748B',
                      marginTop: 4,
                    }}
                  >
                    {node.subtitle}
                  </div>
                </div>
              </div>

              {/* Input / Output Port Dots */}
              <div
                style={{
                  position: 'absolute',
                  left: -6,
                  top: NODE_H / 2 - 6,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: isActive ? palette.hex : '#2A2F3A',
                  border: '2px solid #111318',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: -6,
                  top: NODE_H / 2 - 6,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: isActive ? palette.hex : '#2A2F3A',
                  border: '2px solid #111318',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top Translucent Dark Caption Pill (#000000B3) + Powered by NH Developer Badge */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: 18,
          right: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '7px 16px',
            borderRadius: 999,
            backgroundColor: 'rgba(0, 0, 0, 0.70)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: activeColor.hex,
              boxShadow: `0 0 10px ${activeColor.hex}`,
            }}
          />
          <span style={{ fontSize: 13, fontWeight: 800, color: '#F8FAFC', letterSpacing: 0.4 }}>
            {studioTitle}:
          </span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#E2E8F0' }}>{captionText}</span>
        </div>

        <div
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: 'rgba(0, 0, 0, 0.70)',
            border: '1px solid rgba(255, 255, 255, 0.10)',
            fontSize: 12,
            fontWeight: 700,
            color: '#94A3B8',
          }}
        >
          Powered by <span style={{ color: '#38BDF8', fontWeight: 800 }}>NH Developer</span>
        </div>
      </div>
    </div>
  );
};
