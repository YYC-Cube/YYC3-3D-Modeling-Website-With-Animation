---
file: README.md
title: YYC³ 项目基线模板包 — 批量推广指南
description: 43 个存量项目批量补齐双语 README、社区文件、CI、覆盖率门禁的模板与教训清单
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [template, baseline, ci]
category: guide
language: zh-CN
audience: developers
complexity: basic
---

# YYC³ 项目基线模板包 — 批量推广指南

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

标杆项目：[YYC3-Music-Player-APP](https://github.com/YYC-Cube/YYC3-Music-Player-APP)（首个全绿项目，社区文件直接复制其 `CODE_OF_CONDUCT.md` / `CONTRIBUTING.md` / `SECURITY.md` 即可）。

## 一、每项目标准步骤（10 步，约 30-60 分钟/项目）

1. `package.json`：`name` 改为项目小写缩写；加 `"packageManager": "pnpm@10.27.0"`；无测试的项目加 `"test": "vitest run"` 与最小 devDependencies。
2. 复制 `public/yyc3-family.png`（顶图，原尺寸）；音乐项目另复制 `yyc3-music-logo/` 全链路与 `public/yyc3-dong-music.png`（中图）；五色 logo（blue/cyan/white/gold/purple）按项目色调择一复制。
3. 套用 `template-README.md` 生成双语 README（原语言/中文），徽章按 `template-README.md` 内清单取用。
4. 复制 MIT LICENSE（版权行改为对应作者/年份）。
5. 从标杆项目复制 `CODE_OF_CONDUCT.md`、`SECURITY.md`；`CONTRIBUTING.md` 改仓库地址与验证命令。
6. 套用 `template-ci.yml` 创建 `.github/workflows/ci.yml`。
7. `.gitignore` 校对：`.DS_Store` 必须在列；`logs/` 必须写成 `/logs/`（避免误伤 `docs/logs/`）。
8. 创建 `docs/logs/`（会话日志）与 `docs/reports/`（报告）。
9. 本地验证全套命令 → `pnpm audit`（vite-plugin-pwa 链漏洞用下方 overrides）→ 提交推送 main。
10. GitHub Topics 按《YYC3-仓库标签-关键词索引.md》核对（已批量应用过，新仓库需补）。

## 二、CI 关键教训（必须遵守）

| # | 教训 | 规则 |
| --- | --- | --- |
| 1 | `pnpm/action-setup@v4` 要求版本声明 | `package.json` 必须有 `packageManager` 字段 |
| 2 | `pnpm run x -- args` 的 `--` 会吞参数 | 一律用环境变量（如 `PORT: "3000"`） |
| 3 | vite.config 读 `process.env.PORT`（默认 8443） | CI/脚本指定端口用 `PORT` 环境变量，不用 CLI flag |
| 4 | 测试直接 `import("/src/*.ts")` 源码模块 | 只能对 **dev server**（`pnpm exec vite`）跑，不能用 preview（生产构建无 `/src`） |
| 5 | `build:lib` 会覆盖 `dist` | verify 与 browser-test 分 job；本地最后跑 build:lib |
| 6 | 就绪探针 | dev server 探测一个真实源码路径（如 `/src/xxx.ts`），preview 探测 `/` |
| 7 | Playwright 配置无 webServer | 用 `AURA_TEST_URL`/`baseURL` 指向受监督服务器；CI 中 curl 轮询就绪后再跑 |

## 三、pnpm audit overrides（vite-plugin-pwa 传递依赖链，实测 15→0）

```json
"pnpm": {
  "overrides": {
    "cross-spawn@>=7.0.0 <7.1.1": ">=7.1.1",
    "semver@>=6.0.0 <6.3.2": ">=6.3.2",
    "fast-uri@>=3.0.0 <3.1.9": ">=3.1.9",
    "fast-uri@>=3.1.3 <3.1.9": ">=3.1.9",
    "minimatch@>=7.0.0 <11.0.1": ">=11.0.1",
    "minimatch@>=7.4.0 <=11.0.7": ">=11.0.8",
    "glob@>=9.0.0 <13.0.7": ">=13.0.7",
    "glob@<=14.0.5": ">=14.0.6",
    "terser@>=5.0.0 <5.51.3": ">=5.51.3",
    "serialize-javascript@<7.1.3": ">=7.1.3",
    "source-map-js@>=1.0.0 <1.2.2": ">=1.2.2"
  }
}
```

覆盖度注意：`glob`/`minimatch` 大版本跳升可能破坏 CJS 构建链；若 build 失败先回退这两条再按 audit 输出调最小可用版本。覆盖率门禁设**实测基线**（round down），随测试增加逐步上调（棘轮式）。

## 四、覆盖率门禁（批次 0 实测范式）

```ts
// vitest.config.ts —— thresholds 取实测值 round down，棘轮上调
coverage: {
  provider: "v8",
  reporter: ["text", "html"],
  include: ["src/<被测模块>.ts", "..."],
  thresholds: { statements: 63, branches: 52, functions: 56, lines: 65 },
}
```

`package.json` 加 `"test:coverage": "vitest run --coverage"`；CI verify job 用 `test:coverage` 替代 `test`；`.gitignore` 加 `coverage/`；README 加静态覆盖率徽章（每次提升手动更新）。

## 五、批量操作备忘

- GitHub Topics 批量：`gh repo edit YYC-Cube/<repo> $(数组展开)`；**zsh 不做词分割，必须用数组传参**（`args+=(--add-topic "$t")`）。
- `.DS_Store` 清理：`find <工作区> -maxdepth 2 -name .DS_Store -delete`。
- 每项目完成后：漏洞扫描 → 提交 → 推送 main（本提示词固定流程）。

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-12-18 | 依据 YYC3-Music-Player-APP 试点沉淀：10 步流程、CI 教训 7 条、audit overrides、覆盖率范式 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
