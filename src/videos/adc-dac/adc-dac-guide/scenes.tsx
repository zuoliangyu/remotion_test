import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../styles";
import {
  bodyFont,
  BulletListCard,
  ChipMascot,
  CodeBlockPanel,
  FlowDiagram,
  headingFont,
  InfoCard,
  panelStyle,
  Pill,
  RevealPanel,
  SceneShell,
  TitleSplash,
  WaveCard,
} from "./shared";

const configSnippet = (lines: string[]) => lines;

export const AdcDacTitleScene: React.FC = () => (
  <TitleSplash
    title={"ADC 与 DAC 原理\n还有 STM32 里怎么配"}
    subtitle="从模拟信号、采样量化，到 HAL/CubeMX 配置流程，一次串起来"
  />
);

export const AnalogDigitalScene: React.FC = () => (
  <SceneShell
    index="01"
    kicker="先搞懂为什么 MCU 一定要接触 ADC / DAC"
    title="现实世界大多是连续变化的，单片机却只会处理离散数字"
    note="ADC 是把现实世界搬进 MCU；DAC 是把 MCU 的结果重新送回模拟世界。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.1fr 0.9fr", gap: 22 }}>
      <WaveCard title="模拟量" subtitle="连续变化" color={COLORS.primary} kind="analog" delay={0.2} />
      <WaveCard title="数字量" subtitle="离散状态" color={COLORS.accent} kind="digital" delay={0.35} />
      <RevealPanel delay={0.5}>
        <div style={{ ...panelStyle, padding: "24px 24px 20px", height: "100%" }}>
          <div style={{ fontSize: 28, color: COLORS.secondary, fontWeight: 800, marginBottom: 14 }}>
            常见场景
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <InfoCard
              title="传感器输入"
              body="电压、温度、光照、麦克风等都天然是模拟量，必须先采样。"
              icon="AIN"
              color={COLORS.primary}
            />
            <InfoCard
              title="执行器输出"
              body="音频、基准电压、控制量要平滑输出时，DAC 比单纯 GPIO 更合适。"
              icon="AOUT"
              color={COLORS.secondary}
            />
          </div>
        </div>
      </RevealPanel>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="模拟量的特点"
        items={["幅值连续，时间也连续。", "稍有噪声就会出现波动。", "更像现实世界的原始样子。"]}
        color={COLORS.primary}
        delay={0.55}
      />
      <BulletListCard
        title="数字量的特点"
        items={["便于计算、存储和通信。", "抗干扰和复制能力更强。", "适合 MCU 的寄存器与总线体系。"]}
        color={COLORS.accent}
        delay={0.7}
      />
      <BulletListCard
        title="桥梁为什么重要"
        items={["没有 ADC，MCU 看不懂传感器。", "没有 DAC，MCU 很难输出连续电压。", "很多控制系统要两头都打通。"]}
        color={COLORS.secondary}
        delay={0.85}
      />
    </div>
  </SceneShell>
);

export const AdcOverviewScene: React.FC = () => (
  <SceneShell
    index="02"
    kicker="ADC 的本质"
    title="ADC 会把连续电压切成一格一格，再用二进制编号"
    note="它不是直接“看见”模拟量，而是先取样，再把幅值映射到有限等级。"
  >
    <FlowDiagram
      delay={0.2}
      items={[
        { title: "输入电压", note: "比如 0~3.3V 的传感器输出", color: COLORS.primary },
        { title: "采样保持", note: "先在某一时刻把电压“冻结”住", color: COLORS.orange },
        { title: "量化编码", note: "映射成 0~4095 这样的数字", color: COLORS.accent },
        { title: "寄存器结果", note: "MCU 读取后做滤波、显示或控制", color: COLORS.secondary },
      ]}
    />

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
      <RevealPanel delay={0.45}>
        <InfoCard
          title="采样"
          body="在时间轴上选取离散时刻，并把当时的电压值记下来。"
          icon="T"
          color={COLORS.orange}
        />
      </RevealPanel>
      <RevealPanel delay={0.6}>
        <InfoCard
          title="量化"
          body="把连续电压区间切成固定等级，等级越多，精度通常越高。"
          icon="Q"
          color={COLORS.accent}
        />
      </RevealPanel>
      <RevealPanel delay={0.75}>
        <InfoCard
          title="编码"
          body="把等级编号保存成二进制数字，方便 CPU 和 DMA 继续处理。"
          icon="BIN"
          color={COLORS.secondary}
        />
      </RevealPanel>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 22, marginTop: 22 }}>
      <WaveCard title="连续波形被离散化" subtitle="ADC 前" color={COLORS.primary} kind="analog" delay={0.9} />
      <WaveCard title="等级化结果" subtitle="ADC 后" color={COLORS.accent} kind="stairs" delay={1.05} />
    </div>
  </SceneShell>
);

export const SamplingScene: React.FC = () => (
  <SceneShell
    index="03"
    kicker="采样率决定时间分辨率"
    title="采样不够快，就会错过变化；采样太慢，还会出现混叠"
    note="工程上最常见的坑不是“ADC 坏了”，而是采样率和信号频率根本不匹配。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
      <WaveCard title="原始模拟信号" subtitle="时间连续" color={COLORS.primary} kind="analog" delay={0.2} />
      <WaveCard title="采样后的阶梯感" subtitle="时间离散" color={COLORS.orange} kind="stairs" delay={0.35} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="采样率太低会怎样"
        items={["波形细节被吞掉。", "高频看起来像低频。", "做控制时会让系统响应变钝。"]}
        color={COLORS.coral}
        delay={0.55}
      />
      <BulletListCard
        title="奈奎斯特直觉"
        items={["要还原最高频率 fmax。", "采样率至少大于 2 × fmax。", "实际工程常留更大裕量。"]}
        color={COLORS.primary}
        delay={0.7}
      />
      <BulletListCard
        title="STM32 上怎么体现"
        items={["ADC 时钟会限制最快转换速度。", "单通道和多通道扫描的吞吐不同。", "触发源决定采样节奏是否稳定。"]}
        color={COLORS.secondary}
        delay={0.85}
      />
    </div>

    <div
      style={{
        ...panelStyle,
        padding: "20px 24px",
        marginTop: 22,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.accent, marginBottom: 10 }}>
          记忆公式
        </div>
        <div style={{ fontSize: 24, lineHeight: 1.5, color: COLORS.ink }}>
          有效采样率 = ADC 单次转换时间、通道数、触发频率、DMA 搬运能力共同决定。
        </div>
      </div>
      <Pill color={COLORS.accent}>fs 至少大于 2 × fmax</Pill>
    </div>
  </SceneShell>
);

export const QuantizationScene: React.FC = () => (
  <SceneShell
    index="04"
    kicker="分辨率决定幅值分辨率"
    title="位数越高，每一格越细，但速度、噪声和参考电压也会一起影响结果"
    note="在 STM32 里，常见是 12 位 ADC；读数要结合 Vref、校准和前端阻抗一起看。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
      <RevealPanel delay={0.2}>
        <InfoCard title="8 位" body="只有 256 级，适合粗略判断，运算简单。" icon="8b" color={COLORS.orange} />
      </RevealPanel>
      <RevealPanel delay={0.35}>
        <InfoCard
          title="12 位"
          body="4096 级，是 STM32 里最常见、最平衡的方案。"
          icon="12b"
          color={COLORS.primary}
        />
      </RevealPanel>
      <RevealPanel delay={0.5}>
        <InfoCard
          title="更高位数"
          body="等级更多，但系统噪声和参考源不稳时，理论精度不一定能真正用上。"
          icon="16b"
          color={COLORS.secondary}
        />
      </RevealPanel>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 22, marginTop: 22 }}>
      <RevealPanel delay={0.65}>
        <div style={{ ...panelStyle, padding: "24px 26px", height: "100%" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.accent, marginBottom: 14 }}>
            电压换算最常见公式
          </div>
          <div style={{ fontFamily: headingFont, fontSize: 42, color: COLORS.ink, marginBottom: 16 }}>
            Vin = Raw / (2^N - 1) × Vref
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 22, lineHeight: 1.48 }}>
            <div>`Raw` 是 ADC 读数。</div>
            <div>`N` 是分辨率位数，比如 12。</div>
            <div>`Vref` 通常跟 MCU 模拟参考电压相关，不一定绝对等于 3.3V。</div>
          </div>
        </div>
      </RevealPanel>
      <BulletListCard
        title="为什么读数会抖"
        items={["量化本身就有最小步进误差。", "参考电压不稳会整体漂移。", "采样时间太短，前端没来得及充电。"]}
        color={COLORS.coral}
        delay={0.8}
      />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="工程判断方式"
        items={["先看分辨率够不够。", "再看噪声和滤波是否合理。", "最后再考虑软件平均或过采样。"]}
        color={COLORS.secondary}
        delay={0.95}
      />
      <BulletListCard
        title="STM32 读电位器的直觉"
        items={["0V 接近 0。", "3.3V 接近 4095。", "中间位置就是按比例变化。"]}
        color={COLORS.primary}
        delay={1.1}
      />
    </div>
  </SceneShell>
);

export const Stm32AdcPathScene: React.FC = () => (
  <SceneShell
    index="05"
    kicker="把原理映射到 STM32 外设"
    title="在 STM32 里，ADC 不是一个孤零零的函数，而是一整条采样链路"
    note="从 GPIO 模拟输入到 EOC/DMA，每一个环节都影响最终读数和实时性。"
  >
    <FlowDiagram
      delay={0.2}
      items={[
        { title: "GPIO 模拟模式", note: "关闭数字输入路径，减少干扰", color: COLORS.primary },
        { title: "ADC 通道", note: "选中对应引脚或内部通道", color: COLORS.orange },
        { title: "规则组 / 扫描", note: "决定一次采多少路、按什么顺序", color: COLORS.accent },
        { title: "中断 / DMA", note: "把结果送给 CPU 或内存", color: COLORS.secondary },
      ]}
    />

    <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr 1fr", gap: 22, marginTop: 22 }}>
      <RevealPanel delay={0.45}>
        <div
          style={{
            ...panelStyle,
            padding: 24,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <ChipMascot label="ADC" accent={COLORS.primary} size={260} />
        </div>
      </RevealPanel>
      <BulletListCard
        title="规则组常用场景"
        items={["定时器周期触发采样。", "扫描多个传感器。", "配 DMA 连续搬运到缓冲区。"]}
        color={COLORS.primary}
        delay={0.6}
      />
      <BulletListCard
        title="注入组的直觉"
        items={["优先级更高。", "适合关键时刻插队采样。", "电机控制里比较常见。"]}
        color={COLORS.orange}
        delay={0.75}
      />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="单次转换"
        items={["适合按键触发或低频采样。", "代码直观，调试简单。", "CPU 需要自己等结果。"]}
        color={COLORS.accent}
        delay={0.9}
      />
      <BulletListCard
        title="连续 + DMA"
        items={["适合波形采集和多路传感器。", "吞吐高，CPU 压力小。", "但要注意缓冲区、对齐和处理节拍。"]}
        color={COLORS.secondary}
        delay={1.05}
      />
    </div>
  </SceneShell>
);

export const Stm32AdcConfigScene: React.FC = () => (
  <SceneShell
    index="06"
    kicker="STM32 ADC 配置顺序"
    title="你可以把 ADC 初始化理解成：开门、选路、定节奏、校准、开始采"
    note="CubeMX 会帮你生成骨架，但你仍然要知道每个选项背后的物理含义。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 22 }}>
      <CodeBlockPanel
        title="ADC 典型流程"
        accent={COLORS.primary}
        delay={0.2}
        lines={configSnippet([
          "__HAL_RCC_GPIOA_CLK_ENABLE();",
          "__HAL_RCC_ADC1_CLK_ENABLE();",
          "",
          "GPIO_InitStruct.Mode = GPIO_MODE_ANALOG;",
          "HAL_GPIO_Init(GPIOA, &GPIO_InitStruct);",
          "",
          "hadc1.Init.Resolution = ADC_RESOLUTION_12B;",
          "hadc1.Init.ContinuousConvMode = DISABLE;",
          "hadc1.Init.ExternalTrigConv = ADC_SOFTWARE_START;",
          "HAL_ADC_Init(&hadc1);",
          "",
          "sConfig.Channel = ADC_CHANNEL_5;",
          "sConfig.SamplingTime = ADC_SAMPLETIME_47CYCLES_5;",
          "HAL_ADC_ConfigChannel(&hadc1, &sConfig);",
          "",
          "HAL_ADCEx_Calibration_Start(&hadc1);",
          "HAL_ADC_Start(&hadc1);",
          "HAL_ADC_PollForConversion(&hadc1, 10);",
          "raw = HAL_ADC_GetValue(&hadc1);",
        ])}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <BulletListCard
          title="步骤 1：开时钟 + GPIO"
          items={["GPIO 一定切到模拟模式。", "对应 ADC 外设时钟也要打开。", "有的芯片还要处理模拟开关或时钟源。"]}
          color={COLORS.primary}
          delay={0.45}
        />
        <BulletListCard
          title="步骤 2：设模式"
          items={["分辨率、扫描、连续转换。", "数据对齐方式。", "软件触发还是外部触发。"]}
          color={COLORS.orange}
          delay={0.6}
        />
        <BulletListCard
          title="步骤 3：设通道"
          items={["选具体 channel。", "配采样时间。", "多通道时确认 rank 顺序。"]}
          color={COLORS.accent}
          delay={0.75}
        />
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="步骤 4：校准与启动"
        items={["支持校准的系列建议先校准。", "启动后可以轮询、中断或 DMA 读结果。", "第一次读值前给模拟前端一点稳定时间更保险。"]}
        color={COLORS.secondary}
        delay={0.9}
      />
      <BulletListCard
        title="最容易漏掉的地方"
        items={["只改了通道，忘了改 GPIO 引脚。", "采样时间太短。", "多通道 DMA 缓冲长度和 rank 不一致。"]}
        color={COLORS.coral}
        delay={1.05}
      />
    </div>
  </SceneShell>
);

export const Stm32AdcTipsScene: React.FC = () => (
  <SceneShell
    index="07"
    kicker="把采样做稳"
    title="STM32 上 ADC 真正难的通常不是“怎么读”，而是“怎么读得准、读得稳、读得及时”"
    note="采样时间、触发方式、DMA、参考源与前端阻抗，往往决定成败。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
      <BulletListCard
        title="采样时间"
        items={["信号源阻抗高时要适当拉长。", "太短会让采样电容充不满。", "表现出来就是值偏低或抖动。"]}
        color={COLORS.orange}
        delay={0.2}
      />
      <BulletListCard
        title="触发与节拍"
        items={["软件触发适合简单场景。", "定时器触发更稳，适合周期采样。", "控制系统常用固定节拍避免抖动。"]}
        color={COLORS.primary}
        delay={0.35}
      />
      <BulletListCard
        title="DMA 与缓冲"
        items={["连续采集建议 DMA。", "循环缓冲配半传输/全传输处理很常见。", "别忘了数据宽度和对齐。"]}
        color={COLORS.secondary}
        delay={0.5}
      />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="Vref 与校准"
        items={["参考电压不稳，任何换算都会偏。", "部分 STM32 可读内部 Vrefint 做补偿。", "校准可以降低失调误差。"]}
        color={COLORS.accent}
        delay={0.7}
      />
      <BulletListCard
        title="软件后处理"
        items={["移动平均适合抑制抖动。", "中值滤波适合偶发尖峰。", "过采样可以换来更平滑的结果。"]}
        color={COLORS.coral}
        delay={0.85}
      />
    </div>

    <div style={{ ...panelStyle, padding: "22px 24px", marginTop: 22 }}>
      <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.secondary, marginBottom: 12 }}>
        一个工程直觉
      </div>
      <div style={{ fontSize: 24, lineHeight: 1.55, color: COLORS.ink }}>
        先用最简单的单次采样把链路打通，再切到定时器触发或 DMA。不要一上来就把扫描、多通道、中断、DMA 全开。
      </div>
    </div>
  </SceneShell>
);

export const DacOverviewScene: React.FC = () => (
  <SceneShell
    index="08"
    kicker="DAC 的本质"
    title="DAC 会把数字值映射回电压或电流，让 MCU 重新拥有“连续输出”能力"
    note="数字到模拟的恢复通常不会一步到位，很多时候还需要缓冲、滤波和触发节拍配合。"
  >
    <FlowDiagram
      delay={0.2}
      items={[
        { title: "数字寄存器值", note: "CPU 或 DMA 写入 0~4095", color: COLORS.primary },
        { title: "电阻网络 / 内核", note: "把数字等级映射为模拟电平", color: COLORS.accent },
        { title: "输出缓冲", note: "增强驱动能力，减小负载影响", color: COLORS.secondary },
        { title: "模拟输出", note: "给后级电路、音频或控制量使用", color: COLORS.orange },
      ]}
    />

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
      <WaveCard title="写入的数字值" subtitle="寄存器更新" color={COLORS.primary} kind="digital" delay={0.45} />
      <WaveCard title="DAC 阶梯输出" subtitle="离散电平" color={COLORS.accent} kind="stairs" delay={0.6} />
      <WaveCard title="加滤波后更平滑" subtitle="更像模拟量" color={COLORS.secondary} kind="filtered" delay={0.75} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="DAC 常见用途"
        items={["输出基准电压。", "生成波形。", "做简单音频或控制量输出。"]}
        color={COLORS.orange}
        delay={0.9}
      />
      <BulletListCard
        title="为什么还会配定时器"
        items={["希望每次更新都按固定采样率发生。", "生成正弦波、锯齿波时节拍必须稳定。", "常和 DMA 搭配形成持续输出。"]}
        color={COLORS.secondary}
        delay={1.05}
      />
    </div>
  </SceneShell>
);

export const DacModesScene: React.FC = () => (
  <SceneShell
    index="09"
    kicker="看懂 DAC 的输出习性"
    title="DAC 输出的不是“完美连续电压”，它同样有分辨率、建立时间、驱动能力这些现实限制"
    note="STM32 的 DAC 很适合控制和基础波形，但别把它想成专业信号源。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
      <RevealPanel delay={0.2}>
        <InfoCard
          title="静态输出"
          body="写一个值，输出一个稳定电压，适合偏置和阈值控制。"
          icon="DC"
          color={COLORS.primary}
        />
      </RevealPanel>
      <RevealPanel delay={0.35}>
        <InfoCard
          title="查表波形"
          body="正弦表、三角表交给 DMA + 定时器，输出更稳定。"
          icon="LUT"
          color={COLORS.secondary}
        />
      </RevealPanel>
      <RevealPanel delay={0.5}>
        <InfoCard
          title="音频 / 控制"
          body="低速控制很好用，但高保真音频往往需要更专业方案。"
          icon="CTRL"
          color={COLORS.accent}
        />
      </RevealPanel>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="看三个关键词"
        items={["分辨率：最小可调步进。", "建立时间：从改值到稳定要多久。", "输出范围：通常与参考电压、缓冲配置有关。"]}
        color={COLORS.orange}
        delay={0.7}
      />
      <BulletListCard
        title="真实电路里还要想"
        items={["后级负载会不会太重。", "是否需要 RC 滤波。", "输出缓冲开关对精度和驱动的影响。"]}
        color={COLORS.coral}
        delay={0.85}
      />
    </div>

    <div
      style={{
        ...panelStyle,
        padding: "22px 26px",
        marginTop: 22,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 18,
      }}
    >
      {[
        ["关键词 1", "写值频率越高，越需要稳定触发。"],
        ["关键词 2", "电压平滑不够时，加滤波或提高更新点数。"],
        ["关键词 3", "有些 STM32 型号没有 DAC，选型时先确认。"],
      ].map(([title, body], index) => (
        <div
          key={title}
          style={{
            borderRadius: 24,
            backgroundColor: "#FFFDF8",
            padding: "18px 18px 16px",
            border: `2px solid ${[COLORS.primary, COLORS.secondary, COLORS.accent][index]}1E`,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: [COLORS.primary, COLORS.secondary, COLORS.accent][index],
              marginBottom: 8,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 21, lineHeight: 1.46 }}>{body}</div>
        </div>
      ))}
    </div>
  </SceneShell>
);

export const Stm32DacConfigScene: React.FC = () => (
  <SceneShell
    index="10"
    kicker="STM32 DAC 配置顺序"
    title="DAC 的初始化思路是：开时钟、开引脚、定触发、定缓冲、启动通道、持续喂数"
    note="如果你要输出连续波形，几乎都会走“定时器 + DMA + 查表”的经典组合。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 22 }}>
      <CodeBlockPanel
        title="DAC 典型流程"
        accent={COLORS.secondary}
        delay={0.2}
        lines={configSnippet([
          "__HAL_RCC_GPIOA_CLK_ENABLE();",
          "__HAL_RCC_DAC_CLK_ENABLE();",
          "",
          "GPIO_InitStruct.Mode = GPIO_MODE_ANALOG;",
          "HAL_GPIO_Init(GPIOA, &GPIO_InitStruct);",
          "",
          "HAL_DAC_Init(&hdac);",
          "sConfig.DAC_Trigger = DAC_TRIGGER_T6_TRGO;",
          "sConfig.DAC_OutputBuffer = DAC_OUTPUTBUFFER_ENABLE;",
          "HAL_DAC_ConfigChannel(&hdac, &sConfig, DAC_CHANNEL_1);",
          "",
          "HAL_DAC_Start(&hdac, DAC_CHANNEL_1);",
          "HAL_DAC_SetValue(",
          "  &hdac, DAC_CHANNEL_1, DAC_ALIGN_12B_R, value",
          ");",
          "",
          "// 连续波形时：TIM6 + DMA + wavetable",
        ])}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <BulletListCard
          title="GPIO 与外设"
          items={["确认芯片真的带 DAC。", "确认对应输出引脚。", "GPIO 同样切模拟模式。"]}
          color={COLORS.secondary}
          delay={0.45}
        />
        <BulletListCard
          title="触发方式"
          items={["静态输出可用软件写值。", "周期输出推荐定时器 TRGO。", "波形表更新要看触发频率。"]}
          color={COLORS.primary}
          delay={0.6}
        />
        <BulletListCard
          title="数据对齐"
          items={["常见 8 位右对齐。", "常见 12 位右对齐。", "API 传值时对齐方式要和数据范围一致。"]}
          color={COLORS.orange}
          delay={0.75}
        />
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="DMA 输出波形"
        items={["准备一张波形查找表。", "定时器按固定速率触发 DAC。", "DMA 把数组值按顺序搬到数据寄存器。"]}
        color={COLORS.accent}
        delay={0.9}
      />
      <BulletListCard
        title="常见问题"
        items={["输出有台阶感，是正常的。", "负载太重会让波形变形。", "频率不对时先查定时器与表长度。"]}
        color={COLORS.coral}
        delay={1.05}
      />
    </div>
  </SceneShell>
);

export const AdcDacLoopScene: React.FC = () => (
  <SceneShell
    index="11"
    kicker="ADC 和 DAC 在系统里怎么配合"
    title="一个完整的 STM32 控制系统，往往是先采回来，再算一遍，最后再模拟输出"
    note="从“看世界”到“影响世界”，ADC 和 DAC 常常是一前一后的搭档。"
  >
    <FlowDiagram
      delay={0.2}
      items={[
        { title: "电位器 / 传感器", note: "ADC 周期采样，得到原始电压", color: COLORS.primary },
        { title: "STM32 算法", note: "滤波、缩放、限幅、查表", color: COLORS.accent },
        { title: "DAC 输出", note: "变成控制电压或测试波形", color: COLORS.secondary },
        { title: "后级执行器", note: "驱动模块、放大器或示波观察", color: COLORS.orange },
      ]}
    />

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="输入端任务"
        items={["定时器触发 ADC。", "DMA 收集一批样本。", "平均后降低抖动。"]}
        color={COLORS.primary}
        delay={0.45}
      />
      <BulletListCard
        title="中间算法"
        items={["把 0~4095 映射到目标控制范围。", "可加死区、限速、PID 等逻辑。", "有时候会先变成浮点，再变回整数。"]}
        color={COLORS.accent}
        delay={0.6}
      />
      <BulletListCard
        title="输出端任务"
        items={["更新 DAC 数据寄存器。", "必要时用滤波平滑台阶。", "观察建立时间是否满足需求。"]}
        color={COLORS.secondary}
        delay={0.75}
      />
    </div>

    <div style={{ ...panelStyle, padding: "22px 26px", marginTop: 22 }}>
      <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.orange, marginBottom: 12 }}>
        一个很实用的学习项目
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 18 }}>
        <div
          style={{
            borderRadius: 24,
            backgroundColor: "#FFFDF8",
            padding: "18px 20px",
            border: `2px solid ${COLORS.orange}1E`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.orange, marginBottom: 10 }}>
            电位器调电压输出
          </div>
          <div style={{ fontSize: 21, lineHeight: 1.48 }}>
            ADC 读取旋钮位置，软件做简单平均，再通过 DAC 输出对应电压。
          </div>
        </div>
        <div
          style={{
            borderRadius: 24,
            backgroundColor: "#FFFDF8",
            padding: "18px 20px",
            border: `2px solid ${COLORS.primary}1E`,
            fontSize: 21,
            lineHeight: 1.48,
          }}
        >
          这个例子能同时练到：GPIO 模拟模式、ADC 校准、定时器节拍、DMA 缓冲、DAC 对齐方式，以及示波器观测输出波形。
        </div>
      </div>
    </div>
  </SceneShell>
);

export const ChecklistScene: React.FC = () => (
  <SceneShell
    index="12"
    kicker="上板调试前后的检查清单"
    title="如果 ADC/DAC 表现不对，先按链路从外到内排查，不要一上来就怀疑 HAL"
    note="大多数问题最后都会落在引脚、时钟、触发、采样时间、参考源或负载上。"
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
      <BulletListCard
        title="ADC 排查"
        items={["引脚是不是模拟模式。", "通道号和引脚有没有对上。", "采样时间是否足够。"]}
        color={COLORS.primary}
        delay={0.2}
      />
      <BulletListCard
        title="DAC 排查"
        items={["芯片和引脚是否支持 DAC。", "通道号是否正确。", "输出缓冲和负载是否匹配。"]}
        color={COLORS.secondary}
        delay={0.35}
      />
      <BulletListCard
        title="公共排查"
        items={["时钟有没有开。", "定时器触发频率是否正确。", "DMA 缓冲长度和数据宽度是否一致。"]}
        color={COLORS.accent}
        delay={0.5}
      />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 22 }}>
      <BulletListCard
        title="示波器 / 万用表怎么用"
        items={["先看引脚有没有真实电压变化。", "再看节拍是否稳定。", "最后再看波形是否满足目标。"]}
        color={COLORS.orange}
        delay={0.7}
      />
      <BulletListCard
        title="学习顺序建议"
        items={["先做单通道 ADC。", "再做单通道 DAC。", "最后再做 ADC + 定时器 + DMA + DAC 闭环。"]}
        color={COLORS.coral}
        delay={0.85}
      />
    </div>

    <div
      style={{
        ...panelStyle,
        padding: "22px 26px",
        marginTop: 22,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16,
      }}
    >
      {["引脚", "时钟", "节拍", "参考源"].map((label, index) => (
        <div
          key={label}
          style={{
            borderRadius: 22,
            padding: "18px 16px",
            textAlign: "center",
            backgroundColor: `${[COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.orange][index]}16`,
            border: `2px solid ${[COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.orange][index]}22`,
          }}
        >
          <div
            style={{
              fontFamily: headingFont,
              fontSize: 30,
              fontWeight: 700,
              color: [COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.orange][index],
              marginBottom: 8,
            }}
          >
            {label}
          </div>
          <div style={{ fontSize: 20, lineHeight: 1.4 }}>先检查这四个关键词</div>
        </div>
      ))}
    </div>
  </SceneShell>
);

export const SummaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [0, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        padding: 60,
        justifyContent: "center",
        alignItems: "center",
        color: COLORS.ink,
        fontFamily: bodyFont,
        background: "radial-gradient(circle at center, #FFFDFB 0%, #FFF4E7 56%, #FFE9D5 100%)",
      }}
    >
      <div
        style={{
          ...panelStyle,
          width: 1320,
          padding: "40px 46px",
          transform: `scale(${0.94 + progress * 0.06})`,
          opacity: progress,
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 22 }}>
          <ChipMascot label="ADC" accent={COLORS.primary} size={210} />
          <ChipMascot label="DAC" accent={COLORS.secondary} size={210} />
        </div>
        <div
          style={{
            fontFamily: headingFont,
            fontSize: 70,
            fontWeight: 700,
            textAlign: "center",
            lineHeight: 1.08,
            marginBottom: 18,
          }}
        >
          ADC 负责“把世界读进来”
          <br />
          DAC 负责“把结果送出去”
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, marginBottom: 20 }}>
          {[
            ["ADC 原理", "采样、量化、编码，决定你怎么读模拟信号。"],
            ["STM32 ADC", "看 GPIO、通道、采样时间、触发、DMA、校准。"],
            ["STM32 DAC", "看触发、对齐、输出缓冲、查表和定时器节拍。"],
          ].map(([title, body], index) => (
            <div
              key={title}
              style={{
                borderRadius: 24,
                padding: "20px 18px",
                backgroundColor: "#FFFDF8",
                border: `2px solid ${[COLORS.primary, COLORS.accent, COLORS.secondary][index]}22`,
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: [COLORS.primary, COLORS.accent, COLORS.secondary][index],
                  marginBottom: 10,
                }}
              >
                {title}
              </div>
              <div style={{ fontSize: 22, lineHeight: 1.48 }}>{body}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 28,
            lineHeight: 1.5,
            color: COLORS.muted,
            fontWeight: 700,
          }}
        >
          先把单通道链路跑通，再逐步叠加定时器、中断、DMA 和滤波，学习体验会顺很多。
        </div>
      </div>
    </AbsoluteFill>
  );
};
