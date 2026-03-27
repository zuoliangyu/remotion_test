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
import { CuteBackground, CuteHeading, UartMascot, Sparkle } from "../CuteElements";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

const summaryPoints = [
  { text: "UART 是最基础的串行通信协议之一", color: "#4ADE80" },
  { text: "仅需 TX 和 RX 两根线即可实现全双工通信", color: "#4ADE80" },
  { text: "数据帧 = 起始位 + 数据位 + (校验位) + 停止位", color: COLORS.primary },
  { text: "收发双方必须约定相同的波特率", color: "#FBBF24" },
  { text: "广泛应用于嵌入式系统、传感器和工业控制", color: COLORS.lavender },
];

export const SummaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const outroStart = durationInFrames - 2 * fps;
  const outroProgress = interpolate(
    frame,
    [outroStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Mascot entrance for closing
  const mascotAppear = spring({
    frame: frame - 3 * fps,
    fps,
    config: { damping: 10 },
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <CuteBackground />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <CuteHeading number="07" title="总结" frame={frame} fps={fps} fontFamily={fontFamily} />

        {/* Summary points */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 900, marginBottom: 40 }}>
          {summaryPoints.map((point, i) => {
            const delay = 0.5 * fps + i * 0.3 * fps;
            const pointProgress = spring({
              frame: frame - delay,
              fps,
              config: { damping: 10 },
            });
            const safeProgress = Math.max(0, pointProgress);

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "20px 28px",
                  backgroundColor: "white",
                  borderRadius: 18,
                  borderLeft: `5px solid ${point.color}`,
                  opacity: safeProgress,
                  transform: `translateX(${interpolate(safeProgress, [0, 1], [50, 0])}px) scale(${interpolate(safeProgress, [0, 1], [0.95, 1])})`,
                  boxShadow: `0 4px 14px ${point.color}12`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 10,
                    backgroundColor: `${point.color}25`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path d="M3 8 L6.5 11.5 L13 4.5" fill="none" stroke={point.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{ fontSize: 22, color: COLORS.white, fontWeight: 400 }}>
                  {point.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing with mascot */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(
              frame,
              [3 * fps, 3.5 * fps],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ) * (1 - outroProgress),
            transform: `scale(${(1 - outroProgress * 0.1) * Math.max(0, mascotAppear)})`,
          }}
        >
          <UartMascot size={100} />
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: 28, color: COLORS.gray, textAlign: "center", fontWeight: 700 }}>
              感谢观看
            </div>
            {/* Sparkles around thank you text */}
            <svg
              width="300"
              height="100"
              style={{ position: "absolute", top: -30, left: -80, pointerEvents: "none" }}
            >
              <Sparkle x={20} y={30} size={10} delay={100} color={COLORS.yellow} />
              <Sparkle x={260} y={20} size={12} delay={105} color={COLORS.accent} />
              <Sparkle x={140} y={10} size={8} delay={110} color={COLORS.primary} />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
