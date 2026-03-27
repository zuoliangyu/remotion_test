import React from "react";
import { COLORS } from "../styles";
import {
  BulletCard,
  BusRail,
  CandyCard,
  FrameField,
  Pill,
  RevealPanel,
  SceneShell,
  TitleFrame,
} from "./shared";

export const CanGuideTitleScene: React.FC = () => (
  <TitleFrame
    title="CAN 总线课堂"
    subtitle="从 Classical CAN 到 CANopen、CAN FD、CANcat"
  />
);

export const WhatIsCanScene: React.FC = () => (
  <SceneShell
    index="01"
    kicker="先认识主角"
    title="CAN 是一条允许多个节点轮流发言的差分总线"
    note="先把大框架记住：CAN 解决的是“怎么稳定传帧”，它还没有规定电机、阀门、传感器这些设备应该怎么解释数据。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 28, height: "100%" }}>
      <RevealPanel delay={0.4}>
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.92)",
            borderRadius: 32,
            border: "2px solid rgba(108, 180, 238, 0.16)",
            boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)",
            padding: "26px 22px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            justifyContent: "center",
          }}
        >
          <BusRail labels={["ECU", "BMS", "ABS", "仪表"]} emphasis={1} highlightColor={COLORS.primary} />
          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <Pill color={COLORS.primary}>两根线：CAN_H / CAN_L</Pill>
            <Pill color={COLORS.green}>广播式共享总线</Pill>
          </div>
        </div>
      </RevealPanel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <RevealPanel delay={0.8}>
          <CandyCard icon="🪄" color={COLORS.primary} title="多主结构" body="任何节点只要总线空闲，就可以尝试发报文。没有“绝对中心设备”。" />
        </RevealPanel>
        <RevealPanel delay={1.2}>
          <CandyCard icon="🛡️" color={COLORS.green} title="抗干扰强" body="差分信号配合 CRC、ACK 与错误处理，适合工业和汽车电磁环境。" />
        </RevealPanel>
        <RevealPanel delay={1.6}>
          <CandyCard icon="📮" color={COLORS.lavender} title="按 ID 收听" body="节点一般不关心是谁发的，而是根据报文标识符决定自己要不要处理。" />
        </RevealPanel>
        <RevealPanel delay={2}>
          <CandyCard icon="🎀" color={COLORS.accent} title="经典 CAN 载荷" body="Classical CAN 每帧最多 8 字节，所以设计时常把实时量拆成多个小帧。" />
        </RevealPanel>
      </div>
    </div>
  </SceneShell>
);

export const WhyCanScene: React.FC = () => (
  <SceneShell
    index="02"
    kicker="为什么汽车和工业爱用它"
    title="CAN 的强项不是“最快”，而是“可靠、协作、容错”"
    note="一根总线挂很多节点、线路又长、现场很吵的时候，CAN 往往比点对点串口更省线，也更容易做统一诊断。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <BulletCard
          delay={0.45}
          color={COLORS.primary}
          title="它比 UART 多了共享总线能力"
          lines={[
            "UART 更像两个人私聊，CAN 更像一个班级共用同一支麦克风。",
            "节点增加时，不必为每一对设备单独拉一组 TX/RX。",
            "通过报文 ID 做优先级调度，关键数据能先发出去。",
          ]}
        />
        <BulletCard
          delay={1.15}
          color={COLORS.green}
          title="它把错误处理做成了体系"
          lines={[
            "有位填充、CRC、ACK、错误帧、自动重发、错误计数器等机制。",
            "节点反复出错时，会先进入 error passive，严重时 bus off，减少拖累全网。",
            "这就是它在安全相关场景里很受欢迎的原因之一。",
          ]}
        />
        <BulletCard
          delay={1.85}
          color={COLORS.accent}
          title="它非常适合实时协作"
          lines={[
            "报文短、仲裁快，适合转速、温度、扭矩、电池状态这类周期广播。",
            "系统设计时常用“谁更关键谁 ID 更小”的思路安排优先级。",
          ]}
        />
      </div>
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 32,
          border: "2px solid rgba(108, 180, 238, 0.16)",
          boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)",
          padding: "26px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          justifyContent: "center",
        }}
      >
        {[
          { title: "布线复杂度", left: "UART / 私聊式", right: "CAN / 群聊式", leftWidth: 82, rightWidth: 58, color: COLORS.primary },
          { title: "容错能力", left: "通常靠上层补", right: "底层就有一套", leftWidth: 55, rightWidth: 92, color: COLORS.green },
          { title: "多节点协作", left: "自己额外设计", right: "天生适合", leftWidth: 48, rightWidth: 88, color: COLORS.accent },
        ].map((row, index) => (
          <RevealPanel delay={0.9 + index * 0.55} key={row.title}>
            <div style={{ borderRadius: 24, backgroundColor: "rgba(255,255,255,0.85)", padding: "20px 18px", border: "1px solid rgba(108,180,238,0.12)" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.white, marginBottom: 12 }}>{row.title}</div>
              <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 16 }}>
                <div style={{ fontSize: 20, color: COLORS.gray, lineHeight: 1.4 }}>{row.left}</div>
                <div>
                  <div style={{ height: 18, width: `${row.leftWidth}%`, borderRadius: 999, backgroundColor: "rgba(196,181,253,0.6)", marginBottom: 12 }} />
                  <div style={{ fontSize: 20, color: COLORS.gray, lineHeight: 1.4 }}>{row.right}</div>
                  <div style={{ height: 18, width: `${row.rightWidth}%`, borderRadius: 999, backgroundColor: row.color }} />
                </div>
              </div>
            </div>
          </RevealPanel>
        ))}
      </div>
    </div>
  </SceneShell>
);

export const ArbitrationScene: React.FC = () => (
  <SceneShell
    index="03"
    kicker="CAN 最迷人的细节之一"
    title="仲裁不是抢麦失败就撞包，而是边发边比较，优先级高者自然胜出"
    note="经典表述是：显性位 dominant=0，隐性位 recessive=1。谁在发送 1 时读到总线实际是 0，谁就知道自己输了。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 28, height: "100%" }}>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "28px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
        {[
          { id: "0x120", desc: "电机转矩，想尽快送达", color: COLORS.primary, winner: true },
          { id: "0x300", desc: "状态上报，也很重要但没那么急", color: COLORS.lavender, winner: false },
          { id: "0x580", desc: "诊断回复，通常实时性最低", color: COLORS.accent, winner: false },
        ].map((row, index) => (
          <RevealPanel delay={0.45 + index * 0.42} key={row.id}>
            <div style={{ borderRadius: 26, padding: "18px 20px", backgroundColor: `${row.color}1E`, border: `2px solid ${row.color}30`, display: "grid", gridTemplateColumns: "140px 1fr auto", gap: 16, alignItems: "center" }}>
              <div style={{ fontSize: 34, color: row.color, fontWeight: 700 }}>{row.id}</div>
              <div style={{ fontSize: 21, lineHeight: 1.4, color: COLORS.white }}>{row.desc}</div>
              <Pill color={row.winner ? COLORS.green : COLORS.gray}>{row.winner ? "赢得仲裁" : "暂停等待"}</Pill>
            </div>
          </RevealPanel>
        ))}
      </div>
      <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 22px", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
        <RevealPanel delay={0.8}>
          <div style={{ fontSize: 27, fontWeight: 800, color: COLORS.primary }}>关键理解：标识符越小，越容易在仲裁中获胜</div>
        </RevealPanel>
        <RevealPanel delay={1.2}>
          <svg width="760" height="220" viewBox="0 0 760 220">
            {["bit10", "bit9", "bit8", "bit7", "bit6", "bit5", "bit4"].map((bit, index) => (
              <g key={bit} transform={`translate(${36 + index * 100}, 24)`}>
                <rect x="0" y="0" width="84" height="58" rx="18" fill="rgba(255,255,255,0.84)" stroke={COLORS.primary} strokeWidth="2" />
                <text x="42" y="22" textAnchor="middle" fontSize="16" fontWeight="700" fill={COLORS.gray}>{bit}</text>
                <text x="42" y="46" textAnchor="middle" fontSize="24" fontWeight="800" fill={index < 3 ? COLORS.green : index === 3 ? COLORS.accent : COLORS.primary}>
                  {index < 3 ? "0" : index === 3 ? "差异位" : "..."}
                </text>
              </g>
            ))}
            <text x="50" y="136" fontSize="24" fontWeight="800" fill={COLORS.primary}>赢家看见 0，就继续发</text>
            <text x="50" y="174" fontSize="24" fontWeight="800" fill={COLORS.lavender}>输家若发 1 却读到 0，就会立刻停下</text>
            <text x="50" y="212" fontSize="24" fontWeight="800" fill={COLORS.accent}>所以总线没有“硬碰硬”，只是优先级在说话</text>
          </svg>
        </RevealPanel>
        <RevealPanel delay={2.2}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <CandyCard icon="0" color={COLORS.green} title="显性位" body="电平更强，会把总线压成 0。" />
            <CandyCard icon="1" color={COLORS.lavender} title="隐性位" body="如果别人发 0，它就会被覆盖。" />
            <CandyCard icon="💡" color={COLORS.accent} title="因此不撞包" body="输掉的节点只是停止发送，等下次空闲再来。" />
          </div>
        </RevealPanel>
      </div>
    </div>
  </SceneShell>
);

export const FrameScene: React.FC = () => (
  <SceneShell
    index="04"
    kicker="报文长什么样"
    title="经典 CAN 帧里，ID 负责优先级和含义，数据区负责装载有效信息"
    note="很多初学者会把 ID 当地址。更贴切的理解是“消息类型标签”。谁关心这个标签，谁就处理这条帧。"
  >
    <div style={{ display: "grid", gridTemplateRows: "auto auto", gap: 24, height: "100%" }}>
      <RevealPanel delay={0.4}>
        <div style={{ backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 32, border: "2px solid rgba(108, 180, 238, 0.16)", boxShadow: "0 18px 40px rgba(108, 180, 238, 0.14)", padding: "24px 20px 30px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.primary }}>一条标准数据帧的典型理解</div>
          <svg width="1600" height="122" viewBox="0 0 1600 122">
            <FrameField x={0} width={140} label="SOF" color={COLORS.accent} subtitle="起始位" />
            <FrameField x={150} width={230} label="Identifier" color={COLORS.primary} subtitle="11 或 29 位" />
            <FrameField x={390} width={120} label="RTR / IDE" color={COLORS.lavender} subtitle="帧控制" />
            <FrameField x={520} width={140} label="DLC" color={COLORS.green} subtitle="数据长度" />
            <FrameField x={670} width={360} label="Data" color={COLORS.orange} subtitle="经典 CAN 最多 8 字节" />
            <FrameField x={1040} width={220} label="CRC" color={COLORS.primary} subtitle="校验" />
            <FrameField x={1270} width={120} label="ACK" color={COLORS.green} subtitle="确认" />
            <FrameField x={1400} width={160} label="EOF" color={COLORS.accent} subtitle="结束" />
          </svg>
        </div>
      </RevealPanel>
      <div style={{ display: "grid", gridTemplateColumns: "0.92fr 1.08fr", gap: 24 }}>
        <BulletCard delay={1.1} color={COLORS.primary} title="ID 常见设计习惯" lines={["高优先级控制帧常放更小的 ID，例如扭矩、制动、急停。", "周期数据、事件数据、诊断数据常分段编号，便于筛选和调试。", "扩展帧把 ID 扩展到 29 位，但底层仲裁逻辑并没有改变。"]} />
        <BulletCard delay={1.8} color={COLORS.orange} title="有效载荷怎么装" lines={["8 字节不算大，所以大家会把多个量按 bit、byte 精心打包。", "要提前约定字节序、比例因子、偏移量、单位和刷新周期。", "如果你看到一个字节从 0 到 255 变化，不代表它天然就是温度，含义要看协议文档。"]} />
      </div>
    </div>
  </SceneShell>
);
