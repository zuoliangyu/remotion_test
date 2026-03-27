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

type ProtocolRow = {
  feature: string;
  uart: string;
  spi: string;
  i2c: string;
  uartHighlight?: "pro" | "con" | "neutral";
};

const rows: ProtocolRow[] = [
  { feature: "信号线数", uart: "2 (TX/RX)", spi: "4+ (MOSI/MISO/SCK/CS)", i2c: "2 (SDA/SCL)", uartHighlight: "pro" },
  { feature: "最高速率", uart: "~1 Mbps", spi: "~50 Mbps", i2c: "~3.4 Mbps", uartHighlight: "con" },
  { feature: "拓扑结构", uart: "点对点", spi: "一主多从", i2c: "多主多从", uartHighlight: "con" },
  { feature: "双工模式", uart: "全双工", spi: "全双工", i2c: "半双工", uartHighlight: "pro" },
  { feature: "典型应用", uart: "调试/GPS/蓝牙", spi: "Flash/显示屏/ADC", i2c: "传感器/EEPROM", uartHighlight: "neutral" },
];

const highlightColor = (type?: "pro" | "con" | "neutral") => {
  if (type === "pro") return "#2D8A56";
  if (type === "con") return "#C75050";
  return COLORS.white;
};

const highlightBg = (type?: "pro" | "con" | "neutral") => {
  if (type === "pro") return `${COLORS.green}30`;
  if (type === "con") return `${COLORS.red}25`;
  return "white";
};

export const ComparisonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerDelay = 0.5 * fps;
  const headerProgress = spring({
    frame: frame - headerDelay,
    fps,
    config: { damping: 12 },
  });

  const summaryDelay = 5 * fps;
  const summaryOpacity = interpolate(
    frame,
    [summaryDelay, summaryDelay + 0.6 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const colWidth = 260;
  const featureColWidth = 140;

  return (
    <AbsoluteFill style={{ fontFamily, padding: "70px 80px" }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <CuteHeading number="02" title="UART vs SPI vs I2C" frame={frame} fps={fps} fontFamily={fontFamily} />

        {/* Comparison table */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          {/* Table header */}
          <div
            style={{
              display: "flex",
              gap: 6,
              opacity: Math.max(0, headerProgress),
              transform: `translateY(${interpolate(Math.max(0, headerProgress), [0, 1], [15, 0])}px)`,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: featureColWidth,
                padding: "14px 16px",
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.gray,
                textAlign: "center",
              }}
            >
              特性
            </div>
            {[
              { name: "UART", color: COLORS.primary },
              { name: "SPI", color: COLORS.lavender },
              { name: "I2C", color: COLORS.accent },
            ].map((proto) => (
              <div
                key={proto.name}
                style={{
                  width: colWidth,
                  padding: "14px 16px",
                  fontSize: 24,
                  fontWeight: 900,
                  color: proto.color,
                  textAlign: "center",
                  backgroundColor: "white",
                  borderRadius: 16,
                  border: `2px solid ${proto.color}50`,
                  boxShadow: `0 3px 12px ${proto.color}15`,
                }}
              >
                {proto.name}
              </div>
            ))}
          </div>

          {/* Table rows */}
          {rows.map((row, i) => {
            const rowDelay = 1.2 * fps + i * 0.6 * fps;
            const rowProgress = spring({
              frame: frame - rowDelay,
              fps,
              config: { damping: 12 },
            });
            const opacity = Math.max(0, rowProgress);

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 6,
                  opacity,
                  transform: `translateY(${interpolate(Math.max(0, rowProgress), [0, 1], [20, 0])}px)`,
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    width: featureColWidth,
                    padding: "16px",
                    fontSize: 19,
                    fontWeight: 700,
                    color: COLORS.gray,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {row.feature}
                </div>
                <div
                  style={{
                    width: colWidth,
                    padding: "16px",
                    fontSize: 20,
                    fontWeight: 700,
                    color: highlightColor(row.uartHighlight),
                    textAlign: "center",
                    backgroundColor: highlightBg(row.uartHighlight),
                    borderRadius: 14,
                    border: `2px solid ${COLORS.primary}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {row.uartHighlight === "pro" && <span style={{ marginRight: 6, fontSize: 16 }}>✓</span>}
                  {row.uartHighlight === "con" && <span style={{ marginRight: 6, fontSize: 16 }}>~</span>}
                  {row.uart}
                </div>
                <div
                  style={{
                    width: colWidth,
                    padding: "16px",
                    fontSize: 20,
                    fontWeight: 400,
                    color: COLORS.white,
                    textAlign: "center",
                    backgroundColor: "white",
                    borderRadius: 14,
                    border: `1px solid ${COLORS.darkGray}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {row.spi}
                </div>
                <div
                  style={{
                    width: colWidth,
                    padding: "16px",
                    fontSize: 20,
                    fontWeight: 400,
                    color: COLORS.white,
                    textAlign: "center",
                    backgroundColor: "white",
                    borderRadius: 14,
                    border: `1px solid ${COLORS.darkGray}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {row.i2c}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom summary */}
        <div
          style={{
            marginTop: 40,
            display: "flex",
            justifyContent: "center",
            opacity: summaryOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              border: `2px solid ${COLORS.primary}50`,
              borderRadius: 20,
              padding: "18px 40px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: `0 4px 16px ${COLORS.primary}15`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.primary }}>
              何时选择 UART?
            </div>
            <div
              style={{
                width: 2,
                height: 28,
                backgroundColor: COLORS.darkGray,
                borderRadius: 1,
              }}
            />
            <div style={{ fontSize: 20, color: COLORS.white }}>
              点对点通信 · 接线简单 · 调试首选 · 低速场景
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
