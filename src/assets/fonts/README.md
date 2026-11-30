# 字体来源

`inter/` 与 `jetbrains-mono/` 下是自托管的 woff2，只有 latin 子集，覆盖 400 / 500 / 600 三档与各自的斜体。中文不使用这两款字体，由系统字体回退。

- Inter：<https://rsms.me/inter/>，SIL Open Font License 1.1。
- JetBrains Mono：<https://www.jetbrains.com/lp/mono/>，SIL Open Font License 1.1。

授权原文在同目录的 `OFL.txt`，随字体一起保留，不要删。两者都可以再分发与商用，不需要额外的 Webfont 授权。

替换字体时：把新 woff2 放进对应目录并保持文件名，或同步修改 `src/assets/styles/fonts.scss` 的 `@font-face`；字族顺序在 `src/assets/styles/tokens.scss` 的 `--font-sans`、`--font-mono` 里。`src/composables/useAppSeo.ts` 会预加载 400 常规字重给首屏，换字体时那一条路径也要跟着改。
