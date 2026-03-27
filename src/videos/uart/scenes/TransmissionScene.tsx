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
import { CuteBackground, CuteHeading } from "../CuteElements";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

const CHAR = "A";
const HEX = "0x41";
const DATA_BITS = [1, 0, 0, 0, 0, 0, 1, 0];
const FULL_BITS = [1, 0, ...DATA_BITS, 1, 1];

type Step = {
  label: string;
  desc: string;
  color: string;
  bitRange: [number, number];
};

const steps: Step[] = [
  { label: "空闲态", desc: "线路保持高电平", color: COLORS.gray, bitRange: [0, 0] },
  { label: "起始位", desc: "拉低信号，通知接收端", color: "#4ADE80", bitRange: [1, 1] },
  { label: "数据位", desc: `发送 '${CHAR}' = ${HEX} (LSB first)`, color: COLORS.primary, bitRange: [2, 9] },
  { label: "停止位", desc: "恢复高电平", color: "#F87171", bitRange: [10, 10] },
  { label: "完成", desc: "接收端完成采样校验", color: "#FBBF24", bitRange: [11, 11] },
];

export const TransmissionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const svgWidth = 1600;
  const svgHeight = 200;
  const waveTop = 40;
  const waveBottom = 140;
  const bitWidth = svgWidth / (FULL_BITS.length + 1);
  const startX = bitWidth * 0.5;

  const bitAnimStart = 1.0 * fps;
  const bitAnimEnd = 5.0 * fps;
  const totalBits = FULL_BITS.length;

  const revealedBits = interpolate(
    frame,
    [bitAnimStart, bitAnimEnd],
    [0, totalBits],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const buildWavePath = (numBits: number) => {
    const points: string[] = [];
    const n = Math.min(Math.ceil(numBits), totalBits);
    for (let i = 0; i < n; i++) {
      const x = startX + i * bitWidth;
      const y = FULL_BITS[i] === 1 ? waveTop : waveBottom;
      const xEnd = startX + (i + (i < n - 1 ? 1 : numBits - Math.floor(numBits))) * bitWidth;
      if (i === 0) {
        points.push(`M ${x} ${y}`);
      } else {
        const prevY = FULL_BITS[i - 1] === 1 ? waveTop : waveBottom;
        if (prevY !== y) points.push(`L ${x} ${y}`);
      }
      points.push(`L ${Math.min(xEnd, startX + n * bitWidth)} ${y}`);
    }
    return points.join(" ");
  };

  const stepAnimStart = 1.0 * fps;
  const stepDuration = (bitAnimEnd - bitAnimStart) / steps.length;

  const samplingStart = 5.5 * fps;
  const samplingProgress = interpolate(
    frame,
    [samplingStart, samplingStart + 1.5 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ fontFamily, padding: "60px 80px" }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginBottom: 30 }}>
          <CuteHeading number="04" title="传输流程" frame={frame} fps={fps} fontFamily={fontFamily} />
          <span style={{ fontSize: 24, color: COLORS.gray, fontWeight: 400 }}>
            发送字符 &apos;{CHAR}&apos; = {HEX}
          </span>
        </div>

        {/* TX / RX labels + Waveform */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 10 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.primary,
              backgroundColor: "white",
              padding: "8px 18px",
              borderRadius: 14,
              border: `2px solid ${COLORS.primary}40`,
              boxShadow: `0 3px 10px ${COLORS.primary}15`,
            }}
          >
            TX 发送端
          </div>

          <svg width={svgWidth} height={svgHeight} style={{ flexShrink: 0 }}>
            {/* Background card */}
            <rect x={startX - 10} y="10" width={totalBits * bitWidth + 20} height="180" rx="16" fill="white" opacity={0.5} />

            <line x1={startX} y1={waveTop} x2={startX + totalBits * bitWidth} y2={waveTop} stroke={COLORS.darkGray} strokeWidth="1" strokeDasharray="4 4" opacity={0.4} />
            <line x1={startX} y1={waveBottom} x2={startX + totalBits * bitWidth} y2={waveBottom} stroke={COLORS.darkGray} strokeWidth="1" strokeDasharray="4 4" opacity={0.4} />

            <path
              d={buildWavePath(revealedBits)}
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {FULL_BITS.map((bit, i) => {
              const bitOpacity = interpolate(
                revealedBits,
                [i, i + 1],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const x = startX + i * bitWidth + bitWidth / 2;
              return (
                <React.Fragment key={i}>
                  <circle cx={x} cy={95} r={13} fill={`${COLORS.primary}12`} opacity={bitOpacity} />
                  <text x={x} y={100} textAnchor="middle" fill={COLORS.white} fontSize="17" fontWeight="bold" opacity={bitOpacity}>
                    {bit}
                  </text>
                </React.Fragment>
              );
            })}

            {steps.map((step, si) => {
              const [from, to] = step.bitRange;
              const barX = startX + from * bitWidth;
              const barWidth = (to - from + 1) * bitWidth;
              const barOpacity = interpolate(revealedBits, [from, from + 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <React.Fragment key={si}>
                  <rect x={barX} y={waveBottom + 20} width={barWidth} height={8} rx={4} fill={step.color} opacity={barOpacity * 0.7} />
                  <text x={barX + barWidth / 2} y={waveBottom + 48} textAnchor="middle" fill={step.color} fontSize="13" fontWeight="700" opacity={barOpacity}>{step.label}</text>
                </React.Fragment>
              );
            })}

            {samplingProgress > 0 &&
              FULL_BITS.slice(1, -1).map((_, i) => {
                const bitIndex = i + 1;
                const arrowOpacity = interpolate(
                  samplingProgress,
                  [i / (FULL_BITS.length - 2), (i + 1) / (FULL_BITS.length - 2)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const cx = startX + bitIndex * bitWidth + bitWidth / 2;
                const cy = FULL_BITS[bitIndex] === 1 ? waveTop : waveBottom;
                return (
                  <React.Fragment key={`sample-${i}`}>
                    <circle cx={cx} cy={cy} r={6} fill={COLORS.accent} opacity={arrowOpacity} />
                    <circle cx={cx} cy={cy} r={10} fill="none" stroke={COLORS.accent} strokeWidth="1.5" opacity={arrowOpacity * 0.5} />
                    <line x1={cx} y1={waveTop - 15} x2={cx} y2={cy - 10} stroke={COLORS.accent} strokeWidth="1" strokeDasharray="3 3" opacity={arrowOpacity * 0.5} />
                  </React.Fragment>
                );
              })}
          </svg>

          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#4ADE80",
              backgroundColor: "white",
              padding: "8px 18px",
              borderRadius: 14,
              border: `2px solid ${COLORS.green}40`,
              boxShadow: `0 3px 10px ${COLORS.green}15`,
            }}
          >
            RX 接收端
          </div>
        </div>

        {/* Step-by-step progress */}
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 30 }}>
          {steps.map((step, i) => {
            const stepStart = stepAnimStart + i * stepDuration;
            const stepProgress = spring({
              frame: frame - stepStart,
              fps,
              config: { damping: 10 },
            });
            const opacity = Math.max(0, stepProgress);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  opacity,
                  transform: `translateY(${interpolate(Math.max(0, stepProgress), [0, 1], [15, 0])}px) scale(${interpolate(Math.max(0, stepProgress), [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    backgroundColor: "white",
                    border: `2.5px solid ${step.color}`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 16,
                    fontWeight: 900,
                    color: step.color,
                    boxShadow: `0 3px 8px ${step.color}20`,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: step.color }}>{step.label}</div>
                <div style={{ fontSize: 13, color: COLORS.gray, textAlign: "center", maxWidth: 170 }}>{step.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Sampling note */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 24,
            opacity: interpolate(frame, [samplingStart, samplingStart + 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              border: `2px solid ${COLORS.accent}40`,
              borderRadius: 16,
              padding: "12px 28px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: `0 3px 10px ${COLORS.accent}15`,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: COLORS.accent }} />
            <span style={{ fontSize: 17, color: COLORS.accent, fontWeight: 700 }}>采样时序</span>
            <span style={{ fontSize: 17, color: COLORS.white }}>接收端在每个 bit 的中间时刻采样，以获得最稳定的电平值</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
