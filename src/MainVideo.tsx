import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AntigravityLogoIcon,
  CheckBoltIcon,
  CloudPlayIcon,
  CodeLayersIcon,
  CrosshairIcon,
  FilmStudioIcon,
  LikeThumbIcon,
  MicWaveIcon,
  RocketLaunchIcon,
  SceneStepIcon,
  ShareNodesIcon,
  SparklesIcon,
  SubscribeBellIcon,
  TapIcon,
} from './Icons';

interface ClickMarker {
  centerX: number;
  centerY: number;
  boxW: number;
  boxH: number;
}

interface SceneConfig {
  id: number;
  stepLabel: string;
  title: string;
  highlightLabel: string;
  targetLabel: string;
  accentColor: string;
  image: string;
  audio: string;
  audioFrames: number;
  durationInFrames: number;
  marker: ClickMarker;
  vo: string;
}

const BREATHING_FRAMES = 8;

// Exact durations probed via ffprobe at 30fps + 8 frames breathing pause
export const SCENES: SceneConfig[] = [
  {
    id: 1,
    stepLabel: 'INTRO • APP LAUNCH',
    title: 'App Launch — NH Antigravity Mobile Icon',
    highlightLabel: 'Android phone se Full HD motion graphics video — app open se final MP4 tak.',
    targetLabel: 'NH Antigravity App Icon',
    accentColor: '#38BDF8',
    image: 'scene_1.jpg',
    audio: 'scene_1.mp3',
    audioFrames: 522,
    durationInFrames: 522 + BREATHING_FRAMES,
    marker: { centerX: 0.51, centerY: 0.421, boxW: 0.374, boxH: 0.155 },
    vo: 'Namaste dosto! Aaj main aapko sirf apne Android mobile screen par step by step dikhaunga ki NH Antigravity app se pro Full HD motion graphics video kaise banate hain, bilkul app open karne se lekar final MP4 video play hone tak!',
  },
  {
    id: 2,
    stepLabel: 'STEP 01',
    title: 'Main App Interface & Side Menu',
    highlightLabel: 'AI Chat, Remotion Cloud Render, ElevenLabs Studio aur 10 Pro Video Skills ek jagah.',
    targetLabel: 'Side Menu Tools & Skills',
    accentColor: '#6366F1',
    image: 'scene_2.jpg',
    audio: 'scene_2.mp3',
    audioFrames: 525,
    durationInFrames: 525 + BREATHING_FRAMES,
    marker: { centerX: 0.305, centerY: 0.405, boxW: 0.599, boxH: 0.04 },
    vo: 'Sabse pehle apne phone par NH Antigravity app open kijiye. Left side ka menu kholte hi aapko saare tools ek hi jagah mil jaate hain, jaise AI Chat, Remotion Cloud Render, ElevenLabs Voice Studio, aur 10 trending video editing skills.',
  },
  {
    id: 3,
    stepLabel: 'STEP 02',
    title: 'Paste Any Script in AI Chat',
    highlightLabel: 'ChatGPT, Gemini ya apni likhi script seedha AI Chat mein paste karke Send dabayein.',
    targetLabel: 'AI Chat Input & Send Button',
    accentColor: '#22D3EE',
    image: 'scene_3.jpg',
    audio: 'scene_3.mp3',
    audioFrames: 371,
    durationInFrames: 371 + BREATHING_FRAMES,
    marker: { centerX: 0.553, centerY: 0.879, boxW: 0.892, boxH: 0.135 },
    vo: 'Ab video banana bilkul aasan hai. Aap ChatGPT, Gemini, ya apni likhi hui koi bhi script seedha AI Chat ke input box mein paste kijiye aur Send button par tap kar dijiye.',
  },
  {
    id: 4,
    stepLabel: 'STEP 03',
    title: 'Smart VIDEO / CODE Choice Popup',
    highlightLabel: 'Smart intent popup mein video creation start karne ke liye VIDEO button chunein.',
    targetLabel: 'VIDEO Button',
    accentColor: '#A855F7',
    image: 'scene_4.jpg',
    audio: 'scene_4.mp3',
    audioFrames: 294,
    durationInFrames: 294 + BREATHING_FRAMES,
    marker: { centerX: 0.695, centerY: 0.621, boxW: 0.246, boxH: 0.044 },
    vo: 'Send dabate hi screen par ek smart popup aayega, CODE ya VIDEO. Kyunki humein video banana hai, toh yahan seedha VIDEO button par click kijiye.',
  },
  {
    id: 5,
    stepLabel: 'STEP 04',
    title: '1-Tap Video Workspace Setup',
    highlightLabel: 'Sirf ek tap mein complete Remotion video workspace automatically ready ho jaata hai.',
    targetLabel: 'Create Workspace Button',
    accentColor: '#10B981',
    image: 'scene_5.jpg',
    audio: 'scene_5.mp3',
    audioFrames: 419,
    durationInFrames: 419 + BREATHING_FRAMES,
    marker: { centerX: 0.596, centerY: 0.607, boxW: 0.46, boxH: 0.041 },
    vo: 'Agar aapne pehli baar video banana start kiya hai, toh app 1-Tap Create Workspace dikhayega. Bas ek click kijiye aur kuch hi seconds mein aapka complete video project workspace automatically ready ho jayega.',
  },
  {
    id: 6,
    stepLabel: 'STEP 05',
    title: 'Open In-App ElevenLabs Voice Studio',
    highlightLabel: 'Script ke sabhi scenes fetch hone ke baad free voiceover ke liye Studio open karein.',
    targetLabel: 'Open In-App ElevenLabs Studio',
    accentColor: '#3B82F6',
    image: 'scene_6.jpg',
    audio: 'scene_6.mp3',
    audioFrames: 328,
    durationInFrames: 328 + BREATHING_FRAMES,
    marker: { centerX: 0.5, centerY: 0.312, boxW: 0.637, boxH: 0.04 },
    vo: 'Ab aapki script ke sabhi scenes screen par fetch hokar aa jayenge. Free voiceover banane ke liye upar diye gaye Open In-App ElevenLabs Studio button par tap kijiye.',
  },
  {
    id: 7,
    stepLabel: 'STEP 06',
    title: 'ElevenLabs 1-Tap Paste, Generate & Auto-Save',
    highlightLabel: 'Scene select -> Paste -> Generate -> Download karte hi MP3 workspace mein auto-save.',
    targetLabel: 'Scene Chips & Auto-Save',
    accentColor: '#F59E0B',
    image: 'scene_7.jpg',
    audio: 'scene_7.mp3',
    audioFrames: 468,
    durationInFrames: 468 + BREATHING_FRAMES,
    marker: { centerX: 0.66, centerY: 0.059, boxW: 0.146, boxH: 0.033 },
    vo: 'ElevenLabs seedha app ke andar khul jayega. Apne free account se login kijiye, upar se Scene select karke Paste dabaiye, Generate par tap kijiye, aur Download karte hi aapka MP3 automatically workspace mein save ho jayega!',
  },
  {
    id: 8,
    stepLabel: 'STEP 07',
    title: 'Attach Original Screenshots & Click Marker',
    highlightLabel: 'Har scene mein screenshot attach karein aur red box se exact tap target mark karein.',
    targetLabel: 'Photo & Red Marker Editor',
    accentColor: '#EF4444',
    image: 'scene_8.jpg',
    audio: 'scene_8.mp3',
    audioFrames: 419,
    durationInFrames: 419 + BREATHING_FRAMES,
    marker: { centerX: 0.58, centerY: 0.428, boxW: 0.141, boxH: 0.047 },
    vo: 'Ab har scene card par Photo button dabakar apna original mobile screenshot attach kar dijiye. Aur kisi exact button par click animation dikhane ke liye Mark Exact Click khol kar red box set kar dijiye.',
  },
  {
    id: 9,
    stepLabel: 'STEP 08',
    title: 'AI Builds Complete Motion Graphics Video',
    highlightLabel: 'Screenshots, click markers, voiceover aur subtitles 100% sync hokar code tayyar.',
    targetLabel: 'Create Video Now',
    accentColor: '#EC4899',
    image: 'scene_9.jpg',
    audio: 'scene_9.mp3',
    audioFrames: 547,
    durationInFrames: 547 + BREATHING_FRAMES,
    marker: { centerX: 0.611, centerY: 0.794, boxW: 0.394, boxH: 0.043 },
    vo: 'Sab audio aur screenshots lagane ke baad Create Video Now par tap kijiye. Antigravity AI aapke sabhi mobile screenshots, red click markers, ElevenLabs voiceover aur subtitles ko 100 percent sync karke pura motion graphics code tayyar kar dega.',
  },
  {
    id: 10,
    stepLabel: 'STEP 09',
    title: '1-Tap Free Cloud Render & Final MP4 Play',
    highlightLabel: 'Cloud par Full HD 1080p MP4 render hokar sidha aapke phone mein play hota hai!',
    targetLabel: 'Play Exported Full HD MP4',
    accentColor: '#22C55E',
    image: 'scene_10.jpg',
    audio: 'scene_10.mp3',
    audioFrames: 606,
    durationInFrames: 606 + BREATHING_FRAMES,
    marker: { centerX: 0.57, centerY: 0.831, boxW: 0.615, boxH: 0.041 },
    vo: 'Aakhiri step mein Remotion Cloud Render open karke Start Free Cloud Render par click kijiye. Kuch hi minute mein Full HD 1080p MP4 cloud par render hokar sidha aapke phone mein play ho jayega! Video pasand aaya ho toh like kijiye aur NH Developer ko subscribe zaroor kijiye!',
  },
];

// Exact durations probed via ffprobe at 30fps (intro.mp3: 21.551s -> 647f, outro.mp3: 19.226s -> 577f) + breathing pause
export const INTRO_AUDIO_FRAMES = 647;
export const OUTRO_AUDIO_FRAMES = 577;
export const INTRO_DURATION_IN_FRAMES = INTRO_AUDIO_FRAMES + BREATHING_FRAMES; // 655f (~21.83s @ 30fps)
export const OUTRO_DURATION_IN_FRAMES = OUTRO_AUDIO_FRAMES + BREATHING_FRAMES; // 585f (~19.50s @ 30fps)

const SCENES_DURATION_IN_FRAMES = SCENES.reduce(
  (acc, scene) => acc + scene.durationInFrames,
  0
);

export const TOTAL_DURATION_IN_FRAMES =
  INTRO_DURATION_IN_FRAMES + SCENES_DURATION_IN_FRAMES + OUTRO_DURATION_IN_FRAMES;

interface CaptionChunk {
  text: string;
  startFrame: number;
  endFrame: number;
}

const buildCaptionChunks = (vo: string, audioFrames: number): CaptionChunk[] => {
  const words = vo.trim().split(/\s+/);
  const rawChunks: string[] = [];
  let i = 0;

  while (i < words.length) {
    const remaining = words.length - i;
    const chunkSize = remaining <= 4 ? remaining : remaining === 5 ? 3 : 3;
    rawChunks.push(words.slice(i, i + chunkSize).join(' '));
    i += chunkSize;
  }

  const totalChars = rawChunks.reduce((sum, c) => sum + c.length, 0);
  let cursorFrame = 4;
  const usableFrames = Math.max(30, audioFrames - 10);

  return rawChunks.map((text, idx) => {
    const share = (text.length / totalChars) * usableFrames;
    const startFrame = Math.round(cursorFrame);
    cursorFrame += share;
    const endFrame =
      idx === rawChunks.length - 1 ? audioFrames : Math.round(cursorFrame);
    return { text, startFrame, endFrame };
  });
};

const clamp = (val: number, min: number, max: number): number =>
  Math.min(Math.max(val, min), max);

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  baseX: ((i * 137.5) % 92) + 4,
  baseY: ((i * 73.1) % 88) + 6,
  size: 4 + (i % 4) * 2.5,
  speedX: (i % 2 === 0 ? 1 : -1) * (0.015 + (i % 5) * 0.006),
  speedY: 0.02 + (i % 4) * 0.008,
  phase: i * 1.1,
}));

const AmbientParticles: React.FC<{
  frame: number;
  accentColor: string;
  opacityScale?: number;
}> = ({ frame, accentColor, opacityScale = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
    {PARTICLES.map((p) => {
      const driftX = Math.sin(frame * p.speedX + p.phase) * 24;
      const driftY = Math.cos(frame * p.speedY + p.phase) * 28;
      const pulse = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.phase));
      return (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.baseX}%`,
            top: `${p.baseY}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.id % 3 === 0 ? '#FFFFFF' : accentColor,
            opacity: pulse * opacityScale,
            boxShadow: `0 0 ${p.size * 2.5}px ${accentColor}`,
            transform: `translate(${driftX}px, ${driftY}px)`,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

const StageCornerBrackets: React.FC<{
  accentColor: string;
  pulseScale: number;
}> = ({ accentColor, pulseScale }) => {
  const cornerStyle: React.CSSProperties = {
    position: 'absolute',
    width: 26,
    height: 26,
    borderColor: `${accentColor}88`,
    borderStyle: 'solid',
    pointerEvents: 'none',
  };
  return (
    <div
      style={{
        position: 'absolute',
        inset: -18,
        transform: `scale(${pulseScale})`,
        pointerEvents: 'none',
      }}
    >
      <div style={{ ...cornerStyle, top: 0, left: 0, borderWidth: '2.5px 0 0 2.5px', borderTopLeftRadius: 10 }} />
      <div style={{ ...cornerStyle, top: 0, right: 0, borderWidth: '2.5px 2.5px 0 0', borderTopRightRadius: 10 }} />
      <div style={{ ...cornerStyle, bottom: 0, left: 0, borderWidth: '0 0 2.5px 2.5px', borderBottomLeftRadius: 10 }} />
      <div style={{ ...cornerStyle, bottom: 0, right: 0, borderWidth: '0 2.5px 2.5px 0', borderBottomRightRadius: 10 }} />
    </div>
  );
};

const PointerCursor: React.FC<{ pressed: boolean }> = ({ pressed }) => (
  <svg
    width={44}
    height={44}
    viewBox="0 0 36 36"
    fill="none"
    style={{
      transform: `scale(${pressed ? 0.82 : 1})`,
      filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.7))',
    }}
  >
    <path
      d="M6 4L28 17.5L17.5 20.5L13.5 31L6 4Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
  </svg>
);

// Exact 722:1600 screenshot aspect ratio (0.45125) sized to fit 1080p stage cleanly
const PHONE_W = 397;
const PHONE_H = 880;
const BEZEL_PX = 9;
const CHASSIS_PX = 4;

const RealisticPhoneFrame: React.FC<{
  accentColor: string;
  tiltDeg: number;
  children: React.ReactNode;
}> = ({ accentColor, tiltDeg, children }) => {
  const bezelW = PHONE_W + BEZEL_PX * 2;
  const bezelH = PHONE_H + BEZEL_PX * 2;
  const outerW = bezelW + CHASSIS_PX * 2;
  const outerH = bezelH + CHASSIS_PX * 2;

  return (
    <div
      style={{
        width: outerW,
        height: outerH,
        position: 'relative',
        transform: `rotateY(${tiltDeg}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Right Side Hardware Buttons: Power & Volume Rocker */}
      <div
        style={{
          position: 'absolute',
          right: -4,
          top: 205,
          width: 4,
          height: 62,
          borderRadius: '0 3px 3px 0',
          background:
            'linear-gradient(180deg, #94A3B8 0%, #475569 50%, #1E293B 100%)',
          boxShadow: '1px 0 4px rgba(0, 0, 0, 0.6)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -4,
          top: 292,
          width: 4,
          height: 112,
          borderRadius: '0 3px 3px 0',
          background:
            'linear-gradient(180deg, #94A3B8 0%, #475569 50%, #1E293B 100%)',
          boxShadow: '1px 0 4px rgba(0, 0, 0, 0.6)',
        }}
      />

      {/* Left Side Subtle Action/SIM Accent */}
      <div
        style={{
          position: 'absolute',
          left: -3,
          top: 235,
          width: 3,
          height: 44,
          borderRadius: '3px 0 0 3px',
          background:
            'linear-gradient(180deg, #64748B 0%, #334155 60%, #0F172A 100%)',
          boxShadow: '-1px 0 3px rgba(0, 0, 0, 0.5)',
        }}
      />

      {/* Outer Brushed Titanium Chassis */}
      <div
        style={{
          width: outerW,
          height: outerH,
          borderRadius: 42,
          padding: CHASSIS_PX,
          background:
            'linear-gradient(145deg, #94A3B8 0%, #334155 20%, #64748B 48%, #1E293B 76%, #94A3B8 100%)',
          boxShadow: `0 34px 85px rgba(0, 0, 0, 0.82), 0 0 55px ${accentColor}2E, inset 0 1px 1.5px rgba(255, 255, 255, 0.5), inset 0 -1px 1.5px rgba(0, 0, 0, 0.7)`,
          position: 'relative',
        }}
      >
        {/* Inner Matte Black Display Bezel */}
        <div
          style={{
            width: bezelW,
            height: bezelH,
            borderRadius: 38,
            padding: BEZEL_PX,
            backgroundColor: '#05070C',
            boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
            position: 'relative',
          }}
        >
          {/* Top Earpiece Speaker Grille */}
          <div
            style={{
              position: 'absolute',
              top: 3,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 54,
              height: 3.5,
              borderRadius: 999,
              backgroundColor: '#1E293B',
              boxShadow: 'inset 0 1px 1px rgba(0, 0, 0, 0.9)',
              zIndex: 35,
            }}
          />

          {/* Screen Viewport (Exact 722:1600 Aspect Ratio) */}
          <div
            style={{
              width: PHONE_W,
              height: PHONE_H,
              borderRadius: 30,
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: '#0B1120',
            }}
          >
            {children}

            {/* Realistic Front Camera Punch-Hole */}
            <div
              style={{
                position: 'absolute',
                top: 9,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 13,
                height: 13,
                borderRadius: '50%',
                backgroundColor: '#020408',
                border: '1.5px solid rgba(100, 116, 139, 0.35)',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 32,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 35% 35%, rgba(56, 189, 248, 0.75), rgba(15, 23, 42, 0.96) 70%)',
                }}
              />
            </div>

            {/* Subtle Gorilla Glass Diagonal Reflection */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(118deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.02) 26%, transparent 46%)',
                pointerEvents: 'none',
                zIndex: 30,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const SceneView: React.FC<{ scene: SceneConfig; sceneIndex: number }> = ({
  scene,
  sceneIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { marker, audioFrames, durationInFrames } = scene;

  // Scene entrance & exit opacity
  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  // Phone 3D entrance
  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });
  const phoneTranslateY = interpolate(phoneSpring, [0, 1], [65, 0]);
  const phoneScale = interpolate(phoneSpring, [0, 1], [0.92, 1]);

  // Title & glass card springs
  const titleSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const cardSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 17, stiffness: 105 },
  });

  // Ken Burns + Target Zoom timeline (applied to the entire Mobile Frame, keeping screenshot standard)
  const cursorStart = Math.round(durationInFrames * 0.24);
  const cursorArrive = Math.round(durationInFrames * 0.48);
  const clickFrame = cursorArrive + 8;
  const zoomStart = cursorStart + 10;
  const zoomHoldEnd = Math.round(durationInFrames * 0.88);

  // Subtle breathing scale 1.0 -> 1.03 on the phone frame
  const kenBurnsScale = interpolate(frame, [0, durationInFrames], [1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Target zoom factor for the whole mobile frame
  const maxTargetZoom = marker.boxW > 0.7 ? 1.18 : marker.boxW > 0.45 ? 1.25 : 1.32;
  const zoomInProgress = interpolate(
    frame,
    [zoomStart, cursorArrive + 22],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const zoomOutProgress = interpolate(
    frame,
    [zoomHoldEnd, durationInFrames - 6],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const zoomWeight = zoomInProgress * (1 - zoomOutProgress);
  const activeScale = kenBurnsScale + (maxTargetZoom - 1) * zoomWeight;

  // Pan the whole mobile frame so the target area stays centered in the left stage without overlapping right text
  const targetPanX = clamp(
    (0.5 - marker.centerX) * PHONE_W * 0.22,
    -55,
    25
  );
  const targetPanY = clamp(
    (0.5 - marker.centerY) * PHONE_H * 0.58,
    -220,
    220
  );
  const panX = targetPanX * zoomWeight;
  const panY = targetPanY * zoomWeight;

  // Subtle 3D tilt that straightens during target zoom
  const tiltDeg = (1 - zoomWeight) * (sceneIndex % 2 === 0 ? 3.5 : -3.5);

  // Cursor glide from resting spot to exact marker center
  const cursorProgress = interpolate(frame, [cursorStart, cursorArrive], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const startX = marker.centerX > 0.5 ? 0.22 : 0.82;
  const startY = marker.centerY > 0.5 ? 0.25 : 0.86;
  const cursorX = interpolate(cursorProgress, [0, 1], [startX, marker.centerX]);
  const cursorY = interpolate(cursorProgress, [0, 1], [startY, marker.centerY]);
  const cursorOpacity =
    interpolate(frame, [cursorStart - 6, cursorStart + 6], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(
      frame,
      [durationInFrames - 18, durationInFrames - 6],
      [1, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );
  const isClicking = frame >= clickFrame && frame <= clickFrame + 9;

  // Animated Red Highlight Box
  const boxReveal = spring({
    frame: Math.max(0, frame - (cursorArrive - 12)),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const boxPulse = 1 + Math.sin(frame * 0.22) * 0.025;
  const boxOpacity =
    boxReveal *
    interpolate(
      frame,
      [durationInFrames - 16, durationInFrames - 4],
      [1, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );

  // Click Ripple
  const rippleProgress = interpolate(
    frame,
    [clickFrame, clickFrame + 32],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    }
  );
  const rippleVisible = frame >= clickFrame && frame <= clickFrame + 32;

  // Background ambient drift
  const bgScale = interpolate(frame, [0, durationInFrames], [1.12, 1.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgShiftX = interpolate(
    frame,
    [0, durationInFrames],
    [sceneIndex % 2 === 0 ? -18 : 18, sceneIndex % 2 === 0 ? 18 : -18]
  );

  // Kinetic captions
  const captions = React.useMemo(
    () => buildCaptionChunks(scene.vo, audioFrames),
    [scene.vo, audioFrames]
  );
  const activeCaption = captions.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );
  const captionWords = activeCaption ? activeCaption.text.split(' ') : [];
  const captionPop = activeCaption
    ? spring({
        frame: Math.max(0, frame - activeCaption.startFrame),
        fps,
        config: { damping: 15, stiffness: 220 },
      })
    : 0;

  // Side-screen continuous & staggered text animations
  const titleWords = React.useMemo(() => scene.title.split(' '), [scene.title]);
  const descWords = React.useMemo(
    () => scene.highlightLabel.split(' '),
    [scene.highlightLabel]
  );
  const cardFloatY = Math.sin(frame * 0.045) * 5;
  const clickSyncPop =
    frame >= clickFrame
      ? spring({
          frame: frame - clickFrame,
          fps,
          config: { damping: 10, stiffness: 240 },
        })
      : 0;
  const beatProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeBeatIdx = frame >= clickFrame + 16 ? 2 : frame >= cursorStart ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        backgroundColor: '#04070F',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        color: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile(scene.audio)} volume={1.0} />

      {/* Blurred Cinematic Screenshot Backdrop */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(scene.image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(44px) brightness(0.26) saturate(1.45)',
            transform: `scale(${bgScale}) translateX(${bgShiftX}px)`,
          }}
        />
      </AbsoluteFill>

      {/* Dark Vignette & Accent Glow Overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 28% 50%, ${scene.accentColor}26 0%, rgba(7, 11, 22, 0.72) 48%, rgba(3, 6, 14, 0.94) 100%)`,
        }}
      />

      {/* Subtle Tech Grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Deterministic Floating Particle Field */}
      <AmbientParticles
        frame={frame}
        accentColor={scene.accentColor}
        opacityScale={0.65}
      />

      {/* Main 2-Column Studio Stage */}
      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '44px 86px 68px 96px',
          gap: 72,
        }}
      >
        {/* LEFT STAGE: 3D Realistic Mobile Frame Zooms Together, Screenshot Stays Standard */}
        <div
          style={{
            width: PHONE_W + 44,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            perspective: 1400,
            position: 'relative',
            zIndex: 20,
            transform: `translate(${panX}px, ${panY + phoneTranslateY}px) scale(${phoneScale * activeScale})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Dynamic Radial Spotlight Behind Phone */}
          <div
            style={{
              position: 'absolute',
              width: PHONE_W + 160,
              height: PHONE_H + 120,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${scene.accentColor}30 0%, transparent 68%)`,
              transform: `scale(${1 + Math.sin(clickSyncPop * Math.PI) * 0.12})`,
              pointerEvents: 'none',
            }}
          />

          <StageCornerBrackets
            accentColor={scene.accentColor}
            pulseScale={1 + Math.sin(clickSyncPop * Math.PI) * 0.03}
          />

          <RealisticPhoneFrame accentColor={scene.accentColor} tiltDeg={tiltDeg}>
            {/* Standard 1:1 Screenshot + Pixel-Locked Overlays */}
            <div
              style={{
                width: PHONE_W,
                height: PHONE_H,
                position: 'relative',
              }}
            >
              <Img
                src={staticFile(scene.image)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />

                {/* Animated Red Highlight Box */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${(marker.centerX - marker.boxW / 2) * 100}%`,
                    top: `${(marker.centerY - marker.boxH / 2) * 100}%`,
                    width: `${marker.boxW * 100}%`,
                    height: `${marker.boxH * 100}%`,
                    border: '3px solid #FF2D55',
                    borderRadius: 10,
                    backgroundColor: 'rgba(255, 45, 85, 0.14)',
                    boxShadow:
                      '0 0 22px rgba(255, 45, 85, 0.72), inset 0 0 12px rgba(255, 45, 85, 0.35)',
                    opacity: boxOpacity,
                    transform: `scale(${interpolate(boxReveal, [0, 1], [1.18, 1]) * boxPulse})`,
                    pointerEvents: 'none',
                    zIndex: 12,
                  }}
                />

                {/* Click Ripple */}
                {rippleVisible && (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        left: `${marker.centerX * 100}%`,
                        top: `${marker.centerY * 100}%`,
                        width: 96,
                        height: 96,
                        borderRadius: '50%',
                        border: '3px solid #FF2D55',
                        transform: `translate(-50%, -50%) scale(${interpolate(rippleProgress, [0, 1], [0.2, 1.5])})`,
                        opacity: interpolate(rippleProgress, [0, 1], [0.95, 0]),
                        zIndex: 15,
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: `${marker.centerX * 100}%`,
                        top: `${marker.centerY * 100}%`,
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255, 255, 255, 0.35)',
                        transform: `translate(-50%, -50%) scale(${interpolate(rippleProgress, [0, 1], [0.15, 1.2])})`,
                        opacity: interpolate(rippleProgress, [0, 1], [0.85, 0]),
                        zIndex: 14,
                      }}
                    />
                  </>
                )}

                {/* Realistic Pointer Cursor */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${cursorX * 100}%`,
                    top: `${cursorY * 100}%`,
                    transform: 'translate(-16%, -12%)',
                    opacity: cursorOpacity,
                    zIndex: 25,
                    pointerEvents: 'none',
                  }}
                >
                  <PointerCursor pressed={isClicking} />
                </div>
              </div>
          </RealisticPhoneFrame>
        </div>

        {/* RIGHT STAGE: Animated Side-Screen Text & 3D Glass Card */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
            maxWidth: 1100,
            paddingBottom: 38,
          }}
        >
          {/* Animated Step Pill with Custom Feature Icon */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: titleSpring,
              transform: `translateX(${interpolate(titleSpring, [0, 1], [-32, 0])}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 46,
                height: 46,
                borderRadius: 14,
                background: `linear-gradient(135deg, ${scene.accentColor}33 0%, rgba(15, 23, 42, 0.9) 100%)`,
                border: `1.5px solid ${scene.accentColor}88`,
                boxShadow: `0 0 22px ${scene.accentColor}38`,
              }}
            >
              <SceneStepIcon
                sceneId={scene.id}
                size={24}
                color={scene.accentColor}
              />
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                background: `${scene.accentColor}22`,
                border: `1.5px solid ${scene.accentColor}88`,
                color: scene.accentColor,
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: 1.6,
                boxShadow: `0 0 24px ${scene.accentColor}26`,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: scene.accentColor,
                  boxShadow: `0 0 12px ${scene.accentColor}`,
                  transform: `scale(${1 + Math.sin(frame * 0.18) * 0.28})`,
                }}
              />
              {scene.stepLabel}
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: '#94A3B8',
                letterSpacing: 1,
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              SCENE {String(scene.id).padStart(2, '0')} / {SCENES.length}
            </span>
          </div>

          {/* Word-by-Word Kinetic Animated Title */}
          <h1
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.14,
              letterSpacing: -0.8,
              color: '#F8FAFC',
              textShadow: '0 8px 28px rgba(0, 0, 0, 0.55)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px 15px',
            }}
          >
            {titleWords.map((word, wIdx) => {
              const wordSpring = spring({
                frame: Math.max(0, frame - (5 + wIdx * 3)),
                fps,
                config: { damping: 14, stiffness: 150 },
              });
              const isAccentWord = wIdx >= titleWords.length - 2;
              return (
                <span
                  key={`${scene.id}-title-${wIdx}`}
                  style={{
                    display: 'inline-block',
                    opacity: wordSpring,
                    transform: `translateY(${interpolate(wordSpring, [0, 1], [24, 0])}px) scale(${interpolate(wordSpring, [0, 1], [0.92, 1])})`,
                    color: isAccentWord ? scene.accentColor : '#F8FAFC',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </h1>

          {/* Floating 3D Glass Feature Card with Animated Text & Progress Sweep */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              padding: '28px 34px',
              borderRadius: 28,
              background:
                'linear-gradient(135deg, rgba(30, 41, 59, 0.76) 0%, rgba(15, 23, 42, 0.88) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow:
                '0 24px 54px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              opacity: cardSpring,
              transform: `translateY(${interpolate(cardSpring, [0, 1], [34, 0]) + cardFloatY}px)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Animated Top Accent Sweep Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: 3,
                width: `${beatProgress}%`,
                background: `linear-gradient(90deg, ${scene.accentColor}, #FFFFFF)`,
                boxShadow: `0 0 14px ${scene.accentColor}`,
              }}
            />

            {/* Subtle Diagonal Glass Shimmer Sweep */}
            <div
              style={{
                position: 'absolute',
                top: -40,
                bottom: -40,
                width: 140,
                left: `${interpolate(frame % 150, [0, 150], [-25, 125])}%`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.06) 50%, transparent 100%)',
                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {/* Click-Synced Target Badge with Crosshair Icon */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '6px 16px',
                  borderRadius: 10,
                  backgroundColor:
                    frame >= clickFrame
                      ? 'rgba(255, 45, 85, 0.28)'
                      : 'rgba(255, 45, 85, 0.14)',
                  border: `1px solid rgba(255, 45, 85, ${frame >= clickFrame ? 0.85 : 0.48})`,
                  color: '#FDA4AF',
                  fontSize: 18,
                  fontWeight: 700,
                  transform: `scale(${1 + Math.sin(clickSyncPop * Math.PI) * 0.08})`,
                  boxShadow:
                    frame >= clickFrame
                      ? '0 0 20px rgba(255, 45, 85, 0.35)'
                      : 'none',
                }}
              >
                <CrosshairIcon
                  size={18}
                  color="#FF2D55"
                  style={{
                    transform: `rotate(${frame * 1.5}deg) scale(${1 + Math.sin(frame * 0.22) * 0.12})`,
                  }}
                />
                TARGET: {scene.targetLabel}
              </div>

              {/* Deterministic Voiceover Waveform */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 28,
                }}
              >
                {Array.from({ length: 16 }).map((_, barIdx) => {
                  const isSpeaking = frame < audioFrames;
                  const wave = isSpeaking
                    ? 0.35 +
                      0.65 *
                        Math.abs(Math.sin(frame * 0.28 + barIdx * 0.85))
                    : 0.18;
                  return (
                    <div
                      key={barIdx}
                      style={{
                        width: 4,
                        height: `${Math.round(wave * 26)}px`,
                        borderRadius: 4,
                        backgroundColor: scene.accentColor,
                        opacity: isSpeaking ? 0.9 : 0.35,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Word-by-Word Animated Description */}
            <p
              style={{
                margin: 0,
                fontSize: 28,
                lineHeight: 1.44,
                color: '#E2E8F0',
                fontWeight: 500,
                display: 'flex',
                flexWrap: 'wrap',
                gap: '4px 9px',
              }}
            >
              {descWords.map((word, dIdx) => {
                const descSpring = spring({
                  frame: Math.max(0, frame - (16 + dIdx * 2)),
                  fps,
                  config: { damping: 16, stiffness: 160 },
                });
                return (
                  <span
                    key={`${scene.id}-desc-${dIdx}`}
                    style={{
                      display: 'inline-block',
                      opacity: descSpring,
                      transform: `translateY(${interpolate(descSpring, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>

          {/* Animated Action Beat Strip with Custom SVG Icons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: cardSpring,
              transform: `translateY(${interpolate(cardSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            {(['01 • LOCATE', '02 • TAP TARGET', '03 • SYNCED'] as const).map(
              (beatLabel, bIdx) => {
                const isDoneOrActive = bIdx <= activeBeatIdx;
                const isCurrent = bIdx === activeBeatIdx;
                const iconColor = isDoneOrActive ? scene.accentColor : '#64748B';
                return (
                  <React.Fragment key={beatLabel}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '9px 18px',
                        borderRadius: 999,
                        fontSize: 15,
                        fontWeight: 700,
                        letterSpacing: 0.9,
                        backgroundColor: isCurrent
                          ? `${scene.accentColor}26`
                          : 'rgba(15, 23, 42, 0.72)',
                        border: `1.5px solid ${
                          isCurrent
                            ? scene.accentColor
                            : isDoneOrActive
                              ? 'rgba(255, 255, 255, 0.25)'
                              : 'rgba(255, 255, 255, 0.1)'
                        }`,
                        color: isDoneOrActive ? '#F8FAFC' : '#64748B',
                        transform: `scale(${isCurrent ? 1.05 : 1})`,
                        boxShadow: isCurrent
                          ? `0 0 20px ${scene.accentColor}38`
                          : 'none',
                      }}
                    >
                      {bIdx === 0 && <CrosshairIcon size={15} color={iconColor} />}
                      {bIdx === 1 && <TapIcon size={15} color={iconColor} />}
                      {bIdx === 2 && <CheckBoltIcon size={15} color={iconColor} />}
                      {beatLabel}
                    </div>
                    {bIdx < 2 && (
                      <div
                        style={{
                          width: 24,
                          height: 2,
                          borderRadius: 2,
                          backgroundColor:
                            bIdx < activeBeatIdx
                              ? scene.accentColor
                              : 'rgba(148, 163, 184, 0.22)',
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              }
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* Compact Smaller Kinetic Subtitles at Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 45,
          pointerEvents: 'none',
        }}
      >
        {activeCaption && (
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '5px 8px',
              padding: '9px 20px',
              borderRadius: 14,
              backgroundColor: 'rgba(2, 6, 23, 0.86)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 10px 26px rgba(0, 0, 0, 0.65)',
              transform: `scale(${interpolate(captionPop, [0, 1], [0.92, 1])})`,
              opacity: captionPop,
            }}
          >
            {captionWords.map((word, wIdx) => {
              const isEmphasized = wIdx === captionWords.length - 1;
              return (
                <span
                  key={`${activeCaption.startFrame}-${wIdx}`}
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: isEmphasized ? '#FACC15' : '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.9)',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const IntroView: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(
    frame,
    [INTRO_DURATION_IN_FRAMES - 14, INTRO_DURATION_IN_FRAMES],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const titleSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 105, mass: 0.9 },
  });
  const subSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const pipelineSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 15, stiffness: 105 },
  });
  const footerSpring = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  const glowPulse = 0.88 + 0.14 * Math.sin(frame * 0.08);
  const exitScale = interpolate(
    frame,
    [INTRO_DURATION_IN_FRAMES - 14, INTRO_DURATION_IN_FRAMES],
    [1, 1.035],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const barWidth = interpolate(
    frame,
    [12, INTRO_DURATION_IN_FRAMES - 12],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.linear,
    }
  );

  // Paced across ~21.8s (655 frames) so each pipeline card highlights in rhythm with intro voiceover
  const activeStepIdx = Math.min(
    3,
    Math.floor(
      interpolate(frame, [70, INTRO_AUDIO_FRAMES - 45], [0, 3.99], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );
  const isSpeaking = frame < INTRO_AUDIO_FRAMES;

  const pipelineSteps = [
    {
      step: '01',
      title: 'AI Script',
      desc: 'Paste & Auto-Split',
      color: '#38BDF8',
    },
    {
      step: '02',
      title: 'ElevenLabs Voice',
      desc: 'In-App MP3 Sync',
      color: '#818CF8',
    },
    {
      step: '03',
      title: 'Motion Code',
      desc: 'Markers & Captions',
      color: '#EC4899',
    },
    {
      step: '04',
      title: '1080p Cloud MP4',
      desc: '1-Tap Free Render',
      color: '#22C55E',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#04070F',
        opacity: sceneOpacity,
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <Audio src={staticFile('intro.mp3')} volume={1.0} />

      {/* Ambient Radial Orbs */}
      <div
        style={{
          position: 'absolute',
          width: 860,
          height: 860,
          borderRadius: '50%',
          top: -260,
          left: -160,
          background:
            'radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(56,189,248,0) 70%)',
          transform: `scale(${glowPulse})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          bottom: -260,
          right: -140,
          background:
            'radial-gradient(circle, rgba(168,85,247,0.24) 0%, rgba(168,85,247,0) 70%)',
          transform: `scale(${glowPulse})`,
        }}
      />

      {/* Subtle Tech Grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Deterministic Floating Particles */}
      <AmbientParticles frame={frame} accentColor="#38BDF8" opacityScale={0.9} />

      {/* Top Studio HUD & Live Voiceover Spectrum */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 30,
          opacity: badgeSpring,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 20px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.84)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 0 24px rgba(56, 189, 248, 0.2)',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#22C55E',
              boxShadow: '0 0 12px #22C55E',
              transform: `scale(${1 + Math.sin(frame * 0.18) * 0.28})`,
            }}
          />
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 1.8,
              color: '#E2E8F0',
            }}
          >
            NH ANTIGRAVITY STUDIO • 1080P 30FPS
          </span>
        </div>

        {/* Voiceover Audio Waveform */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.84)',
            border: '1.5px solid rgba(129, 140, 248, 0.45)',
          }}
        >
          <MicWaveIcon size={20} color="#818CF8" />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              height: 24,
            }}
          >
            {Array.from({ length: 14 }).map((_, barIdx) => {
              const wave = isSpeaking
                ? 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.28 + barIdx * 0.85))
                : 0.18;
              return (
                <div
                  key={barIdx}
                  style={{
                    width: 4,
                    height: `${Math.round(wave * 22)}px`,
                    borderRadius: 4,
                    backgroundColor: barIdx % 2 === 0 ? '#38BDF8' : '#818CF8',
                    opacity: isSpeaking ? 0.95 : 0.35,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Center Hero Content */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '44px 100px 56px',
          transform: `scale(${exitScale})`,
        }}
      >
        {/* Dual-Ring Orbital Logo Emblem */}
        <div
          style={{
            position: 'relative',
            width: 132,
            height: 132,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 22,
            opacity: badgeSpring,
            transform: `scale(${interpolate(badgeSpring, [0, 1], [0.55, 1])})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2.5px dashed rgba(56, 189, 248, 0.55)',
              transform: `rotate(${frame * 1.4}deg)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 12,
              borderRadius: '50%',
              border: '2px solid rgba(236, 72, 153, 0.45)',
              borderTopColor: '#38BDF8',
              borderBottomColor: '#818CF8',
              transform: `rotate(${-frame * 2.1}deg)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 18,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(56, 189, 248, 0.32) 0%, rgba(15, 23, 42, 0.94) 75%)',
              boxShadow: '0 0 48px rgba(56, 189, 248, 0.48)',
            }}
          />
          <AntigravityLogoIcon size={72} color="#38BDF8" secondaryColor="#EC4899" />
        </div>

        {/* Top Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '1.5px solid rgba(56, 189, 248, 0.6)',
            boxShadow: '0 0 30px rgba(56, 189, 248, 0.28)',
            marginBottom: 22,
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-20, 0])}px)`,
          }}
        >
          <SparklesIcon size={22} color="#38BDF8" />
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 2.2,
              color: '#BAE6FD',
            }}
          >
            NH ANTIGRAVITY • COMPLETE MOBILE GUIDE
          </span>
        </div>

        {/* Hero Title */}
        <div
          style={{
            textAlign: 'center',
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [36, 0])}px) scale(${interpolate(titleSpring, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.4,
              color: '#F8FAFC',
              textShadow: '0 10px 36px rgba(0, 0, 0, 0.65)',
            }}
          >
            Android Phone Se Pro
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: -1.4,
              background: 'linear-gradient(90deg, #38BDF8 0%, #818CF8 50%, #EC4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginTop: 4,
            }}
          >
            Motion Graphics Video
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            fontWeight: 600,
            color: '#CBD5E1',
            textAlign: 'center',
            maxWidth: 1080,
            opacity: subSpring,
            transform: `translateY(${interpolate(subSpring, [0, 1], [20, 0])}px)`,
          }}
        >
          App Open se Final Full HD 1080p MP4 Render Tak — Step by Step
        </div>

        {/* Animated 4-Step Workflow Pipeline Cards with Bold Custom Icons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginTop: 38,
            opacity: pipelineSpring,
            transform: `translateY(${interpolate(pipelineSpring, [0, 1], [26, 0])}px)`,
          }}
        >
          {pipelineSteps.map((item, idx) => {
            const isActive = idx === activeStepIdx;
            const isDone = idx < activeStepIdx;
            return (
              <React.Fragment key={item.step}>
                <div
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    width: 285,
                    padding: '18px 20px',
                    borderRadius: 22,
                    background: isActive
                      ? `linear-gradient(145deg, ${item.color}2A 0%, rgba(15, 23, 42, 0.94) 100%)`
                      : 'rgba(15, 23, 42, 0.84)',
                    border: `2px solid ${
                      isActive
                        ? item.color
                        : isDone
                          ? `${item.color}77`
                          : 'rgba(148, 163, 184, 0.25)'
                    }`,
                    boxShadow: isActive
                      ? `0 16px 38px rgba(0, 0, 0, 0.55), 0 0 32px ${item.color}44`
                      : '0 10px 24px rgba(0, 0, 0, 0.4)',
                    transform: `translateY(${
                      isActive ? -6 : Math.sin(frame * 0.08 + idx * 1.4) * 3
                    }px) scale(${isActive ? 1.04 : 1})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      backgroundColor: `${item.color}26`,
                      border: `1.5px solid ${item.color}88`,
                      boxShadow: `0 0 20px ${item.color}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx === 0 && <SparklesIcon size={28} color={item.color} />}
                    {idx === 1 && <MicWaveIcon size={28} color={item.color} />}
                    {idx === 2 && <CodeLayersIcon size={28} color={item.color} />}
                    {idx === 3 && <CloudPlayIcon size={28} color={item.color} />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 1.4,
                        color: item.color,
                      }}
                    >
                      STEP {item.step}
                    </span>
                    <span
                      style={{
                        fontSize: 21,
                        fontWeight: 800,
                        color: '#F8FAFC',
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: '#94A3B8',
                      }}
                    >
                      {item.desc}
                    </span>
                  </div>
                </div>
                {idx < pipelineSteps.length - 1 && (
                  <div
                    style={{
                      width: 30,
                      height: 3,
                      borderRadius: 3,
                      backgroundColor:
                        idx < activeStepIdx
                          ? item.color
                          : 'rgba(148, 163, 184, 0.25)',
                      boxShadow:
                        idx < activeStepIdx ? `0 0 10px ${item.color}` : 'none',
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom Launch Indicator & Progress Bar */}
        <div
          style={{
            marginTop: 34,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: footerSpring,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#E0F2FE',
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            <RocketLaunchIcon size={20} color="#38BDF8" />
            <span>NO PC NEEDED • 100% ANDROID WORKFLOW</span>
          </div>

          <div
            style={{
              width: 520,
              height: 6,
              borderRadius: 999,
              backgroundColor: 'rgba(148, 163, 184, 0.2)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${barWidth}%`,
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #38BDF8, #818CF8, #EC4899, #22C55E)',
                boxShadow: '0 0 14px rgba(56, 189, 248, 0.65)',
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const OutroView: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(
    frame,
    [OUTRO_DURATION_IN_FRAMES - 18, OUTRO_DURATION_IN_FRAMES],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const headlineSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 105 },
  });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const subButtonPulse = 1 + 0.04 * Math.sin(frame * 0.16);
  const isSpeaking = frame < OUTRO_AUDIO_FRAMES;

  // Sequentially highlight LIKE -> SUBSCRIBE -> SHARE across the ~19.5s outro voiceover
  const activeCtaIdx = Math.min(
    2,
    Math.floor(
      interpolate(frame, [55, OUTRO_AUDIO_FRAMES - 60], [0, 2.99], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );
  const outroProgress = interpolate(
    frame,
    [10, OUTRO_DURATION_IN_FRAMES - 14],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const ctaItems = [
    {
      title: 'LIKE',
      subtitle: 'Video Pasand Aaya?',
      accent: '#38BDF8',
    },
    {
      title: 'SUBSCRIBE',
      subtitle: 'NH Developer',
      accent: '#EF4444',
      featured: true,
    },
    {
      title: 'SHARE',
      subtitle: 'Doston Ke Saath',
      accent: '#22C55E',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#04070F',
        opacity: sceneOpacity,
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <Audio src={staticFile('outro.mp3')} volume={1.0} />

      {/* Ambient Radial Orbs */}
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          top: -240,
          right: -140,
          background:
            'radial-gradient(circle, rgba(34,197,94,0.22) 0%, rgba(34,197,94,0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          bottom: -240,
          left: -140,
          background:
            'radial-gradient(circle, rgba(236,72,153,0.22) 0%, rgba(236,72,153,0) 70%)',
        }}
      />

      {/* Subtle Tech Grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Celebratory Floating Particles */}
      <AmbientParticles frame={frame} accentColor="#22C55E" opacityScale={0.85} />

      {/* Top-Right Voiceover Audio Spectrum */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          right: 72,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(15, 23, 42, 0.84)',
          border: '1.5px solid rgba(34, 197, 94, 0.45)',
          zIndex: 30,
          opacity: badgeSpring,
        }}
      >
        <MicWaveIcon size={20} color="#22C55E" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 24 }}>
          {Array.from({ length: 14 }).map((_, barIdx) => {
            const wave = isSpeaking
              ? 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.28 + barIdx * 0.85))
              : 0.18;
            return (
              <div
                key={barIdx}
                style={{
                  width: 4,
                  height: `${Math.round(wave * 22)}px`,
                  borderRadius: 4,
                  backgroundColor: barIdx % 2 === 0 ? '#22C55E' : '#38BDF8',
                  opacity: isSpeaking ? 0.95 : 0.35,
                }}
              />
            );
          })}
        </div>
      </div>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 140px',
        }}
      >
        {/* Completion Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(20, 83, 45, 0.48)',
            border: '1.5px solid rgba(34, 197, 94, 0.7)',
            boxShadow: '0 0 28px rgba(34, 197, 94, 0.28)',
            marginBottom: 28,
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-22, 0])}px)`,
          }}
        >
          <CheckBoltIcon size={22} color="#22C55E" />
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 2,
              color: '#BBF7D0',
            }}
          >
            TUTORIAL COMPLETE • READY TO CREATE
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            textAlign: 'center',
            opacity: headlineSpring,
            transform: `translateY(${interpolate(headlineSpring, [0, 1], [36, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.1,
              color: '#F8FAFC',
              letterSpacing: -1.2,
            }}
          >
            Ab Aapki Baari!
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 32,
              fontWeight: 600,
              color: '#CBD5E1',
            }}
          >
            Apna Pehla Full HD Motion Video Aaj Hi Banayein
          </div>
        </div>

        {/* CTA Cards Row with Custom Animated SVG Icons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            marginTop: 46,
            opacity: ctaSpring,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [32, 0])}px)`,
          }}
        >
          {ctaItems.map((item, idx) => {
            const isHighlighted = idx === activeCtaIdx;
            return (
              <div
                key={item.title}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  width: item.featured ? 330 : 270,
                  padding: item.featured ? '28px 28px' : '24px 24px',
                  borderRadius: 24,
                  backgroundColor: item.featured
                    ? 'rgba(127, 29, 29, 0.46)'
                    : isHighlighted
                      ? `${item.accent}22`
                      : 'rgba(15, 23, 42, 0.85)',
                  border: `2px solid ${item.accent}`,
                  boxShadow:
                    item.featured || isHighlighted
                      ? `0 0 46px ${item.accent}55`
                      : `0 12px 30px rgba(0, 0, 0, 0.5), 0 0 18px ${item.accent}22`,
                  textAlign: 'center',
                  transform: item.featured
                    ? `scale(${subButtonPulse})`
                    : `translateY(${
                        isHighlighted ? -8 : Math.sin(frame * 0.08 + idx * 1.6) * 4
                      }px) scale(${isHighlighted ? 1.05 : 1})`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {(item.featured || isHighlighted) && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -20,
                      bottom: -20,
                      width: 90,
                      left: `${interpolate(frame % 90, [0, 90], [-35, 135])}%`,
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)',
                      transform: 'skewX(-18deg)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 18,
                    backgroundColor: `${item.accent}24`,
                    border: `1.5px solid ${item.accent}77`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  {idx === 0 && <LikeThumbIcon size={34} color={item.accent} />}
                  {idx === 1 && (
                    <SubscribeBellIcon
                      size={36}
                      color="#FFFFFF"
                      style={{
                        transform: `rotate(${Math.sin(frame * 0.25) * 12}deg)`,
                      }}
                    />
                  )}
                  {idx === 2 && <ShareNodesIcon size={34} color={item.accent} />}
                </div>
                <div
                  style={{
                    fontSize: item.featured ? 30 : 26,
                    fontWeight: 900,
                    letterSpacing: 1.5,
                    color: item.featured ? '#FFFFFF' : item.accent,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#E2E8F0',
                  }}
                >
                  {item.subtitle}
                </div>
              </div>
            );
          })}
        </div>

        {/* Thanks Line + Outro Progress Bar */}
        <div
          style={{
            marginTop: 38,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: ctaSpring,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: '#94A3B8',
            }}
          >
            <AntigravityLogoIcon size={28} color="#38BDF8" secondaryColor="#22C55E" />
            <span>THANKS FOR WATCHING • NH ANTIGRAVITY STUDIO</span>
          </div>

          <div
            style={{
              width: 440,
              height: 5,
              borderRadius: 999,
              backgroundColor: 'rgba(148, 163, 184, 0.2)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${outroProgress}%`,
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #38BDF8, #EF4444, #22C55E)',
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const globalProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isInTutorialScenes =
    frame >= INTRO_DURATION_IN_FRAMES &&
    frame < INTRO_DURATION_IN_FRAMES + SCENES_DURATION_IN_FRAMES;

  // Compute active scene index for top HUD dots (relative to tutorial scenes start)
  let accumulated = INTRO_DURATION_IN_FRAMES;
  let currentSceneIdx = 0;
  for (let i = 0; i < SCENES.length; i++) {
    if (frame >= accumulated) {
      currentSceneIdx = i;
    }
    accumulated += SCENES[i].durationInFrames;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#04070F' }}>
      <Series>
        <Series.Sequence durationInFrames={INTRO_DURATION_IN_FRAMES}>
          <IntroView />
        </Series.Sequence>
        {SCENES.map((scene, idx) => (
          <Series.Sequence
            key={scene.id}
            durationInFrames={scene.durationInFrames}
          >
            <SceneView scene={scene} sceneIndex={idx} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={OUTRO_DURATION_IN_FRAMES}>
          <OutroView />
        </Series.Sequence>
      </Series>

      {/* Top-Right Studio HUD (visible during tutorial scenes) */}
      {isInTutorialScenes && (
        <div
          style={{
            position: 'absolute',
            top: 32,
            right: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            zIndex: 50,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
        >
          {SCENES.map((s, idx) => (
            <div
              key={s.id}
              style={{
                width: idx === currentSceneIdx ? 22 : 8,
                height: 8,
                borderRadius: 999,
                backgroundColor:
                  idx === currentSceneIdx
                    ? s.accentColor
                    : idx < currentSceneIdx
                      ? 'rgba(255, 255, 255, 0.55)'
                      : 'rgba(255, 255, 255, 0.18)',
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.76)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            color: '#BAE6FD',
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1.2,
            fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          }}
        >
          <AntigravityLogoIcon size={18} color="#38BDF8" secondaryColor="#818CF8" />
          <span>NH ANTIGRAVITY • STUDIO</span>
        </div>
      </div>
      )}

      {/* Subtle Footer Credit & Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 22,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 19,
          fontWeight: 600,
          color: 'rgba(148, 163, 184, 0.85)',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          zIndex: 50,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <FilmStudioIcon size={18} color="#38BDF8" />
          Powered by NH Developer
        </span>
        <span>
          Full HD 1080p • 30fps • {Math.round(globalProgress)}%
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 6,
          width: `${globalProgress}%`,
          background: 'linear-gradient(90deg, #38BDF8, #6366F1, #EC4899)',
          zIndex: 50,
        }}
      />
    </AbsoluteFill>
  );
};
