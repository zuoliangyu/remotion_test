import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./styles";

export const Sparkle: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 18, delay = 0, color = COLORS.yellow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 80 },
  });
  const rotation = interpolate(frame, [0, 5 * fps], [0, 360]);
  const scale = Math.max(0, appear) * (0.8 + Math.sin((frame - delay) * 0.16) * 0.2);

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
      opacity={Math.max(0, appear)}
    >
      <path
        d={`M 0 ${-size / 2} L ${size * 0.18} ${-size * 0.18} L ${size / 2} 0 L ${size * 0.18} ${size * 0.18} L 0 ${size / 2} L ${-size * 0.18} ${size * 0.18} L ${-size / 2} 0 L ${-size * 0.18} ${-size * 0.18} Z`}
        fill={color}
      />
    </g>
  );
};

export const FloatingHeart: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 16, delay = 0, color = COLORS.accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14 },
  });
  const floatY = Math.sin((frame - delay) * 0.07) * 8;

  return (
    <g
      transform={`translate(${x}, ${y + floatY}) scale(${Math.max(0, appear) * 0.85})`}
      opacity={Math.max(0, appear) * 0.75}
    >
      <path
        d={`M 0 ${size * 0.36} C ${-size * 0.48} ${-size * 0.18}, ${-size * 0.2} ${-size * 0.52}, 0 ${-size * 0.2} C ${size * 0.2} ${-size * 0.52}, ${size * 0.48} ${-size * 0.18}, 0 ${size * 0.36} Z`}
        fill={color}
      />
    </g>
  );
};

export const Bubble: React.FC<{
  x: number;
  y: number;
  size?: number;
  delay?: number;
  color?: string;
}> = ({ x, y, size = 24, delay = 0, color = COLORS.primary }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16 },
  });
  const offsetX = Math.cos((frame - delay) * 0.04) * 6;
  const offsetY = Math.sin((frame - delay) * 0.06) * 12;

  return (
    <circle
      cx={x + offsetX}
      cy={y + offsetY}
      r={size / 2}
      fill={`${color}20`}
      stroke={`${color}4A`}
      strokeWidth="1.5"
      opacity={Math.max(0, appear) * 0.7}
    />
  );
};

export const CuteBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg width="1920" height="1080" style={{ position: "absolute", top: 0, left: 0 }}>
      <defs>
        <radialGradient id="adcDacBg" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#FFFDFB" />
          <stop offset="55%" stopColor="#FFF2E2" />
          <stop offset="100%" stopColor="#FFE6CC" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#adcDacBg)" />

      <circle cx="230" cy="170" r="210" fill={`${COLORS.accent}14`} />
      <circle cx="1710" cy="860" r="260" fill={`${COLORS.primary}14`} />
      <circle cx="980" cy="520" r="320" fill={`${COLORS.secondary}10`} />

      {[0, 1, 2].map((index) => {
        const offset = (frame * 0.9 + index * 120) % 180;
        const baseY = 180 + index * 280;
        const path = Array.from({ length: 15 }, (_, point) => {
          const x = point * 160 - offset;
          const y = baseY + Math.sin(point * 0.9 + index * 0.6) * 22;
          return `${x},${y}`;
        }).join(" ");

        return (
          <polyline
            key={index}
            points={path}
            fill="none"
            stroke={[`${COLORS.primary}20`, `${COLORS.accent}20`, `${COLORS.lavender}22`][index]}
            strokeWidth="3"
            strokeDasharray="14 16"
          />
        );
      })}

      <Sparkle x={120} y={98} color={COLORS.yellow} />
      <Sparkle x={1780} y={126} delay={12} color={COLORS.accent} />
      <Sparkle x={1520} y={840} delay={22} color={COLORS.secondary} />
      <Sparkle x={290} y={900} delay={30} color={COLORS.orange} />
      <FloatingHeart x={176} y={350} delay={8} />
      <FloatingHeart x={1680} y={420} delay={18} color={COLORS.orange} />
      <Bubble x={360} y={240} size={34} delay={12} />
      <Bubble x={1420} y={210} size={30} delay={18} color={COLORS.lavender} />
      <Bubble x={620} y={860} size={22} delay={30} color={COLORS.secondary} />
    </svg>
  );
};
