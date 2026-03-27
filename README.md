# Remotion_test

这是一个统一的 Remotion 视频工程。

当前仓库已经整理成：

- 一个根目录主工程
- 多个视频 Composition 共用一套依赖
- 根目录统一的启动、导出、打包脚本

## 当前视频

现在仓库里主要有两个视频：

- `uart`
- `can`

它们都注册在根目录的 [Root.tsx](\src\Root.tsx) 中。

## 命令速查

最常用的命令直接看这里：

```powershell
# 安装依赖
npm install

# 启动预览
.\dev.ps1

# 导出 UART，默认同时导出 4:3 和 16:9
.\export.ps1 -Composition uart

# 导出 CAN，默认同时导出 4:3 和 16:9
.\export.ps1 -Composition can

# 只导出 16:9
.\export.ps1 -Composition uart -Aspect 16x9

# 自定义导出参数
.\export.ps1 -Composition can -Output out\demo.mp4 -Codec h264 -Scale 0.5 -Frames 0-300 -Concurrency 4

# 打包 UART 给别人
.\package-project.ps1 -Target uart

# 打包 CAN 给别人
.\package-project.ps1 -Target can

# 打包整个统一工程
.\package-project.ps1 -Target all
```

## 项目结构

```text
FU_TEST/
  package.json
  package-lock.json
  node_modules/
  src/
    index.ts
    Root.tsx
    videos/
      uart/
      can/
  scripts/
    dev.mjs
    export.mjs
  out/
  dev.ps1
  export.ps1
  package-project.ps1
```

说明：

- `src/videos/uart`
  UART 视频源码
- `src/videos/can`
  CAN 视频源码
- `src/Root.tsx`
  统一注册所有 Composition
- `dev.ps1`
  根目录启动预览脚本
- `export.ps1`
  根目录导出脚本
- `package-project.ps1`
  根目录打包脚本

## 安装依赖

首次使用：

```powershell
npm install
```

## 启动预览

### 方式 1：直接用 npm

```powershell
npm run dev
```

### 方式 2：用根目录 PowerShell 脚本

```powershell
.\dev.ps1
```

指定端口：

```powershell
.\dev.ps1 -Port 4000
```

只打印命令不执行：

```powershell
.\dev.ps1 -DryRun
```

## 导出视频

### 方式 1：直接用 npm

导出默认 Composition：

```powershell
npm run export
```

默认会导出两个版本：

- `4:3`
- `16:9`

指定 Composition：

```powershell
npm run export -- --composition uart
npm run export -- --composition can
```

只导出指定比例：

```powershell
npm run export -- --composition uart --aspect 16x9
npm run export -- --composition can --aspect 4x3
```

一次指定多个比例：

```powershell
npm run export -- --composition uart --aspect 4x3,16x9
```

指定输出文件：

```powershell
npm run export -- --composition can --output out\my-can-video.mp4
```

不指定 `--output` 时，会统一使用：

```text
out/<composition>-video-<aspect>.mp4
```

例如：

- `uart` -> `out/uart-video-4x3.mp4`
- `uart` -> `out/uart-video-16x9.mp4`
- `can` -> `out/can-video-4x3.mp4`
- `can` -> `out/can-video-16x9.mp4`

如果后续新增 composition，只要 composition id 本身确定好，默认导出名会自动跟随，不需要再维护额外映射。

如果显式传了 `--output`：

- 只导出一个比例时，直接使用你给出的文件名
- 同时导出多个比例时，会自动在文件名后追加 `-4x3` / `-16x9`

### 方式 2：用根目录 PowerShell 脚本

导出 UART：

```powershell
.\export.ps1 -Composition uart
```

导出 CAN：

```powershell
.\export.ps1 -Composition can
```

只导出 16:9：

```powershell
.\export.ps1 -Composition can -Aspect 16x9
```

同时导出两个比例：

```powershell
.\export.ps1 -Composition can -Aspect 4x3,16x9
```

自定义导出参数：

```powershell
.\export.ps1 -Composition can -Output out\demo.mp4 -Codec h264 -Scale 0.5 -Frames 0-300 -Concurrency 4
```

只打印命令不执行：

```powershell
.\export.ps1 -Composition uart -DryRun
```

## 打包给别人

如果别人只想拿某一个视频项目的代码，不想拿整个仓库，可以使用根目录打包脚本：

[package-project.ps1](C:\Users\zuolan\Desktop\FU_TEST\package-project.ps1)

### 打包 UART

```powershell
.\package-project.ps1 -Target uart
```

### 打包 CAN

```powershell
.\package-project.ps1 -Target can
```

### 打包整个统一工程

```powershell
.\package-project.ps1 -Target all
```

### 只看打包计划，不执行

```powershell
.\package-project.ps1 -Target can -DryRun
```

### 指定输出目录

```powershell
.\package-project.ps1 -Target can -OutputDir .\release
```

### 连已导出视频一起打包

```powershell
.\package-project.ps1 -Target can -IncludeOutputs
```

## 打包产物在哪里

默认输出到：

```text
packages/
```

例如：

- [packages\can-video-package.zip](C:\Users\zuolan\Desktop\FU_TEST\packages\can-video-package.zip)
- [packages\fu-test-can-video](C:\Users\zuolan\Desktop\FU_TEST\packages\fu-test-can-video)

## 别人拿到单项目包后怎么用

如果你发给别人的是单独打包后的 zip，他们解压后进入目录执行：

```powershell
npm install
npm run dev
```

导出：

```powershell
npm run export
```

或者：

```powershell
npm run export -- --composition can
```

## 多 Composition 的核心入口

统一入口在：

[src\Root.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\Root.tsx)

这里负责注册所有视频 Composition。

当前注册了：

- `uart`
- `can`

以后如果新增一个视频，比如 `SPIIntro`，只需要：

1. 在 `src/videos/spi` 下创建源码
2. 在 `src/Root.tsx` 里新增一个 `Composition`

## UART 相关源码

主要在：

- [src\videos\uart\Uart.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\Uart.tsx)
- [src\videos\uart\metadata.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\metadata.ts)
- [src\videos\uart\styles.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\styles.ts)
- [src\videos\uart\scenes](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\scenes)

其中：

- `metadata.ts`
  负责 UART 视频总帧数计算
- `scenes/`
  负责 UART 的具体分镜

## CAN 相关源码

主要在：

- [src\videos\can\Can.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\Can.tsx)
- [src\videos\can\styles.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\styles.ts)
- [src\videos\can\can-guide\shared.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\can-guide\shared.tsx)
- [src\videos\can\can-guide\basics.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\can-guide\basics.tsx)
- [src\videos\can\can-guide\protocols.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\can-guide\protocols.tsx)
- [src\videos\can\can-guide\advanced.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\can-guide\advanced.tsx)

其中：

- `Can.tsx`
  负责场景串联和转场
- `shared.tsx`
  负责全局时长、通用组件、辅助函数
- `basics.tsx`
  负责 CAN 基础、仲裁、经典帧
- `protocols.tsx`
  负责 CANopen、CAN FD
- `advanced.tsx`
  负责 CANcat、应用、总结

## 修改时长

### UART

改：

[src\videos\uart\metadata.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\metadata.ts)

### CAN

改：

[src\videos\can\can-guide\shared.tsx](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\can-guide\shared.tsx)

重点参数：

```ts
export const SCENE_DURATIONS_SECONDS = [18, 32, 34, 34, 32, 36, 45, 28, 25, 28, 32, 24, 8];
```

## 修改分辨率和帧率

UART：

[src\videos\uart\styles.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\uart\styles.ts)

CAN：

[src\videos\can\styles.ts](C:\Users\zuolan\Desktop\FU_TEST\src\videos\can\styles.ts)

关键参数：

- `FPS`
- `WIDTH`
- `HEIGHT`

## 当前建议工作流

日常开发：

```powershell
.\dev.ps1
```

导出 `uart`：

```powershell
.\export.ps1 -Composition uart
```

导出 `can`：

```powershell
.\export.ps1 -Composition can
```

给别人发 CAN 单项目：

```powershell
.\package-project.ps1 -Target can
```
