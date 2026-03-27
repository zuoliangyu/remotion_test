import React from "react";
import { COLORS } from "../styles";
import {
  BulletCard,
  CandyCard,
  ObjectDictionary,
  Pill,
  RevealPanel,
  SceneShell,
} from "./shared";

export const CanopenIntroScene: React.FC = () => (
  <SceneShell
    index="05"
    kicker="再往上叠一层"
    title="CANopen 不是另一种总线，它是建立在 CAN 之上的高层通信规范"
    note="一句话版本：CAN 只负责把帧稳稳发出去，CANopen 规定了对象字典、网络管理、PDO/SDO、错误上报和设备配置方法。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "0.98fr 1.02fr", gap: 28, height: "100%" }}>
      <RevealPanel delay={0.5}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 28px", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
          {[
            ["应用对象", COLORS.accent, "电机、IO、传感器等具体设备行为"],
            ["CANopen 服务", COLORS.lavender, "NMT / PDO / SDO / EMCY / Heartbeat"],
            ["对象字典", COLORS.primary, "索引 + 子索引组织所有参数"],
            ["Classical CAN", COLORS.green, "真正承载帧与仲裁的底层"],
          ].map(([name, color, desc], index) => (
            <RevealPanel delay={0.65 + index * 0.35} key={String(name)}>
              <div style={{ borderRadius: 26, padding: "20px 22px", backgroundColor: `${color}1E`, border: `2px solid ${color}30`, display: "grid", gridTemplateColumns: "220px 1fr", gap: 16, alignItems: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: String(color) }}>{name}</div>
                <div style={{ fontSize: 22, color: COLORS.white, lineHeight: 1.45 }}>{desc}</div>
              </div>
            </RevealPanel>
          ))}
        </div>
      </RevealPanel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <RevealPanel delay={1.2}>
          <CandyCard icon="📚" color={COLORS.primary} title="对象字典" body="每个参数都有索引，像统一的寄存器手册。配置和调试都靠它。" />
        </RevealPanel>
        <RevealPanel delay={1.55}>
          <CandyCard icon="🚦" color={COLORS.green} title="NMT" body="决定节点是初始化、预运行、运行还是停止。" />
        </RevealPanel>
        <RevealPanel delay={1.9}>
          <CandyCard icon="⚡" color={COLORS.accent} title="PDO" body="面向实时过程数据，短平快，适合周期广播。" />
        </RevealPanel>
        <RevealPanel delay={2.25}>
          <CandyCard icon="🧰" color={COLORS.orange} title="SDO" body="面向参数读写，速度不如 PDO，但功能更完整。" />
        </RevealPanel>
      </div>
    </div>
  </SceneShell>
);

export const CanopenWorkflowScene: React.FC = () => (
  <SceneShell
    index="06"
    kicker="把 CANopen 用起来"
    title="理解对象字典、PDO、SDO 与 NMT，CANopen 的世界就连起来了"
    note="工程里最常见的组合是：上电进 Pre-operational，用 SDO 配参数；切到 Operational 后，通过 PDO 跑实时数据；Heartbeat/EMCY 负责健康状态。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 24, height: "100%" }}>
      <div style={{ display: "grid", gridTemplateRows: "1.05fr 0.95fr", gap: 18 }}>
        <RevealPanel delay={0.45}>
          <ObjectDictionary />
        </RevealPanel>
        <RevealPanel delay={1.2}>
          <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 26px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <CandyCard icon="📦" color={COLORS.accent} title="PDO" body="发得快，不问就报。适合位置、电流、状态字这类实时量。" />
            <CandyCard icon="📝" color={COLORS.primary} title="SDO" body="像远程查表和改参数。适合配置节点 ID、波特率、限制值。" />
            <CandyCard icon="💓" color={COLORS.green} title="Heartbeat" body="周期表明“我还活着”。主站可以快速发现掉线节点。" />
          </div>
        </RevealPanel>
      </div>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "26px 24px", display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
        <RevealPanel delay={0.85}>
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.primary }}>一个常见启动流程</div>
        </RevealPanel>
        {[
          ["01", "上电后进入初始化", "节点先建立底层通信与对象字典默认值。"],
          ["02", "进入 Pre-operational", "可以收发 SDO，适合主站下发配置。"],
          ["03", "写入映射和参数", "把 TPDO/RPDO 内容、周期、触发方式都设好。"],
          ["04", "切到 Operational", "开始稳定收发 PDO，跑实时控制闭环。"],
          ["05", "异常时发 EMCY", "遇到驱动故障、过流、过温就上报紧急消息。"],
        ].map(([step, title, desc], index) => (
          <RevealPanel delay={1.2 + index * 0.42} key={step}>
            <div style={{ display: "grid", gridTemplateColumns: "70px 1fr", gap: 14, padding: "14px 0", borderBottom: index === 4 ? "none" : "1px solid rgba(108,180,238,0.12)" }}>
              <div style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: index % 2 === 0 ? COLORS.primary : COLORS.accent, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700 }}>
                {step}
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.white }}>{title}</div>
                <div style={{ fontSize: 20, color: COLORS.gray, lineHeight: 1.45 }}>{desc}</div>
              </div>
            </div>
          </RevealPanel>
        ))}
      </div>
    </div>
  </SceneShell>
);

export const CanfdScene: React.FC = () => (
  <SceneShell
    index="07"
    kicker="升级版登场"
    title="CAN FD 把“经典 CAN 的小载荷 + 单一速率”两大限制明显放宽了"
    note="核心记忆点只有三个：数据区最多 64 字节；仲裁阶段仍可用传统速率；数据阶段可切到更高比特率。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, height: "100%" }}>
      <RevealPanel delay={0.45}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "26px 24px", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.primary }}>CAN FD 一帧里的两个节奏</div>
          <svg width="760" height="180" viewBox="0 0 760 180">
            <rect x="20" y="50" width="250" height="74" rx="28" fill={`${COLORS.primary}24`} stroke={COLORS.primary} strokeWidth="3" />
            <text x="145" y="82" textAnchor="middle" fontSize="30" fontWeight="800" fill={COLORS.primary}>仲裁阶段</text>
            <text x="145" y="112" textAnchor="middle" fontSize="20" fontWeight="700" fill={COLORS.gray}>保持兼容，大家一起听懂</text>
            <rect x="290" y="50" width="450" height="74" rx="28" fill={`${COLORS.accent}22`} stroke={COLORS.accent} strokeWidth="3" />
            <text x="515" y="82" textAnchor="middle" fontSize="30" fontWeight="800" fill={COLORS.accent}>数据阶段</text>
            <text x="515" y="112" textAnchor="middle" fontSize="20" fontWeight="700" fill={COLORS.gray}>BRS 打开后可以更快，把 payload 尽快送完</text>
            <line x1="270" y1="86" x2="290" y2="86" stroke={COLORS.orange} strokeWidth="6" strokeLinecap="round" />
            <polygon points="288,76 288,96 308,86" fill={COLORS.orange} />
          </svg>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Pill color={COLORS.primary}>DLC 扩展</Pill>
            <Pill color={COLORS.accent}>Payload 最高 64B</Pill>
            <Pill color={COLORS.green}>CRC 更强</Pill>
          </div>
        </div>
      </RevealPanel>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <BulletCard delay={0.95} color={COLORS.accent} title="为什么它更适合新一代系统" lines={["8 字节涨到 64 字节后，很多数据不必拆那么碎，带宽利用率会更友好。", "同样一批测量值，可以在更少帧数内发送完，减少排队和调度压力。", "汽车网关、域控制器、电池管理、升级刷写等场景特别受益。"]} />
        <BulletCard delay={1.7} color={COLORS.primary} title="但它不是白送的" lines={["收发器、控制器、布线质量、采样点配置、测试工具都要一起升级。", "总线越快，对拓扑、线长、支路长度和终端匹配就越敏感。", "如果网络里还有只懂经典 CAN 的节点，必须考虑兼容和隔离方案。"]} />
      </div>
    </div>
  </SceneShell>
);
