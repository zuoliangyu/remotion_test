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

const baudRates = [
  { rate: "9600", common: true, desc: "低速设备, 传感器" },
  { rate: "19200", common: false, desc: "中速通信" },
  { rate: "38400", common: false, desc: "中速通信" },
  { rate: "57600", common: false, desc: "较快通信" },
  { rate: "115200", common: true, desc: "调试串口, 常用默认值" },
  { rate: "921600", common: false, desc: "高速数据传输" },
];

export const BaudRateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bitTimeHighlight = Math.floor((frame / (fps * 0.3)) % 10);

  return (
    <AbsoluteFill style={{ fontFamily, padding: 80 }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <CuteHeading number="05" title="波特率 (Baud Rate)" frame={frame} fps={fps} fontFamily={fontFamily} />

        <div style={{ display: "flex", gap: 50 }}>
          {/* Left: explanation */}
          <div style={{ flex: 1 }}>
            {/* Definition */}
            <div
              style={{
                opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                marginBottom: 35,
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.primary, marginBottom: 12 }}>
                定义
              </div>
              <div style={{ fontSize: 22, color: COLORS.white, lineHeight: 1.6 }}>
                波特率 = 每秒传输的符号(位)数
              </div>
              <div style={{ fontSize: 19, color: COLORS.gray, marginTop: 10, lineHeight: 1.6 }}>
                收发双方必须使用<span style={{ color: COLORS.accent, fontWeight: 700 }}>相同</span>的波特率才能正确通信
              </div>
            </div>

            {/* Formula */}
            <div
              style={{
                opacity: interpolate(frame, [1 * fps, 1.5 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                backgroundColor: "white",
                borderRadius: 20,
                padding: "22px 28px",
                border: `2px solid ${COLORS.primary}30`,
                marginBottom: 35,
                boxShadow: `0 4px 16px ${COLORS.primary}10`,
              }}
            >
              <div style={{ fontSize: 18, color: COLORS.gray, marginBottom: 10 }}>位时间计算：</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.white, fontFamily: "monospace" }}>
                T<sub>bit</sub> = 1 / Baud Rate
              </div>
              <div style={{ fontSize: 19, color: COLORS.primary, marginTop: 10, fontFamily: "monospace" }}>
                例: 9600 bps → T = 104.17 μs/bit
              </div>
            </div>

            {/* Timing diagram */}
            <div
              style={{
                opacity: interpolate(frame, [1.5 * fps, 2 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <svg width="600" height="120">
                {/* Background */}
                <rect x="20" y="5" width="570" height="110" rx="16" fill="white" opacity={0.5} />
                {Array.from({ length: 10 }).map((_, i) => {
                  const x = 30 + i * 55;
                  const isHigh = [0, 3, 5, 7, 9].includes(i);
                  const isHighlighted = i === bitTimeHighlight;
                  return (
                    <React.Fragment key={i}>
                      <rect
                        x={x}
                        y={isHigh ? 15 : 55}
                        width="52"
                        height="40"
                        fill={isHighlighted ? `${COLORS.primary}30` : `white`}
                        stroke={isHighlighted ? COLORS.primary : COLORS.darkGray}
                        strokeWidth={isHighlighted ? 2.5 : 1.5}
                        rx="10"
                      />
                      <text
                        x={x + 26}
                        y={isHigh ? 40 : 80}
                        textAnchor="middle"
                        fill={isHighlighted ? COLORS.primary : COLORS.gray}
                        fontSize="18"
                        fontWeight={isHighlighted ? "bold" : "normal"}
                      >
                        {isHigh ? "1" : "0"}
                      </text>
                      {isHighlighted && (
                        <>
                          <line x1={x} y1="105" x2={x + 52} y2="105" stroke={COLORS.accent} strokeWidth="2" strokeLinecap="round" />
                          <text x={x + 26} y="100" textAnchor="middle" fill={COLORS.accent} fontSize="12" fontWeight="bold">
                            T_bit
                          </text>
                        </>
                      )}
                    </React.Fragment>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Baud rate table */}
          <div
            style={{
              flex: 1,
              opacity: interpolate(frame, [1 * fps, 1.5 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.primary, marginBottom: 20 }}>
              常见波特率
            </div>
            {baudRates.map((item, i) => {
              const rowDelay = 1.5 * fps + i * 0.15 * fps;
              const rowProgress = spring({
                frame: frame - rowDelay,
                fps,
                config: { damping: 10 },
              });
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 20px",
                    marginBottom: 8,
                    backgroundColor: item.common ? `${COLORS.primary}12` : "white",
                    borderRadius: 16,
                    border: item.common ? `2px solid ${COLORS.primary}40` : `1.5px solid ${COLORS.darkGray}`,
                    opacity: Math.max(0, rowProgress),
                    transform: `translateX(${interpolate(Math.max(0, rowProgress), [0, 1], [30, 0])}px) scale(${interpolate(Math.max(0, rowProgress), [0, 1], [0.95, 1])})`,
                    boxShadow: item.common ? `0 3px 10px ${COLORS.primary}10` : "none",
                  }}
                >
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 900,
                      color: item.common ? COLORS.primary : COLORS.white,
                      width: 150,
                      fontFamily: "monospace",
                    }}
                  >
                    {item.rate}
                  </div>
                  <div style={{ fontSize: 17, color: COLORS.gray }}>{item.desc}</div>
                  {item.common && (
                    <div
                      style={{
                        fontSize: 12,
                        color: COLORS.accent,
                        backgroundColor: `${COLORS.accent}18`,
                        padding: "5px 12px",
                        borderRadius: 20,
                        fontWeight: 700,
                        marginLeft: "auto",
                        border: `1px solid ${COLORS.accent}30`,
                      }}
                    >
                      常用
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
