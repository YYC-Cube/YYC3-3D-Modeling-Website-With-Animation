# YYC³ 项目双语 README 骨架（替换 <> 占位符后使用）

> 使用规则：顶图 `public/yyc3-family.png` 原尺寸（不缩放）；音乐项目在顶图下追加中图 `public/yyc3-dong-music.png`；H1 后必须为团队标语五条；徽章按清单取用；`原语言/中文` 双语；文末五条标语页脚。

```markdown
# <项目名> — YYC3-<Repo-Name>

![YYC³ Family Banner](public/yyc3-family.png)

<!-- 音乐项目：![Music Banner](public/yyc3-dong-music.png) -->

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**English** | [中文](#中文)

[![CI](https://github.com/YYC-Cube/<Repo-Name>/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/<Repo-Name>/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-<x.y.z>-green.svg)](package.json)
[![Coverage](https://img.shields.io/badge/coverage-<nn>%25_lines-yellowgreen)](vitest.config.ts)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)

<项目一句话简介（原语言）>。Developed by **<作者>** · YYC³ (YanYuCloudCube™).

## Features

- <要点 3-8 条，忠实于实现，不虚构>

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["入口"] --> B["状态/数据"]
    B --> C["核心模块"]
    C --> D["页面/组件"]
```

<架构要点表或列表：模块 → 职责>

## Security / Privacy

- <项目实际安全设计与边界，如实描述>

## Documentation

| Document | Description |
| --- | --- |
| [中文说明](#中文) | Chinese README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

## 中文

<与英文各节对应的全量中文版：简介/特性/快速开始/架构/安全/许可证>

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
```

**徽章取用规则**：CI 徽章必须用真实 workflow 徽章（不用静态 "passing"）；覆盖率徽章数字必须等于实测值并在提升时更新；无测试体系的项目不放假徽章。
