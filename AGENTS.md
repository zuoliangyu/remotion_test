# AGENTS

本项目是统一的 Remotion root 项目。

## 导出命名约定

- 导出脚本位置：`scripts/export.mjs`
- 默认导出规则：未显式传 `--aspect` 时，默认同时导出 `4:3` 和 `16:9`
- 默认双比例输出命名：
  - `out/<composition>-video-4x3.mp4`
  - `out/<composition>-video-16x9.mp4`
- 显式只导出单个比例时，默认输出到：`out/<composition>-video.mp4`
- 当前示例：
  - `uart -> out/uart-video-4x3.mp4`
  - `uart -> out/uart-video-16x9.mp4`
  - `can -> out/can-video-4x3.mp4`
  - `can -> out/can-video-16x9.mp4`
  - `adc-dac -> out/adc-dac-video-4x3.mp4`
  - `adc-dac -> out/adc-dac-video-16x9.mp4`

## 视频目录规范

- 所有视频统一放在：`src/videos/<id>/`
- 每个视频目录必须提供自己的 `Root.tsx`
- 如需沿用默认导出、打包、注册规则，目录名、composition id、导出目标名应保持一致
- 推荐约定：
  - 目录：`src/videos/adc-dac/`
  - composition id：`adc-dac`
  - 默认输出：`out/adc-dac-video-4x3.mp4` 和 `out/adc-dac-video-16x9.mp4`

## 自动注册规则

- 全局入口 `src/Root.tsx` 不再手工维护 composition 列表
- 自动注册文件为：`src/generated/video-roots.tsx`
- 生成脚本为：`scripts/sync-video-registry.mjs`
- 执行 `.\dev.ps1`、`npm run dev`、`.\export.ps1`、`npm run export` 前，会自动刷新注册表
- 新增视频时，只要 `src/videos/<id>/Root.tsx` 存在，就不需要再手工修改全局 `src/Root.tsx`

## 打包规则

- 打包脚本位置：`package-project.ps1`
- 单项目打包目标不再手工维护白名单
- 脚本会自动识别所有包含 `src/videos/<id>/Root.tsx` 的视频目录
- 以后新增视频时，只要目录结构符合规范，就可以直接执行：
  - `.\package-project.ps1 -Target <id>`
- `all` 目标会自动收集当前所有可识别视频目录

## 维护规则

- 新增 composition 后，如需沿用默认命名，无需维护额外映射
- 只要 composition id 确认无误，默认双比例输出就会自动落到：
  - `out/<composition>-video-4x3.mp4`
  - `out/<composition>-video-16x9.mp4`
- 新增视频后，默认不需要手工修改导出脚本、打包脚本、全局 Root 注册表
