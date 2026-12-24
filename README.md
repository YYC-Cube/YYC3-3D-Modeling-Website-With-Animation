# 3D 建模与动画工作站 — YYC3-3D-Modeling-Website-With-Animation

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-3D-Modeling-Website-With-Animation/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-3D-Modeling-Website-With-Animation/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.0.1-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-65%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

浏览器端 3D 建模与动画工作站：建模、雕刻、动画三种模式一体，内嵌 React Three Fiber 实时 3D 视口、骨骼绑定与关键帧时间轴。基于 React 18 + Vite 6 + Tailwind CSS 4 + three.js，纯本地运行。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **三模式一体**（`src/app/App.tsx`，444 行）：建模 / 雕刻 / 动画模式切换，共享模型列表与选中状态。
- **实时 3D 视口**：`Scene3DAdvanced` 基于 `@react-three/fiber` Canvas 与 `@react-three/drei` OrbitControls / GizmoHelper / GizmoViewport，支持球/立方体等几何体、材质颜色与背景图。
- **骨骼绑定**（`RiggingPanel`）：Bone 层级数据结构、选中与编辑。
- **关键帧时间轴**（`AnimationTimeline` / `AdvancedTimeline`）：帧播放（isPlaying / currentFrame / totalFrames / fps）、Keyframe 管理。
- **雕刻模式**（`SculptingMode` / `SculptingPanel`）：笔刷大小与强度调节。
- **属性面板**（`PropertiesPanel`）：模型位置/旋转/缩放/颜色编辑。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["src/app/App.tsx 模式状态机"]
    B --> C["ModelingMode → Scene3DAdvanced 3D 视口"]
    B --> D["SculptingMode / SculptingPanel 雕刻"]
    B --> E["AnimationMode → Timeline 关键帧"]
    B --> F["RiggingPanel 骨骼 · PropertiesPanel 属性"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/app/App.tsx` | 模式切换、模型/骨骼/关键帧状态机 |
| `src/app/components/Scene3DAdvanced.tsx` | three.js 实时视口（Canvas / OrbitControls / Gizmo） |
| `src/app/components/ModelingMode.tsx` 等 | 各模式 UI 面板（建模/雕刻/动画/绑定/属性/工具栏） |
| `src/styles/` | Tailwind CSS 4 样式 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器本地运行：无账号、无上传、无追踪与遥测，建模数据仅存于浏览器内存。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-3d-modeling-website-with-animation/README.md) · [架构说明](./docs/yyc3-3d-modeling-website-with-animation/yyc3-3d-modeling-website-with-animation-架构说明.md) · [快速开始与构建测试](./docs/yyc3-3d-modeling-website-with-animation/yyc3-3d-modeling-website-with-animation-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-3d-modeling-website-with-animation/yyc3-3d-modeling-website-with-animation-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A browser-based 3D modeling and animation workstation: modeling, sculpting and animation modes in one, with an embedded React Three Fiber real-time 3D viewport, rigging and keyframe timeline. Built with React 18, Vite 6, Tailwind CSS 4 and three.js, fully local. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Three modes in one** (`src/app/App.tsx`, 444 lines): modeling / sculpting / animation mode switching over a shared model list and selection state.
- **Real-time 3D viewport**: `Scene3DAdvanced` built on `@react-three/fiber` Canvas with `@react-three/drei` OrbitControls / GizmoHelper / GizmoViewport, supporting sphere/box geometries, material colors and background images.
- **Rigging** (`RiggingPanel`): hierarchical Bone data structures with selection and editing.
- **Keyframe timeline** (`AnimationTimeline` / `AdvancedTimeline`): frame playback (isPlaying / currentFrame / totalFrames / fps) and Keyframe management.
- **Sculpting mode** (`SculptingMode` / `SculptingPanel`): brush size and strength controls.
- **Properties panel** (`PropertiesPanel`): model position/rotation/scale/color editing.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["src/app/App.tsx mode state machine"]
    B --> C["ModelingMode → Scene3DAdvanced 3D viewport"]
    B --> D["SculptingMode / SculptingPanel sculpting"]
    B --> E["AnimationMode → Timeline keyframes"]
    B --> F["RiggingPanel bones · PropertiesPanel props"]
```

### Security / Privacy

- Fully local in the browser: no accounts, no uploads, no tracking or telemetry — all modeling state stays in browser memory.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
