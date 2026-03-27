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

const applications = [
  {
    title: "嵌入式调试",
    desc: "通过串口打印日志、调试信息",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        <rect x="5" y="5" width="40" height="40" rx="10" fill="none" stroke={color} strokeWidth="2.5" />
        <text x="14" y="27" fill={color} fontSize="12" fontFamily="monospace">{">>>"}</text>
        <line x1="12" y1="33" x2="38" y2="33" stroke={COLORS.green} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="38" x2="30" y2="38" stroke={COLORS.gray} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: COLORS.primary,
  },
  {
    title: "GPS 模块",
    desc: "接收 NMEA 定位数据",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="18" fill="none" stroke={color} strokeWidth="2.5" />
        <circle cx="25" cy="25" r="4" fill={color} />
        <line x1="25" y1="7" x2="25" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="25" y1="36" x2="25" y2="43" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="25" x2="14" y2="25" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="25" x2="43" y2="25" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: "#4ADE80",
  },
  {
    title: "蓝牙模块",
    desc: "HC-05/06 蓝牙串口通信",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        <path d="M25 8 L35 18 L20 32 L35 32 L20 18 L25 8 Z" fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="25" cy="25" r="18" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    ),
    color: COLORS.lavender,
  },
  {
    title: "工业控制",
    desc: "RS-232/RS-485 协议基础",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        <rect x="6" y="14" width="38" height="22" rx="6" fill="none" stroke={color} strokeWidth="2.5" />
        {[14, 21, 28, 35].map((x) => (
          <line key={x} x1={x} y1="36" x2={x} y2="44" stroke={color} strokeWidth="2" strokeLinecap="round" />
        ))}
        <circle cx="16" cy="25" r="3" fill={color} />
        <circle cx="25" cy="25" r="3" fill={color} />
        <circle cx="34" cy="25" r="3" fill={color} />
      </svg>
    ),
    color: COLORS.orange,
  },
  {
    title: "WiFi 模块",
    desc: "ESP8266/ESP32 AT 指令",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        {[15, 11, 7].map((r, i) => (
          <path
            key={i}
            d={`M${25 - r} ${30 - r * 0.5} A ${r} ${r} 0 0 1 ${25 + r} ${30 - r * 0.5}`}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
        <circle cx="25" cy="33" r="4" fill={color} />
      </svg>
    ),
    color: COLORS.accent,
  },
  {
    title: "传感器通信",
    desc: "温湿度、气压等传感器",
    icon: (color: string) => (
      <svg width="50" height="50" viewBox="0 0 50 50">
        <rect x="18" y="6" width="14" height="26" rx="7" fill="none" stroke={color} strokeWidth="2.5" />
        <circle cx="25" cy="38" r="8" fill="none" stroke={color} strokeWidth="2.5" />
        <circle cx="25" cy="38" r="4" fill={color} />
        <rect x="22" y="16" width="6" height="18" fill={color} rx="3" />
      </svg>
    ),
    color: "#FBBF24",
  },
];

export const ApplicationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ fontFamily, padding: 80 }}>
      <CuteBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <CuteHeading number="06" title="UART 应用场景" frame={frame} fps={fps} fontFamily={fontFamily} />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center" }}>
          {applications.map((app, i) => {
            const delay = 0.5 * fps + i * 0.2 * fps;
            const cardScale = spring({
              frame: frame - delay,
              fps,
              config: { damping: 10 },
            });
            const safeScale = Math.max(0, cardScale);

            return (
              <div
                key={i}
                style={{
                  width: 470,
                  backgroundColor: "white",
                  borderRadius: 22,
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  opacity: safeScale,
                  transform: `scale(${interpolate(safeScale, [0, 1], [0.85, 1])})`,
                  border: `2px solid ${app.color}30`,
                  boxShadow: `0 6px 20px ${app.color}12`,
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 68,
                    height: 68,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: `${app.color}15`,
                    borderRadius: 18,
                    border: `1.5px solid ${app.color}25`,
                  }}
                >
                  {app.icon(app.color)}
                </div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.white, marginBottom: 6 }}>
                    {app.title}
                  </div>
                  <div style={{ fontSize: 17, color: COLORS.gray }}>{app.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
