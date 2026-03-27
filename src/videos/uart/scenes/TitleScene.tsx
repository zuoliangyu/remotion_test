import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { COLORS } from "../styles";
import { CuteBackground, UartMascot, Sparkle } from "../CuteElements";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bouncy mascot entrance
  const mascotScale = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  // Title bouncy entrance
  const titleScale = spring({
    frame: frame - 0.3 * fps,
    fps,
    config: { damping: 10 },
  });
  const titleY = interpolate(Math.max(0, titleScale), [0, 1], [40, 0]);

  const subtitleOpacity = interpolate(frame, [0.8 * fps, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [0.8 * fps, 1.5 * fps], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative line with gradient
  const lineWidth = interpolate(frame, [0.5 * fps, 1.2 * fps], [0, 500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Extra sparkles around mascot
  const sparkleAppear = interpolate(frame, [1.2 * fps, 2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CuteBackground />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          zIndex: 1,
        }}
      >
        {/* Mascot with sparkles */}
        <div
          style={{
            transform: `scale(${Math.max(0, mascotScale)})`,
            marginBottom: 10,
            position: "relative",
          }}
        >
          <UartMascot size={180} />
          {/* Sparkles around mascot */}
          <svg
            width="300"
            height="300"
            style={{
              position: "absolute",
              top: -60,
              left: -60,
              pointerEvents: "none",
            }}
          >
            {sparkleAppear > 0 && (
              <>
                <Sparkle x={30} y={60} size={16} delay={36} color={COLORS.yellow} />
                <Sparkle x={270} y={50} size={14} delay={40} color={COLORS.accent} />
                <Sparkle x={20} y={200} size={12} delay={44} color={COLORS.primary} />
                <Sparkle x={280} y={220} size={16} delay={38} color={COLORS.yellow} />
                <Sparkle x={150} y={20} size={10} delay={48} color={COLORS.lavender} />
              </>
            )}
          </svg>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: COLORS.primary,
            transform: `translateY(${titleY}px) scale(${Math.max(0, titleScale)})`,
            letterSpacing: 12,
            textShadow: `0 4px 20px ${COLORS.primary}30`,
          }}
        >
          UART
        </div>

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            borderRadius: 2,
            background: `linear-gradient(90deg, transparent, ${COLORS.accent}, ${COLORS.primary}, ${COLORS.lavender}, transparent)`,
          }}
        />

        {/* Subtitle - Chinese */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: COLORS.gray,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            letterSpacing: 6,
          }}
        >
          通用异步收发传输器
        </div>
        {/* Subtitle - English */}
        <div
          style={{
            fontSize: 22,
            fontWeight: 400,
            color: `${COLORS.gray}99`,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            letterSpacing: 2,
            marginTop: 4,
          }}
        >
          Universal Asynchronous Receiver/Transmitter
        </div>
      </div>
    </AbsoluteFill>
  );
};
