import React from "react";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Bubble,
  CuteBackground,
  FloatingHeart,
  Sparkle,
} from "../CuteElements";
import { COLORS, FPS } from "../styles";

const { fontFamily: headingFontBase } = loadFredoka("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const headingFont = `${headingFontBase}, "Microsoft YaHei", "PingFang SC", sans-serif`;
export const bodyFont = `"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif`;

export const TRANSITION_SECONDS = 0.75;
export const SCENE_DURATIONS_SECONDS = [18, 32, 34, 34, 32, 36, 45, 28, 25, 28, 32, 24, 8];

export const CAN_GUIDE_TOTAL_FRAMES = Math.ceil(
  (SCENE_DURATIONS_SECONDS.reduce((sum, sec) => sum + sec, 0) -
    (SCENE_DURATIONS_SECONDS.length - 1) * TRANSITION_SECONDS) *
    FPS,
);

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export const rise = (
  frame: number,
  fps: number,
  delaySeconds = 0,
  durationSeconds = 0.6,
) =>
  spring({
    frame: frame - delaySeconds * fps,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.max(4, Math.floor(durationSeconds * fps)),
  });

export const fadeBetween = (
  frame: number,
  startSeconds: number,
  endSeconds: number,
  fps: number,
) =>
  interpolate(frame, [startSeconds * fps, endSeconds * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

export const panelShadow = "0 18px 40px rgba(108, 180, 238, 0.14)";

export const panelStyle: React.CSSProperties = {
  backgroundColor: "rgba(255,255,255,0.92)",
  borderRadius: 32,
  border: "2px solid rgba(108, 180, 238, 0.16)",
  boxShadow: panelShadow,
};

export const SceneShell: React.FC<{
  index: string;
  title: string;
  kicker: string;
  note: string;
  children: React.ReactNode;
}> = ({ index, title, kicker, note, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleProgress = rise(frame, fps, 0, 0.65);
  const noteOpacity = fadeBetween(frame, 1.2, 2, fps);

  return (
    <AbsoluteFill style={{ fontFamily: bodyFont, padding: 64, color: COLORS.white }}>
      <CuteBackground />

      <div
        style={{
          position: "absolute",
          top: 28,
          right: 56,
          display: "flex",
          gap: 12,
          alignItems: "center",
          zIndex: 3,
        }}
      >
        <Sparkle x={18} y={18} size={16} delay={0} color={COLORS.yellow} />
        <div
          style={{
            ...panelStyle,
            padding: "12px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.78)",
            fontSize: 18,
            fontWeight: 800,
            color: COLORS.primary,
          }}
        >
          CAN Cute Class
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div
          style={{
            opacity: clamp01(titleProgress),
            transform: `translateY(${interpolate(clamp01(titleProgress), [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(249, 168, 212, 0.18)",
              color: COLORS.accent,
              fontWeight: 800,
              fontSize: 22,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: COLORS.accent,
                color: "white",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: headingFont,
                fontSize: 22,
              }}
            >
              {index}
            </span>
            {kicker}
          </div>

          <div
            style={{
              fontFamily: headingFont,
              fontSize: 66,
              lineHeight: 1.08,
              fontWeight: 700,
              color: COLORS.white,
              maxWidth: 1180,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ flex: 1, marginTop: 34 }}>{children}</div>

        <div
          style={{
            ...panelStyle,
            marginTop: 22,
            padding: "18px 28px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: noteOpacity,
            transform: `translateY(${interpolate(noteOpacity, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: COLORS.yellow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            !
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.45, fontWeight: 700 }}>{note}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RevealPanel: React.FC<{
  delay: number;
  width?: number | string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay, width, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = rise(frame, fps, delay, 0.55);

  return (
    <div
      style={{
        width,
        opacity: clamp01(progress),
        transform: `translateY(${interpolate(clamp01(progress), [0, 1], [26, 0])}px) scale(${interpolate(clamp01(progress), [0, 1], [0.96, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Pill: React.FC<{ color: string; children: React.ReactNode }> = ({
  color,
  children,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "10px 18px",
      borderRadius: 999,
      backgroundColor: `${color}24`,
      color,
      fontWeight: 800,
      fontSize: 20,
      border: `2px solid ${color}26`,
    }}
  >
    {children}
  </div>
);

export const CandyCard: React.FC<{
  title: string;
  body: string;
  icon: string;
  color: string;
}> = ({ title, body, icon, color }) => (
  <div
    style={{
      ...panelStyle,
      padding: "22px 24px",
      borderColor: `${color}22`,
      minHeight: 174,
    }}
  >
    <div style={{ fontSize: 34, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontSize: 28, fontWeight: 800, color, marginBottom: 10, lineHeight: 1.2 }}>
      {title}
    </div>
    <div style={{ fontSize: 22, lineHeight: 1.5, color: COLORS.gray }}>{body}</div>
  </div>
);

export const BulletCard: React.FC<{
  title: string;
  lines: string[];
  color: string;
  delay: number;
}> = ({ title, lines, color, delay }) => (
  <RevealPanel delay={delay}>
    <div style={{ ...panelStyle, padding: "24px 26px", borderColor: `${color}22` }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 28,
          fontWeight: 800,
          color,
          marginBottom: 14,
        }}
      >
        <div style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: color }} />
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {lines.map((line) => (
          <div
            key={line}
            style={{
              fontSize: 22,
              lineHeight: 1.5,
              color: COLORS.white,
              opacity: 0.95,
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
            }}
          >
            <span style={{ color }}>•</span>
            <span>{line}</span>
          </div>
        ))}
      </div>
    </div>
  </RevealPanel>
);

export const CanMascot: React.FC<{
  label?: string;
  accent?: string;
  size?: number;
}> = ({ label = "CAN", accent = COLORS.primary, size = 220 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blinkWindow = frame % Math.round(4.6 * fps);
  const blink = blinkWindow > 3.8 * fps && blinkWindow < 4 * fps;
  const bob = Math.sin(frame * 0.07) * 6;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      style={{ transform: `translateY(${bob}px)` }}
    >
      <rect x="38" y="42" width="144" height="136" rx="36" fill={accent} opacity={0.94} />
      <rect x="46" y="50" width="128" height="50" rx="26" fill="white" opacity={0.2} />
      {[72, 110, 148].map((pos) => (
        <React.Fragment key={pos}>
          <rect x={pos - 7} y="18" width="14" height="28" rx="7" fill={COLORS.yellow} />
          <rect x={pos - 7} y="174" width="14" height="28" rx="7" fill={COLORS.yellow} />
          <rect x="18" y={pos - 7} width="28" height="14" rx="7" fill={COLORS.yellow} />
          <rect x="174" y={pos - 7} width="28" height="14" rx="7" fill={COLORS.yellow} />
        </React.Fragment>
      ))}
      <circle cx="86" cy="94" r="12" fill="white" />
      <circle cx="134" cy="94" r="12" fill="white" />
      {blink ? (
        <>
          <line x1="76" y1="94" x2="96" y2="94" stroke={COLORS.white} strokeWidth="4" strokeLinecap="round" />
          <line x1="124" y1="94" x2="144" y2="94" stroke={COLORS.white} strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="89" cy="92" r="7" fill={COLORS.white} />
          <circle cx="137" cy="92" r="7" fill={COLORS.white} />
          <circle cx="93" cy="88" r="3" fill="white" />
          <circle cx="141" cy="88" r="3" fill="white" />
        </>
      )}
      <ellipse cx="72" cy="118" rx="12" ry="6" fill={COLORS.accent} opacity={0.45} />
      <ellipse cx="148" cy="118" rx="12" ry="6" fill={COLORS.accent} opacity={0.45} />
      <path d="M 90 124 Q 110 141, 130 124" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
      <rect x="64" y="144" width="92" height="22" rx="11" fill="rgba(255,255,255,0.20)" />
      <text x="110" y="160" textAnchor="middle" fill="white" fontFamily={headingFont} fontWeight="700" fontSize="16">
        {label}
      </text>
    </svg>
  );
};

export const BusRail: React.FC<{
  labels: string[];
  highlightColor?: string;
  emphasis?: number;
}> = ({ labels, highlightColor = COLORS.primary, emphasis = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = ((frame * 5) % 900) / 900;
  const flowX = 220 + pulse * 840;
  const glow = 0.6 + Math.sin(frame * 0.09) * 0.15;

  return (
    <svg width="1160" height="320" viewBox="0 0 1160 320">
      <line x1="120" y1="170" x2="1040" y2="170" stroke={highlightColor} strokeWidth="12" strokeLinecap="round" opacity={0.9} />
      <line x1="120" y1="170" x2="1040" y2="170" stroke="white" strokeWidth="3" strokeDasharray="22 14" opacity={0.55} />
      <text x="56" y="178" fontSize="28" fontWeight="800" fill={COLORS.gray}>120Ω</text>
      <text x="1068" y="178" fontSize="28" fontWeight="800" fill={COLORS.gray}>120Ω</text>
      {[220, 470, 720, 970].map((x, i) => {
        const active = i === emphasis;
        const localPop = rise(frame, fps, 0.5 + i * 0.15, 0.5);
        return (
          <g
            key={labels[i]}
            transform={`translate(${x}, 0) scale(${interpolate(clamp01(localPop), [0, 1], [0.95, 1])})`}
            opacity={clamp01(localPop)}
          >
            <line x1="0" y1="170" x2="0" y2="116" stroke={active ? COLORS.accent : COLORS.lavender} strokeWidth="8" strokeLinecap="round" />
            <rect x="-78" y="38" width="156" height="86" rx="26" fill={active ? `${COLORS.accent}E6` : "rgba(255,255,255,0.94)"} stroke={active ? COLORS.accent : COLORS.lavender} strokeWidth="4" />
            <circle cx="-26" cy="76" r="8" fill={COLORS.white} />
            <circle cx="26" cy="76" r="8" fill={COLORS.white} />
            <path d="M -16 92 Q 0 105, 16 92" fill="none" stroke={COLORS.white} strokeWidth="3" strokeLinecap="round" />
            <text x="0" y="150" textAnchor="middle" fontSize="22" fontWeight="800" fill={COLORS.white}>{labels[i]}</text>
          </g>
        );
      })}
      <circle cx={flowX} cy="170" r="22" fill={COLORS.yellow} opacity={glow} />
      <circle cx={flowX} cy="170" r="10" fill="white" opacity={0.75} />
    </svg>
  );
};

export const FrameField: React.FC<{
  x: number;
  width: number;
  label: string;
  color: string;
  subtitle?: string;
}> = ({ x, width, label, color, subtitle }) => (
  <g transform={`translate(${x}, 0)`}>
    <rect x="0" y="0" width={width} height="96" rx="20" fill={`${color}22`} stroke={color} strokeWidth="3" />
    <text x={width / 2} y="42" textAnchor="middle" fill={color} fontSize="24" fontWeight="800" fontFamily={bodyFont}>
      {label}
    </text>
    {subtitle ? (
      <text x={width / 2} y="70" textAnchor="middle" fill={COLORS.gray} fontSize="18" fontWeight="700" fontFamily={bodyFont}>
        {subtitle}
      </text>
    ) : null}
  </g>
);

export const ObjectDictionary: React.FC = () => {
  const rows = [
    ["1000h", "Device Type", "设备类型标识"],
    ["1017h", "Producer Heartbeat", "心跳周期"],
    ["1800h", "TPDO1 Comm", "PDO 通讯参数"],
    ["6040h", "Controlword", "驱动控制字"],
  ];

  return (
    <div style={{ ...panelStyle, padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.primary, marginBottom: 4 }}>
        对象字典像一本总目录
      </div>
      {rows.map(([index, name, desc]) => (
        <div
          key={index}
          style={{
            display: "grid",
            gridTemplateColumns: "150px 230px 1fr",
            gap: 14,
            alignItems: "center",
            borderRadius: 18,
            backgroundColor: "rgba(255,255,255,0.84)",
            padding: "16px 18px",
            border: "1px solid rgba(108,180,238,0.12)",
          }}
        >
          <div style={{ fontFamily: headingFont, fontSize: 24, color: COLORS.accent, fontWeight: 700 }}>{index}</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.white }}>{name}</div>
          <div style={{ fontSize: 20, color: COLORS.gray }}>{desc}</div>
        </div>
      ))}
    </div>
  );
};

export const TitleFrame: React.FC<{
  title: string;
  subtitle: string;
}> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mascotProgress = rise(frame, fps, 0.2, 0.7);
  const titleProgress = rise(frame, fps, 0.55, 0.7);
  const subtitleOpacity = fadeBetween(frame, 1.3, 2.2, fps);
  const lineWidth = interpolate(frame, [0.9 * fps, 2.2 * fps], [0, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ fontFamily: bodyFont, justifyContent: "center", alignItems: "center", color: COLORS.white }}>
      <CuteBackground />
      <Bubble x={240} y={190} size={54} delay={8} color={COLORS.accent} />
      <Bubble x={1640} y={220} size={46} delay={14} color={COLORS.primary} />
      <FloatingHeart x={250} y={840} size={28} delay={16} color={COLORS.accent} />
      <FloatingHeart x={1630} y={790} size={24} delay={22} color={COLORS.peach} />
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <div style={{ transform: `scale(${clamp01(mascotProgress)})`, opacity: clamp01(mascotProgress) }}>
          <CanMascot label="CAN" accent={COLORS.primary} size={240} />
        </div>
        <div
          style={{
            fontFamily: headingFont,
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.primary,
            opacity: clamp01(titleProgress),
            transform: `translateY(${interpolate(clamp01(titleProgress), [0, 1], [30, 0])}px)`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 6,
            borderRadius: 999,
            background: "linear-gradient(90deg, rgba(249,168,212,0), rgba(249,168,212,1), rgba(108,180,238,1), rgba(196,181,253,1), rgba(249,168,212,0))",
          }}
        />
        <div style={{ opacity: subtitleOpacity, transform: `translateY(${interpolate(subtitleOpacity, [0, 1], [18, 0])}px)`, textAlign: "center", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.gray }}>{subtitle}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
