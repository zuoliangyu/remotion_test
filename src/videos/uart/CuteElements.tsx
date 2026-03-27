import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./styles";

// Floating sparkle star
export const Sparkle: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 20, delay = 0, color = COLORS.yellow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const twinkle = spring({
    frame: frame - delay,
    fps,
    config: { damping: 8, stiffness: 80 },
  });
  const pulse = Math.sin((frame - delay) * 0.15) * 0.3 + 0.7;
  const rotation = interpolate(frame, [0, 4 * fps], [0, 360]);

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${Math.max(0, twinkle) * pulse})`}
      opacity={Math.max(0, twinkle) * pulse}
    >
      {/* 4-point star */}
      <path
        d={`M 0 ${-size / 2} L ${size * 0.15} ${-size * 0.15} L ${size / 2} 0 L ${size * 0.15} ${size * 0.15} L 0 ${size / 2} L ${-size * 0.15} ${size * 0.15} L ${-size / 2} 0 L ${-size * 0.15} ${-size * 0.15} Z`}
        fill={color}
      />
    </g>
  );
};

// Floating heart
export const FloatingHeart: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 16, delay = 0, color = COLORS.accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const floatY = Math.sin((frame - delay) * 0.08) * 8;
  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  return (
    <g
      transform={`translate(${x}, ${y + floatY}) scale(${Math.max(0, appear) * 0.8})`}
      opacity={Math.max(0, appear) * 0.8}
    >
      <path
        d={`M 0 ${size * 0.35} C ${-size * 0.5} ${-size * 0.2}, ${-size * 0.15} ${-size * 0.5}, 0 ${-size * 0.15} C ${size * 0.15} ${-size * 0.5}, ${size * 0.5} ${-size * 0.2}, 0 ${size * 0.35} Z`}
        fill={color}
      />
    </g>
  );
};

// Cute floating bubble
export const Bubble: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 24, delay = 0, color = COLORS.primary }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const floatY = Math.sin((frame - delay) * 0.06) * 12;
  const floatX = Math.cos((frame - delay) * 0.04) * 6;
  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15 },
  });

  return (
    <circle
      cx={x + floatX}
      cy={y + floatY}
      r={size / 2}
      fill={`${color}25`}
      stroke={`${color}50`}
      strokeWidth="1.5"
      opacity={Math.max(0, appear) * 0.6}
    />
  );
};

// Cute background with gradient and floating elements
export const CuteBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      width="1920"
      height="1080"
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#FFF5EB" />
          <stop offset="60%" stopColor="#FFECD2" />
          <stop offset="100%" stopColor="#FFE0BD" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#bgGrad)" />

      {/* Soft decorative circles */}
      <circle cx="150" cy="150" r="200" fill={`${COLORS.accent}10`} />
      <circle cx="1750" cy="900" r="250" fill={`${COLORS.primary}10`} />
      <circle cx="960" cy="540" r="350" fill={`${COLORS.lavender}08`} />

      {/* Sparkles */}
      <Sparkle x={120} y={80} size={16} delay={0} color={COLORS.yellow} />
      <Sparkle x={1800} y={120} size={14} delay={10} color={COLORS.accent} />
      <Sparkle x={300} y={900} size={12} delay={20} color={COLORS.primary} />
      <Sparkle x={1600} y={800} size={18} delay={15} color={COLORS.yellow} />
      <Sparkle x={800} y={100} size={10} delay={25} color={COLORS.lavender} />
      <Sparkle x={1100} y={950} size={14} delay={8} color={COLORS.mint} />

      {/* Floating hearts */}
      <FloatingHeart x={200} y={300} size={14} delay={5} color={COLORS.accent} />
      <FloatingHeart x={1700} y={500} size={12} delay={18} color={COLORS.peach} />
      <FloatingHeart x={100} y={700} size={10} delay={30} color={COLORS.accent} />

      {/* Bubbles */}
      <Bubble x={400} y={200} size={30} delay={12} color={COLORS.primary} />
      <Bubble x={1500} y={300} size={24} delay={22} color={COLORS.lavender} />
      <Bubble x={600} y={850} size={20} delay={35} color={COLORS.mint} />
      <Bubble x={1300} y={150} size={26} delay={8} color={COLORS.accent} />

      {/* Wavy dashed lines */}
      {[0, 1, 2].map((i) => {
        const waveOffset = frame * 0.5 + i * 100;
        const yBase = 200 + i * 350;
        const points = Array.from({ length: 20 }, (_, j) => {
          const px = j * 110 - waveOffset % 110;
          const py = yBase + Math.sin(j * 0.8 + i) * 20;
          return `${px},${py}`;
        }).join(" ");
        return (
          <polyline
            key={i}
            points={points}
            fill="none"
            stroke={`${[COLORS.accent, COLORS.primary, COLORS.lavender][i]}15`}
            strokeWidth="2"
            strokeDasharray="8 12"
          />
        );
      })}
    </svg>
  );
};

// UART cute mascot - a smiling chip with blush marks and sparkly eyes
export const UartMascot: React.FC<{
  size?: number;
  blink?: boolean;
}> = ({ size = 200, blink = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Blink animation
  const blinkCycle = frame % (4 * fps);
  const isBlinking = blink && blinkCycle > 3.5 * fps && blinkCycle < 3.7 * fps;

  // Gentle bob animation
  const bobY = Math.sin(frame * 0.08) * 4;

  const s = size / 200; // scale factor

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ transform: `translateY(${bobY}px)` }}
    >
      {/* Body - rounded square */}
      <rect
        x="40"
        y="40"
        width="120"
        height="120"
        rx="30"
        fill={COLORS.primary}
        opacity={0.9}
      />
      {/* Body highlight */}
      <rect
        x="45"
        y="45"
        width="110"
        height="50"
        rx="26"
        fill="white"
        opacity={0.2}
      />

      {/* Pins - cute rounded */}
      {[70, 100, 130].map((pos) => (
        <React.Fragment key={`pin-${pos}`}>
          <rect x={pos - 6} y="22" width="12" height="22" rx="6" fill={COLORS.yellow} />
          <rect x={pos - 6} y="156" width="12" height="22" rx="6" fill={COLORS.yellow} />
          <rect x="22" y={pos - 6} width="22" height="12" rx="6" fill={COLORS.yellow} />
          <rect x="156" y={pos - 6} width="22" height="12" rx="6" fill={COLORS.yellow} />
        </React.Fragment>
      ))}

      {/* Eyes */}
      {isBlinking ? (
        <>
          <line x1="72" y1="90" x2="88" y2="90" stroke={COLORS.white} strokeWidth="3" strokeLinecap="round" />
          <line x1="112" y1="90" x2="128" y2="90" stroke={COLORS.white} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Left eye */}
          <circle cx="80" cy="88" r="12" fill="white" />
          <circle cx="82" cy="86" r="7" fill={COLORS.white} />
          <circle cx="85" cy="83" r="3" fill="white" />
          {/* Right eye */}
          <circle cx="120" cy="88" r="12" fill="white" />
          <circle cx="122" cy="86" r="7" fill={COLORS.white} />
          <circle cx="125" cy="83" r="3" fill="white" />
        </>
      )}

      {/* Blush marks */}
      <ellipse cx="65" cy="108" rx="12" ry="7" fill={COLORS.accent} opacity={0.5} />
      <ellipse cx="135" cy="108" rx="12" ry="7" fill={COLORS.accent} opacity={0.5} />

      {/* Smile */}
      <path
        d="M 85 112 Q 100 128, 115 112"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Label on body */}
      <text
        x="100"
        y="145"
        textAnchor="middle"
        fill="white"
        fontSize="14"
        fontWeight="bold"
        opacity={0.8}
      >
        UART
      </text>
    </svg>
  );
};

// Section heading with cute style
export const CuteHeading: React.FC<{
  number: string;
  title: string;
  frame: number;
  fps: number;
  fontFamily: string;
}> = ({ number, title, frame, fps, fontFamily }) => {
  const headingProgress = spring({ frame, fps, config: { damping: 12 } });

  return (
    <div
      style={{
        fontSize: 52,
        fontWeight: 900,
        color: COLORS.white,
        marginBottom: 50,
        transform: `translateX(${interpolate(Math.max(0, headingProgress), [0, 1], [-80, 0])}px) scale(${interpolate(Math.max(0, headingProgress), [0, 1], [0.9, 1])})`,
        opacity: Math.max(0, headingProgress),
        fontFamily,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span
        style={{
          color: "white",
          backgroundColor: COLORS.primary,
          borderRadius: 16,
          padding: "4px 16px",
          fontSize: 36,
        }}
      >
        {number}
      </span>
      {title}
    </div>
  );
};
