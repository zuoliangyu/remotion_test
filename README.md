# Remotion Test

这是一个统一维护的 Remotion root 工程。

当前已经内置 3 个视频 composition：

- `uart`
- `can`
- `adc-dac`

其中 `adc-dac` 是一支约 10 分钟的可爱风讲解视频，重点覆盖：

- ADC / DAC 基础原理
- 采样、量化、分辨率、滤波等关键概念
- STM32 中 ADC 的配置思路
- STM32 中 DAC 的配置思路
- ADC 与 DAC 在控制系统中的配合方式

## 项目结构

```text
remotion_test/
  package.json
  package-lock.json
  README.md
  AGENTS.md
  remotion.config.ts
  tsconfig.json
  dev.ps1
  export.ps1
  package-project.ps1
  scripts/
    dev.mjs
    export.mjs
  src/
    index.ts
    Root.tsx
    videos/
      uart/
      can/
      adc-dac/
  out/
  packages/
```

## 常用命令

安装依赖：

```powershell
npm install
```

启动预览：

```powershell
.\dev.ps1
```

也可以直接用 npm：

```powershell
npm run dev
```

导出默认视频：

```powershell
npm run export
```

默认会同时输出：

```text
out/<composition>-video-4x3.mp4
out/<composition>-video-16x9.mp4
```

例如：

- `can -> out/can-video-4x3.mp4`
- `can -> out/can-video-16x9.mp4`
- `adc-dac -> out/adc-dac-video-4x3.mp4`
- `adc-dac -> out/adc-dac-video-16x9.mp4`

导出指定 composition：

```powershell
.\export.ps1 -Composition uart
.\export.ps1 -Composition can
.\export.ps1 -Composition adc-dac
```

也可以直接传给 npm：

```powershell
npm run export -- --composition adc-dac
```

如果要指定比例：

```powershell
npm run export -- --composition adc-dac --aspect 16x9
npm run export -- --composition adc-dac --aspect 4x3,16x9
```

说明：

- 不传 `--aspect` 时，默认同时导出 `4:3` 和 `16:9`
- 传单个 `--aspect` 时，默认文件名仍然是 `out/<composition>-video.mp4`
- 同时传多个 `--aspect` 时，输出文件会自动追加后缀，例如 `out/adc-dac-video-4x3.mp4`
- 如果显式传了 `--output`，单比例直接使用该文件名，多比例时会自动追加比例后缀

更多导出例子：

```powershell
.\export.ps1 -Composition adc-dac -Output out\demo.mp4
.\export.ps1 -Composition adc-dac -Aspect 16x9
.\export.ps1 -Composition adc-dac -Aspect 4x3,16x9
.\export.ps1 -Composition adc-dac -DryRun
```

## 打包单项目

根目录的 [package-project.ps1](E:/zuolan_lib/remotion_test/package-project.ps1) 可以把某一个视频单独打包出来。

打包目标不再需要手工维护白名单。

脚本会自动识别所有满足以下条件的视频目录：

- 位于 `src/videos/<id>/`
- 目录下存在 `Root.tsx`

也就是说，以后新增一个视频时，只要目录结构符合这个规范，就可以直接打包：

```powershell
.\package-project.ps1 -Target <id>
```

当前可识别的目标例如：

- `uart`
- `can`
- `adc-dac`
- `all`

示例：

```powershell
.\package-project.ps1 -Target adc-dac
.\package-project.ps1 -Target adc-dac -DryRun
.\package-project.ps1 -Target adc-dac -IncludeOutputs
```

打包产物默认放在：

```text
packages/
```

例如：

- `packages/adc-dac-video-package.zip`
- `packages/fu-test-adc-dac-video/`

如果后续新增 `spi`、`i2c`、`pwm-demo` 之类的新视频，不需要再改 [package-project.ps1](E:/zuolan_lib/remotion_test/package-project.ps1)，只要 `src/videos/<id>/Root.tsx` 存在即可。

## 入口与源码位置

统一 composition 注册入口：

[src/Root.tsx](E:/zuolan_lib/remotion_test/src/Root.tsx)

这里本身不再手工维护 composition 列表，而是转发到自动生成的注册表：

- [src/generated/video-roots.tsx](E:/zuolan_lib/remotion_test/src/generated/video-roots.tsx)

这个文件会在执行预览或导出前由 [scripts/sync-video-registry.mjs](E:/zuolan_lib/remotion_test/scripts/sync-video-registry.mjs) 自动刷新。

所以以后新增视频时，通常只需要：

1. 新建 `src/videos/<id>/`
2. 提供该视频自己的 `Root.tsx`
3. 运行 `.\dev.ps1` 或 `.\export.ps1 -Composition <id>`

不需要再手工修改全局 [src/Root.tsx](E:/zuolan_lib/remotion_test/src/Root.tsx)。

### UART

主要源码：

- [src/videos/uart/Uart.tsx](E:/zuolan_lib/remotion_test/src/videos/uart/Uart.tsx)
- [src/videos/uart/metadata.ts](E:/zuolan_lib/remotion_test/src/videos/uart/metadata.ts)
- [src/videos/uart/styles.ts](E:/zuolan_lib/remotion_test/src/videos/uart/styles.ts)
- [src/videos/uart/scenes](E:/zuolan_lib/remotion_test/src/videos/uart/scenes)

### CAN

主要源码：

- [src/videos/can/Can.tsx](E:/zuolan_lib/remotion_test/src/videos/can/Can.tsx)
- [src/videos/can/styles.ts](E:/zuolan_lib/remotion_test/src/videos/can/styles.ts)
- [src/videos/can/can-guide/shared.tsx](E:/zuolan_lib/remotion_test/src/videos/can/can-guide/shared.tsx)
- [src/videos/can/can-guide/basics.tsx](E:/zuolan_lib/remotion_test/src/videos/can/can-guide/basics.tsx)
- [src/videos/can/can-guide/protocols.tsx](E:/zuolan_lib/remotion_test/src/videos/can/can-guide/protocols.tsx)
- [src/videos/can/can-guide/advanced.tsx](E:/zuolan_lib/remotion_test/src/videos/can/can-guide/advanced.tsx)

### ADC / DAC

主要源码：

- [src/videos/adc-dac/AdcDac.tsx](E:/zuolan_lib/remotion_test/src/videos/adc-dac/AdcDac.tsx)
- [src/videos/adc-dac/styles.ts](E:/zuolan_lib/remotion_test/src/videos/adc-dac/styles.ts)
- [src/videos/adc-dac/CuteElements.tsx](E:/zuolan_lib/remotion_test/src/videos/adc-dac/CuteElements.tsx)
- [src/videos/adc-dac/adc-dac-guide/shared.tsx](E:/zuolan_lib/remotion_test/src/videos/adc-dac/adc-dac-guide/shared.tsx)
- [src/videos/adc-dac/adc-dac-guide/scenes.tsx](E:/zuolan_lib/remotion_test/src/videos/adc-dac/adc-dac-guide/scenes.tsx)

## 修改视频时长

UART：

[src/videos/uart/metadata.ts](E:/zuolan_lib/remotion_test/src/videos/uart/metadata.ts)

CAN：

[src/videos/can/can-guide/shared.tsx](E:/zuolan_lib/remotion_test/src/videos/can/can-guide/shared.tsx)

ADC / DAC：

[src/videos/adc-dac/adc-dac-guide/shared.tsx](E:/zuolan_lib/remotion_test/src/videos/adc-dac/adc-dac-guide/shared.tsx)

当前 `adc-dac` 的总时长由 `SCENE_DURATIONS_SECONDS` 和 `TRANSITION_SECONDS` 共同决定。

## 修改分辨率和帧率

UART：

[src/videos/uart/styles.ts](E:/zuolan_lib/remotion_test/src/videos/uart/styles.ts)

CAN：

[src/videos/can/styles.ts](E:/zuolan_lib/remotion_test/src/videos/can/styles.ts)

ADC / DAC：

[src/videos/adc-dac/styles.ts](E:/zuolan_lib/remotion_test/src/videos/adc-dac/styles.ts)

关键参数：

- `FPS`
- `WIDTH`
- `HEIGHT`

## 当前建议工作流

日常开发：

```powershell
.\dev.ps1
```

导出某个视频：

```powershell
.\export.ps1 -Composition uart
.\export.ps1 -Composition can
.\export.ps1 -Composition adc-dac
```

给别人单独发 ADC / DAC 项目：

```powershell
.\package-project.ps1 -Target adc-dac
```
