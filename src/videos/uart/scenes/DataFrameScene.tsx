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

type FramePart = {
  label: string;
  bits: string;
  color: string;
  width: number;
  desc: string;
};

const frameParts: FramePart[] = [
  { label: "空闲", bits: "1", color: COLORS.gray, width: 80, desc: "高电平" },
  { label: "起始位", bits: "0", color: "#4ADE80", width: 100, desc: "下降沿触发" },
  { label: "数据位", bits: "01001000", color: COLORS.primary, width: 420, desc: "D0-D7 (LSB first)" },
  { label: "校验位", bits: "P", color: "#FBBF24", width: 100, desc: "奇/偶校验" },
  { label: "停止位", bits: "1", color: "#F87171", width: 100, desc: "高电平恢复" },
  { label: "空闲", bits: "1", color: COLORS.gray, width: 80, desc: "高电平" },
];

export const DataFrameScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const waveProgress = interpolate(frame, [1 * fps, 3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bitSequence = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1];
  const waveformPoints: string[] = [];
  const bitWidth = 70;
  const waveTop = 30;
  const waveBottom = 120;
  const startX = 100;

  bitSequence.forEach((bit, i) => {
    const x = startX + i * bitWidth;
    const y = bit === 1 ? waveTop : waveBottom;
    if (i === 0) {
      waveformPoints.push(`M ${x} ${y}`);
    } else {
      const prevBit = bitSequence[i - 1];
      if (prevBit !== bit) {
        waveformPoints.push(`L ${x} ${y}`);
      }
    }
    waveformPoints.push(`L ${x + bitWidth} ${y}`);
  });

  const fullPath = waveformPoints.join(" ");
  const pathLength = 2000;

  return (
    <AbsoluteFill style={{ fontFamily, padding: 80 }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <CuteHeading number="03" title="UART 数据帧结构" frame={frame} fps={fps} fontFamily={fontFamily} />

        {/* Waveform */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
          <svg width="1100" height="160">
            {/* Background card */}
            <rect x="40" y="5" width="1020" height="150" rx="20" fill="white" opacity={0.6} />

            <line x1="100" y1="30" x2="940" y2="30" stroke={COLORS.darkGray} strokeWidth="1" strokeDasharray="4 4" opacity={0.5} />
            <line x1="100" y1="120" x2="940" y2="120" stroke={COLORS.darkGray} strokeWidth="1" strokeDasharray="4 4" opacity={0.5} />
            <text x="55" y="37" fill={COLORS.gray} fontSize="15">高 (1)</text>
            <text x="55" y="127" fill={COLORS.gray} fontSize="15">低 (0)</text>

            <path
              d={fullPath}
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={pathLength}
              strokeDashoffset={pathLength * (1 - waveProgress)}
            />

            {waveProgress > 0.3 &&
              bitSequence.map((bit, i) => {
                const x = startX + i * bitWidth + bitWidth / 2;
                const bitOpacity = interpolate(
                  waveProgress,
                  [i / bitSequence.length, (i + 1) / bitSequence.length],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                return (
                  <React.Fragment key={i}>
                    <circle cx={x} cy={85} r={14} fill={`${COLORS.primary}15`} opacity={bitOpacity} />
                    <text x={x} y={90} textAnchor="middle" fill={COLORS.white} fontSize="17" fontWeight="bold" opacity={bitOpacity}>
                      {bit}
                    </text>
                  </React.Fragment>
                );
              })}
          </svg>
        </div>

        {/* Frame structure blocks */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 6, marginBottom: 50 }}>
          {frameParts.map((part, i) => {
            const delay = 1.8 * fps + i * 0.2 * fps;
            const blockProgress = spring({
              frame: frame - delay,
              fps,
              config: { damping: 10 },
            });
            const opacity = Math.max(0, blockProgress);

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity,
                  transform: `translateY(${interpolate(Math.max(0, blockProgress), [0, 1], [20, 0])}px) scale(${interpolate(Math.max(0, blockProgress), [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    width: part.width,
                    height: 80,
                    backgroundColor: "white",
                    border: `2.5px solid ${part.color}`,
                    borderRadius: 16,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 4,
                    boxShadow: `0 4px 12px ${part.color}20`,
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 700, color: part.color }}>{part.label}</div>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 900,
                      color: COLORS.white,
                      fontFamily: "monospace",
                      letterSpacing: part.bits.length > 2 ? 3 : 0,
                    }}
                  >
                    {part.bits}
                  </div>
                </div>
                <div style={{ fontSize: 13, color: COLORS.gray, marginTop: 10, textAlign: "center" }}>
                  {part.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 30,
            opacity: interpolate(frame, [3.5 * fps, 4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {[
            { label: "常见配置", value: "8N1 (8数据位, 无校验, 1停止位)" },
            { label: "字符示例", value: "'H' = 0x48 = 01001000" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: "16px 28px",
                border: `2px solid ${COLORS.primary}30`,
                boxShadow: `0 3px 10px ${COLORS.primary}10`,
              }}
            >
              <span style={{ color: COLORS.primary, fontWeight: 700 }}>{item.label}：</span>
              <span style={{ color: COLORS.white, fontFamily: "monospace" }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
