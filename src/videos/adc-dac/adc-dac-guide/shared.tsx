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
import { Bubble, CuteBackground, FloatingHeart, Sparkle } from "../CuteElements";
import { COLORS, FPS } from "../styles";

const { fontFamily: headingFontBase } = loadFredoka("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const headingFont = `${headingFontBase}, "Microsoft YaHei", "PingFang SC", sans-serif`;
export const bodyFont = `"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif`;
export const monoFont = `"Cascadia Code", "JetBrains Mono", Consolas, monospace`;

export const TRANSITION_SECONDS = 0.75;
export const SCENE_DURATIONS_SECONDS = [24, 42, 44, 48, 46, 42, 46, 42, 44, 42, 52, 48, 46, 34];

export const ADC_DAC_TOTAL_FRAMES = Math.ceil(
  (SCENE_DURATIONS_SECONDS.reduce((sum, seconds) => sum + seconds, 0) -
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
    durationInFrames: Math.max(6, Math.floor(durationSeconds * fps)),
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

export const panelStyle: React.CSSProperties = {
  backgroundColor: COLORS.panel,
  borderRadius: 32,
  border: `2px solid ${COLORS.border}`,
  boxShadow: "0 18px 44px rgba(103, 182, 244, 0.14)",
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
  const headProgress = rise(frame, fps, 0, 0.65);
  const noteOpacity = fadeBetween(frame, 1.2, 2.1, fps);

  return (
    <AbsoluteFill style={{ padding: 58, color: COLORS.ink, fontFamily: bodyFont }}>
      <CuteBackground />

      <div
        style={{
          position: "absolute",
          top: 34,
          right: 52,
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Sparkle x={18} y={16} size={14} color={COLORS.yellow} />
        <div
          style={{
            ...panelStyle,
            borderRadius: 999,
            padding: "12px 18px",
            backgroundColor: "rgba(255,255,255,0.82)",
            fontSize: 18,
            fontWeight: 800,
            color: COLORS.primary,
          }}
        >
          STM32 ADC / DAC Cute Class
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
            opacity: clamp01(headProgress),
            transform: `translateY(${interpolate(clamp01(headProgress), [0, 1], [34, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(247, 168, 207, 0.18)",
              color: COLORS.accent,
              fontSize: 22,
              fontWeight: 800,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: COLORS.accent,
                color: COLORS.white,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: headingFont,
              }}
            >
              {index}
            </span>
            {kicker}
          </div>

          <div
            style={{
              fontFamily: headingFont,
              fontSize: 62,
              lineHeight: 1.08,
              fontWeight: 700,
              maxWidth: 1260,
              color: COLORS.ink,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ flex: 1, marginTop: 28 }}>{children}</div>

        <div
          style={{
            ...panelStyle,
            marginTop: 20,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: noteOpacity,
            transform: `translateY(${interpolate(noteOpacity, [0, 1], [16, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: COLORS.yellow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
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
  const progress = rise(frame, fps, delay, 0.58);
  const visible = clamp01(progress);

  return (
    <div
      style={{
        width,
        opacity: visible,
        transform: `translateY(${interpolate(visible, [0, 1], [26, 0])}px) scale(${interpolate(visible, [0, 1], [0.96, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Pill: React.FC<{
  color: string;
  children: React.ReactNode;
}> = ({ color, children }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "10px 18px",
      borderRadius: 999,
      backgroundColor: `${color}22`,
      color,
      border: `2px solid ${color}22`,
      fontSize: 20,
      fontWeight: 800,
    }}
  >
    {children}
  </div>
);

export const InfoCard: React.FC<{
  title: string;
  body: string;
  icon: string;
  color: string;
}> = ({ title, body, icon, color }) => (
  <div
    style={{
      ...panelStyle,
      padding: "24px 24px 22px",
      borderColor: `${color}24`,
      minHeight: 188,
    }}
  >
    <div style={{ fontSize: 34, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontSize: 28, lineHeight: 1.18, fontWeight: 800, color, marginBottom: 12 }}>
      {title}
    </div>
    <div style={{ fontSize: 22, lineHeight: 1.5, color: COLORS.muted }}>{body}</div>
  </div>
);

export const BulletListCard: React.FC<{
  title: string;
  items: string[];
  color: string;
  delay: number;
}> = ({ title, items, color, delay }) => (
  <RevealPanel delay={delay}>
    <div
      style={{
        ...panelStyle,
        padding: "24px 26px",
        borderColor: `${color}24`,
        height: "100%",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: color }} />
        <div style={{ fontSize: 28, fontWeight: 800, color }}>{title}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: 22,
              lineHeight: 1.48,
              color: COLORS.ink,
            }}
          >
            <span style={{ color, fontWeight: 900 }}>•</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </RevealPanel>
);

export const CodeBlockPanel: React.FC<{
  title: string;
  lines: string[];
  accent: string;
  delay: number;
}> = ({ title, lines, accent, delay }) => (
  <RevealPanel delay={delay}>
    <div style={{ ...panelStyle, padding: 24, borderColor: `${accent}28` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <Pill color={accent}>{title}</Pill>
        <div style={{ fontSize: 18, color: COLORS.muted, fontWeight: 700 }}>
          HAL / CubeMX 思路示意
        </div>
      </div>
      <div
        style={{
          borderRadius: 24,
          backgroundColor: "#FFFDF9",
          border: `2px solid ${accent}1A`,
          padding: "18px 20px",
          fontFamily: monoFont,
          fontSize: 20,
          lineHeight: 1.62,
          color: COLORS.ink,
          whiteSpace: "pre-wrap",
        }}
      >
        {lines.join("\n")}
      </div>
    </div>
  </RevealPanel>
);

export const WaveCard: React.FC<{
  title: string;
  subtitle: string;
  color: string;
  kind: "analog" | "digital" | "stairs" | "filtered";
  delay: number;
}> = ({ title, subtitle, color, kind, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = 0.85 + Math.sin(frame * 0.08 + delay * fps) * 0.08;

  const path =
    kind === "analog"
      ? "M 20 96 C 60 30, 110 30, 150 96 S 240 162, 290 96 S 380 30, 430 96 S 520 162, 570 96"
      : kind === "digital"
        ? "M 20 126 L 90 126 L 90 48 L 170 48 L 170 126 L 250 126 L 250 48 L 330 48 L 330 126 L 410 126 L 410 48 L 490 48 L 490 126 L 570 126"
        : kind === "stairs"
          ? "M 20 140 L 90 140 L 90 114 L 170 114 L 170 92 L 250 92 L 250 68 L 330 68 L 330 50 L 410 50 L 410 32 L 490 32 L 490 20 L 570 20"
          : "M 20 126 C 88 126, 120 118, 168 92 S 250 40, 320 40 S 430 88, 520 112 S 560 120, 570 120";

  return (
    <RevealPanel delay={delay}>
      <div style={{ ...panelStyle, padding: "22px 24px", borderColor: `${color}28` }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color }}>{title}</div>
          <Pill color={color}>{subtitle}</Pill>
        </div>
        <svg width="100%" height="190" viewBox="0 0 590 190">
          <rect
            x="1"
            y="1"
            width="588"
            height="188"
            rx="28"
            fill="#FFFDF9"
            stroke={`${color}20`}
            strokeWidth="2"
          />
          <line x1="20" y1="154" x2="570" y2="154" stroke="#DCCFC4" strokeWidth="2" strokeDasharray="8 10" />
          <line x1="20" y1="28" x2="20" y2="154" stroke="#DCCFC4" strokeWidth="2" strokeDasharray="8 10" />
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={glow}
          />
          {kind === "stairs"
            ? [90, 170, 250, 330, 410, 490].map((x, index) => (
                <circle key={x} cx={x} cy={[140, 114, 92, 68, 50, 32][index]} r="6" fill={COLORS.accent} />
              ))
            : null}
          {kind === "analog"
            ? [80, 180, 280, 380, 480].map((x, index) => (
                <circle key={x} cx={x} cy={index % 2 === 0 ? 52 : 138} r="5" fill={COLORS.orange} />
              ))
            : null}
        </svg>
      </div>
    </RevealPanel>
  );
};

export const FlowDiagram: React.FC<{
  items: Array<{ title: string; note: string; color: string }>;
  delay: number;
}> = ({ items, delay }) => (
  <RevealPanel delay={delay}>
    <div
      style={{
        ...panelStyle,
        padding: "24px 20px",
        display: "flex",
        alignItems: "center",
        gap: 18,
      }}
    >
      {items.map((item, index) => (
        <React.Fragment key={item.title}>
          <div
            style={{
              flex: 1,
              borderRadius: 26,
              padding: "20px 18px",
              backgroundColor: `${item.color}16`,
              border: `2px solid ${item.color}22`,
              minHeight: 122,
            }}
          >
            <div
              style={{
                fontSize: 26,
                lineHeight: 1.2,
                fontWeight: 800,
                color: item.color,
                marginBottom: 10,
              }}
            >
              {item.title}
            </div>
            <div style={{ fontSize: 20, lineHeight: 1.45, color: COLORS.muted }}>{item.note}</div>
          </div>
          {index < items.length - 1 ? (
            <div style={{ fontSize: 44, color: COLORS.primary, fontWeight: 800 }}>→</div>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  </RevealPanel>
);

export const ChipMascot: React.FC<{
  label: string;
  accent: string;
  size?: number;
}> = ({ label, accent, size = 220 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blinkWindow = frame % Math.round(4.4 * fps);
  const blink = blinkWindow > 3.6 * fps && blinkWindow < 3.82 * fps;
  const bob = Math.sin(frame * 0.07) * 6;

  return (
    <svg width={size} height={size} viewBox="0 0 220 220" style={{ transform: `translateY(${bob}px)` }}>
      <rect x="38" y="42" width="144" height="136" rx="36" fill={accent} opacity={0.94} />
      <rect x="46" y="50" width="128" height="50" rx="26" fill="white" opacity={0.22} />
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
          <line x1="76" y1="94" x2="96" y2="94" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
          <line x1="124" y1="94" x2="144" y2="94" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="89" cy="92" r="7" fill={COLORS.ink} />
          <circle cx="137" cy="92" r="7" fill={COLORS.ink} />
          <circle cx="93" cy="88" r="3" fill={COLORS.white} />
          <circle cx="141" cy="88" r="3" fill={COLORS.white} />
        </>
      )}
      <ellipse cx="72" cy="118" rx="12" ry="6" fill={COLORS.accent} opacity={0.45} />
      <ellipse cx="148" cy="118" rx="12" ry="6" fill={COLORS.accent} opacity={0.45} />
      <path
        d="M 90 124 Q 110 142, 130 124"
        fill="none"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="64" y="144" width="92" height="22" rx="11" fill="rgba(255,255,255,0.22)" />
      <text x="110" y="160" textAnchor="middle" fill="white" fontFamily={headingFont} fontWeight="700" fontSize="16">
        {label}
      </text>
    </svg>
  );
};

export const TitleSplash: React.FC<{
  title: string;
  subtitle: string;
}> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleProgress = rise(frame, fps, 0.3, 0.7);
  const subtitleOpacity = fadeBetween(frame, 1.2, 2.1, fps);
  const railWidth = interpolate(frame, [0.8 * fps, 2.1 * fps], [0, 980], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        color: COLORS.ink,
        fontFamily: bodyFont,
      }}
    >
      <CuteBackground />
      <Bubble x={280} y={180} size={50} delay={6} color={COLORS.accent} />
      <Bubble x={1630} y={260} size={40} delay={10} color={COLORS.primary} />
      <FloatingHeart x={260} y={820} size={26} delay={14} color={COLORS.orange} />
      <FloatingHeart x={1640} y={760} size={24} delay={20} />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ transform: `scale(${clamp01(rise(frame, fps, 0, 0.7))})` }}>
            <ChipMascot label="ADC" accent={COLORS.primary} size={240} />
          </div>
          <div style={{ transform: `scale(${clamp01(rise(frame, fps, 0.15, 0.7))})` }}>
            <ChipMascot label="DAC" accent={COLORS.secondary} size={240} />
          </div>
        </div>

        <div
          style={{
            fontFamily: headingFont,
            fontSize: 94,
            lineHeight: 1.06,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.ink,
            opacity: clamp01(titleProgress),
            transform: `translateY(${interpolate(clamp01(titleProgress), [0, 1], [28, 0])}px)`,
            textAlign: "center",
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: railWidth,
            height: 6,
            borderRadius: 999,
            background: `linear-gradient(90deg, rgba(247,168,207,0), ${COLORS.accent}, ${COLORS.primary}, ${COLORS.secondary}, rgba(127,211,198,0))`,
          }}
        />

        <div
          style={{
            ...panelStyle,
            padding: "18px 28px",
            opacity: subtitleOpacity,
            transform: `translateY(${interpolate(subtitleOpacity, [0, 1], [18, 0])}px)`,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.muted,
            textAlign: "center",
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
