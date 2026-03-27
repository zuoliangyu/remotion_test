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
import { CuteBackground, CuteHeading, Sparkle, FloatingHeart } from "../CuteElements";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

export const WhatIsUartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: "🔌", title: "串行通信", desc: "一次传输一个比特", color: COLORS.primary },
    { icon: "🔄", title: "异步传输", desc: "无需共享时钟信号", color: COLORS.lavender },
    { icon: "↔️", title: "全双工", desc: "可同时收发数据", color: COLORS.green },
    { icon: "📐", title: "简单硬件", desc: "仅需两根数据线", color: COLORS.accent },
  ];

  const connectionProgress = interpolate(
    frame,
    [0.5 * fps, 1.5 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const dataFlowOffset = (frame * 4) % 200;

  return (
    <AbsoluteFill style={{ fontFamily, padding: 80 }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <CuteHeading number="01" title="什么是 UART？" frame={frame} fps={fps} fontFamily={fontFamily} />

        {/* Connection diagram */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 50,
          }}
        >
          {/* Device A - cute style */}
          <div
            style={{
              opacity: interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              }),
              transform: `translateX(${interpolate(frame, [0.3 * fps, 0.8 * fps], [-40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            }}
          >
            <svg width="220" height="160">
              <rect x="10" y="10" width="200" height="140" rx="24" fill="white" stroke={COLORS.primary} strokeWidth="3" />
              {/* Cute face on device A */}
              <circle cx="85" cy="60" r="6" fill={COLORS.white} />
              <circle cx="135" cy="60" r="6" fill={COLORS.white} />
              <path d="M 90 80 Q 110 95, 130 80" fill="none" stroke={COLORS.white} strokeWidth="2.5" strokeLinecap="round" />
              {/* Blush */}
              <ellipse cx="72" cy="75" rx="8" ry="5" fill={COLORS.accent} opacity={0.4} />
              <ellipse cx="148" cy="75" rx="8" ry="5" fill={COLORS.accent} opacity={0.4} />
              <text x="110" y="115" textAnchor="middle" fill={COLORS.white} fontSize="18" fontWeight="bold">设备 A</text>
              <text x="110" y="135" textAnchor="middle" fill={COLORS.gray} fontSize="14">(MCU)</text>
              {/* TX pin */}
              <circle cx="200" cy="55" r="8" fill={COLORS.green} opacity={0.8} />
              <text x="182" y="43" fill={COLORS.green} fontSize="12" fontWeight="bold">TX</text>
              {/* RX pin */}
              <circle cx="200" cy="105" r="8" fill={COLORS.yellow} opacity={0.8} />
              <text x="182" y="123" fill={`${COLORS.orange}`} fontSize="12" fontWeight="bold">RX</text>
            </svg>
          </div>

          {/* Connection lines with hearts */}
          <svg width="360" height="160" style={{ overflow: "visible" }}>
            <line x1="0" y1="55" x2={360 * connectionProgress} y2="105" stroke={COLORS.green} strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" />
            <line x1={360 * (1 - connectionProgress)} y1="55" x2="360" y2="105" stroke={COLORS.yellow} strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" />

            {/* Data bits as cute dots */}
            {connectionProgress > 0.8 &&
              [0, 1, 2, 3].map((i) => {
                const x = (dataFlowOffset + i * 50) % 360;
                const y = 55 + (x / 360) * 50;
                return (
                  <React.Fragment key={`tx-${i}`}>
                    <circle cx={x} cy={y - 8} r={8} fill={`${COLORS.green}60`} />
                    <text x={x} y={y - 4} fill={COLORS.green} fontSize="11" fontWeight="bold" textAnchor="middle">{i % 2}</text>
                  </React.Fragment>
                );
              })}
            {connectionProgress > 0.8 &&
              [0, 1, 2, 3].map((i) => {
                const x = 360 - ((dataFlowOffset + i * 50) % 360);
                const y = 55 + ((360 - x) / 360) * 50;
                return (
                  <React.Fragment key={`rx-${i}`}>
                    <circle cx={x} cy={y + 14} r={8} fill={`${COLORS.yellow}60`} />
                    <text x={x} y={y + 18} fill={`${COLORS.orange}`} fontSize="11" fontWeight="bold" textAnchor="middle">{(i + 1) % 2}</text>
                  </React.Fragment>
                );
              })}

            {/* Labels */}
            {connectionProgress > 0.5 && (
              <>
                <rect x="130" y="28" width="100" height="26" rx="13" fill={`${COLORS.green}20`} />
                <text x="180" y="46" textAnchor="middle" fill={COLORS.green} fontSize="14" fontWeight="bold">TX → RX</text>
                <rect x="130" y="118" width="100" height="26" rx="13" fill={`${COLORS.yellow}20`} />
                <text x="180" y="136" textAnchor="middle" fill={`${COLORS.orange}`} fontSize="14" fontWeight="bold">RX ← TX</text>
              </>
            )}

            {/* Hearts between devices */}
            {connectionProgress > 0.9 && (
              <>
                <FloatingHeart x={180} y={75} size={12} delay={50} color={COLORS.accent} />
              </>
            )}
          </svg>

          {/* Device B - cute style */}
          <div
            style={{
              opacity: interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              }),
              transform: `translateX(${interpolate(frame, [0.3 * fps, 0.8 * fps], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            }}
          >
            <svg width="220" height="160">
              <rect x="10" y="10" width="200" height="140" rx="24" fill="white" stroke={COLORS.lavender} strokeWidth="3" />
              {/* Cute face on device B */}
              <circle cx="85" cy="60" r="6" fill={COLORS.white} />
              <circle cx="135" cy="60" r="6" fill={COLORS.white} />
              <path d="M 90 80 Q 110 95, 130 80" fill="none" stroke={COLORS.white} strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="72" cy="75" rx="8" ry="5" fill={COLORS.accent} opacity={0.4} />
              <ellipse cx="148" cy="75" rx="8" ry="5" fill={COLORS.accent} opacity={0.4} />
              <text x="110" y="115" textAnchor="middle" fill={COLORS.white} fontSize="18" fontWeight="bold">设备 B</text>
              <text x="110" y="135" textAnchor="middle" fill={COLORS.gray} fontSize="14">(传感器)</text>
              <circle cx="20" cy="55" r="8" fill={COLORS.yellow} opacity={0.8} />
              <text x="32" y="43" fill={`${COLORS.orange}`} fontSize="12" fontWeight="bold">RX</text>
              <circle cx="20" cy="105" r="8" fill={COLORS.green} opacity={0.8} />
              <text x="32" y="123" fill={COLORS.green} fontSize="12" fontWeight="bold">TX</text>
            </svg>
          </div>
        </div>

        {/* Feature cards - cute rounded style */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
          {features.map((feat, i) => {
            const delay = 1.5 * fps + i * 0.25 * fps;
            const cardProgress = spring({
              frame: frame - delay,
              fps,
              config: { damping: 10 },
            });
            return (
              <div
                key={i}
                style={{
                  backgroundColor: "white",
                  borderRadius: 24,
                  padding: "24px 28px",
                  width: 220,
                  opacity: Math.max(0, cardProgress),
                  transform: `translateY(${interpolate(Math.max(0, cardProgress), [0, 1], [30, 0])}px) scale(${interpolate(Math.max(0, cardProgress), [0, 1], [0.9, 1])})`,
                  border: `2px solid ${feat.color}40`,
                  boxShadow: `0 6px 24px ${feat.color}15`,
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 10 }}>{feat.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.white, marginBottom: 6 }}>{feat.title}</div>
                <div style={{ fontSize: 16, color: COLORS.gray }}>{feat.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
