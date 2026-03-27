import React from "react";
import { AbsoluteFill } from "remotion";
import { CuteBackground } from "../CuteElements";
import { COLORS } from "../styles";
import {
  BulletCard,
  CanMascot,
  CandyCard,
  Pill,
  RevealPanel,
  SceneShell,
  bodyFont,
  headingFont,
} from "./shared";

export const RelationshipScene: React.FC = () => (
  <SceneShell
    index="08"
    kicker="最容易混淆的地方"
    title="CAN、CANopen、CAN FD、CANcat 不是同一层的概念"
    note="记住层级关系就不容易乱：CAN 是底层通信规则，CANopen 是上层协议，CAN FD 是更强的帧格式扩展，CANcat 是调试/注入工具。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 18 }}>
      {[
        { name: "CAN", color: COLORS.primary, icon: "🚌", role: "底层总线与数据链路层", desc: "定义差分传输、仲裁、错误处理、帧收发方式。" },
        { name: "CANopen", color: COLORS.lavender, icon: "📘", role: "基于 CAN 的高层协议", desc: "定义对象字典、网络管理、PDO/SDO、设备配置套路。" },
        { name: "CAN FD", color: COLORS.accent, icon: "⚡", role: "CAN 的增强版帧格式与速率策略", desc: "提高单帧数据量，并允许更快的数据阶段传输。" },
        { name: "CANcat", color: COLORS.orange, icon: "🧪", role: "抓包/分析/注入用的工具", desc: "帮助你监听和发送 CAN 报文，本身不是车规通信标准。" },
      ].map((item, index) => (
        <RevealPanel delay={0.45 + index * 0.34} key={item.name}>
          <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: `2px solid ${item.color}24`, boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "18px 24px", display: "grid", gridTemplateColumns: "100px 160px 280px 1fr", gap: 18, alignItems: "center" }}>
            <div style={{ fontSize: 40, textAlign: "center" }}>{item.icon}</div>
            <div style={{ fontFamily: headingFont, fontSize: 34, fontWeight: 700, color: item.color }}>{item.name}</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: COLORS.white }}>{item.role}</div>
            <div style={{ fontSize: 21, color: COLORS.gray, lineHeight: 1.45 }}>{item.desc}</div>
          </div>
        </RevealPanel>
      ))}
    </div>
  </SceneShell>
);

export const CancatScene: React.FC = () => (
  <SceneShell
    index="09"
    kicker="调试工具位"
    title="CANcat 更像一只“会抓包也会发包”的实验小猫，而不是协议本身"
    note="它的价值在于帮助你观察和重放总线流量。做安全研究或逆向分析时常会见到它，但生产系统请遵守安全和合规边界。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 24, height: "100%" }}>
      <RevealPanel delay={0.45}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "26px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <CanMascot label="CANcat" accent={COLORS.orange} size={180} />
            <div>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.orange, marginBottom: 10 }}>它能做什么</div>
              <div style={{ fontSize: 22, color: COLORS.gray, lineHeight: 1.5, maxWidth: 410 }}>
                连接电脑与 CAN 网络后，常用于报文监听、过滤、记录、重放、注入和实验性分析。
              </div>
            </div>
          </div>
          <svg width="700" height="190" viewBox="0 0 700 190">
            <rect x="24" y="46" width="160" height="96" rx="28" fill="rgba(255,255,255,0.92)" stroke={COLORS.primary} strokeWidth="3" />
            <text x="104" y="88" textAnchor="middle" fontSize="26" fontWeight="800" fill={COLORS.primary}>Laptop</text>
            <text x="104" y="116" textAnchor="middle" fontSize="18" fontWeight="700" fill={COLORS.gray}>控制台 / 脚本</text>
            <rect x="266" y="58" width="166" height="72" rx="24" fill={`${COLORS.orange}24`} stroke={COLORS.orange} strokeWidth="3" />
            <text x="349" y="103" textAnchor="middle" fontSize="28" fontWeight="800" fill={COLORS.orange}>CANcat</text>
            <line x1="184" y1="94" x2="266" y2="94" stroke={COLORS.lavender} strokeWidth="8" strokeLinecap="round" />
            <line x1="432" y1="94" x2="632" y2="94" stroke={COLORS.primary} strokeWidth="10" strokeLinecap="round" />
            <text x="458" y="74" fontSize="20" fontWeight="700" fill={COLORS.gray}>sniff / inject</text>
            <line x1="492" y1="94" x2="492" y2="42" stroke={COLORS.primary} strokeWidth="7" strokeLinecap="round" />
            <line x1="566" y1="94" x2="566" y2="42" stroke={COLORS.primary} strokeWidth="7" strokeLinecap="round" />
            <line x1="632" y1="94" x2="632" y2="42" stroke={COLORS.primary} strokeWidth="7" strokeLinecap="round" />
            {[
              ["ECU", 492],
              ["仪表", 566],
              ["BMS", 632],
            ].map(([name, x]) => (
              <g key={String(name)} transform={`translate(${x}, 0)`}>
                <rect x="-44" y="10" width="88" height="34" rx="17" fill="white" stroke={COLORS.primary} strokeWidth="2" />
                <text x="0" y="32" textAnchor="middle" fontSize="18" fontWeight="800" fill={COLORS.primary}>{name}</text>
              </g>
            ))}
          </svg>
        </div>
      </RevealPanel>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <BulletCard delay={0.95} color={COLORS.orange} title="典型用途" lines={["观察现场总线里到底有哪些 ID、周期多快、谁在发错误。", "做协议逆向时，记录一段流量并对照动作变化分析含义。", "验证自己的节点能否正确响应某些控制帧或异常场景。"]} />
        <BulletCard delay={1.7} color={COLORS.accent} title="使用时要格外注意" lines={["在真实车辆和生产设备上注入报文前，必须确认安全风险和权限。", "只在受控环境里做实验，避免误触发制动、动力、门锁等关键功能。", "抓包看得懂只是第一步，真正下结论还要结合时序和设备文档。"]} />
      </div>
    </div>
  </SceneShell>
);

export const ApplicationsScene: React.FC = () => (
  <SceneShell
    index="10"
    kicker="落到工程现场"
    title="从汽车到工业伺服再到电池系统，CAN 家族最常见的价值是“分布式协作 + 可诊断”"
    note="如果你真的要调网络，先确认位速率、终端电阻、节点 ID、布线与地参考，再去看更高层的对象字典和业务逻辑。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      <RevealPanel delay={0.45}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "26px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, height: "100%" }}>
          <CandyCard icon="🚗" color={COLORS.primary} title="汽车电子" body="车身、底盘、动力、电池、仪表和网关之间的大量周期信号都适合放在 CAN 上。" />
          <CandyCard icon="🏭" color={COLORS.lavender} title="工业控制" body="伺服驱动、IO 模块、远程阀岛、机器人末端执行器常见 CANopen。" />
          <CandyCard icon="🔋" color={COLORS.green} title="能源与 BMS" body="电芯状态、均衡信息、故障码、绝缘状态、接触器控制都能通过 CAN 协作。" />
          <CandyCard icon="🩺" color={COLORS.accent} title="设备诊断" body="统一的报文和对象字典让现场工程师更容易接入工具，快速定位问题。" />
        </div>
      </RevealPanel>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
        <RevealPanel delay={1}>
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.primary }}>排障小清单</div>
        </RevealPanel>
        {[
          "先量终端电阻。双端 120Ω 正常并联后大多会看到约 60Ω。",
          "确认所有节点位速率一致，尤其是经典 CAN 与 CAN FD 参数别混。",
          "看错误计数器与 bus-off 状态，先解决物理层，再谈应用层。",
          "排查是不是 ID 冲突、优先级安排不当或报文周期过密。",
          "CANopen 网络里，再检查对象字典映射、PDO 周期、NMT 状态。",
        ].map((line, index) => (
          <RevealPanel delay={1.2 + index * 0.38} key={line}>
            <div style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 14, alignItems: "center", padding: "10px 0" }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: index % 2 === 0 ? COLORS.primary : COLORS.accent, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700 }}>
                {index + 1}
              </div>
              <div style={{ fontSize: 22, lineHeight: 1.48, color: COLORS.white }}>{line}</div>
            </div>
          </RevealPanel>
        ))}
      </div>
    </div>
  </SceneShell>
);

export const SummaryScene: React.FC = () => (
  <SceneShell
    index="11"
    kicker="最后帮你打包"
    title="把四个名词放回正确位置，你就能更从容地继续学下去"
    note="如果你下一步要继续做内容扩展，我们还可以在这套工程上继续加旁白、字幕、配音或者真实示波器截图。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 0.94fr", gap: 26, height: "100%" }}>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 26px", display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
        {[
          ["CAN", "先学它", "先理解物理层、仲裁、帧结构和错误处理。"],
          ["CANopen", "再学它", "当你开始面对设备参数、PDO/SDO、NMT 时就进入它的世界。"],
          ["CAN FD", "性能升级", "当 8 字节和单一速率变成瓶颈时，再考虑它。"],
          ["CANcat", "工具位", "当你要抓包、重放、注入、逆向、调试时会派上用场。"],
        ].map(([name, tag, desc], index) => (
          <RevealPanel delay={0.45 + index * 0.34} key={String(name)}>
            <div style={{ display: "grid", gridTemplateColumns: "170px 150px 1fr", gap: 16, alignItems: "center", padding: "16px 0", borderBottom: index === 3 ? "none" : "1px solid rgba(108,180,238,0.12)" }}>
              <div style={{ fontFamily: headingFont, fontSize: 34, fontWeight: 700, color: index === 0 ? COLORS.primary : index === 1 ? COLORS.lavender : index === 2 ? COLORS.accent : COLORS.orange }}>
                {name}
              </div>
              <Pill color={index === 0 ? COLORS.primary : index === 1 ? COLORS.lavender : index === 2 ? COLORS.accent : COLORS.orange}>{tag}</Pill>
              <div style={{ fontSize: 21, lineHeight: 1.45, color: COLORS.gray }}>{desc}</div>
            </div>
          </RevealPanel>
        ))}
      </div>
      <RevealPanel delay={1.2}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", height: "100%", padding: "24px 24px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 18 }}>
          <CanMascot label="READY" accent={COLORS.green} size={220} />
          <div style={{ fontFamily: headingFont, fontSize: 44, fontWeight: 700, color: COLORS.green, textAlign: "center" }}>你已经有一张清晰地图了</div>
          <div style={{ fontSize: 24, lineHeight: 1.55, color: COLORS.white, textAlign: "center", maxWidth: 500 }}>
            以后再看到“CANopen over Classical CAN”或“CAN FD + 抓包工具”这类组合词，你大概率不会再把层级关系弄混。
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <Pill color={COLORS.primary}>底层清楚</Pill>
            <Pill color={COLORS.accent}>概念不混</Pill>
            <Pill color={COLORS.green}>调试更稳</Pill>
          </div>
        </div>
      </RevealPanel>
    </div>
  </SceneShell>
);

export const OutroScene: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: bodyFont, justifyContent: "center", alignItems: "center", color: COLORS.white }}>
    <CuteBackground />
    <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <CanMascot label="BYE" accent={COLORS.accent} size={210} />
      <div style={{ fontFamily: headingFont, fontSize: 86, fontWeight: 700, color: COLORS.accent, textAlign: "center" }}>
        CAN 总线讲解到这里啦
      </div>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "18px 30px", fontSize: 28, fontWeight: 700, textAlign: "center", maxWidth: 980 }}>
        下一步如果要继续扩展，我们可以直接在这套 Remotion 工程里加旁白、字幕、配音和更细的协议案例。
      </div>
    </div>
  </AbsoluteFill>
);
