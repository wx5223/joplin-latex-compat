# Joplin LaTeX 括号公式兼容插件

**直接粘贴数学笔记，边写边看公式，保留 Markdown 原文。**

[English](README.md) · [下载插件](https://github.com/wx5223/joplin-latex-compat/releases/latest) · [问题反馈](https://github.com/wx5223/joplin-latex-compat/issues)

让 Joplin 的 Markdown 编辑区也能直接显示数学公式。复制 ChatGPT、其他 AI 助手、教材或自己的 LaTeX 笔记，不必再手动替换公式定界符，也不必一直打开右侧预览窗口。

![点击公式编辑源码、移开光标后实时渲染的交互示意](https://raw.githubusercontent.com/wx5223/joplin-latex-compat/main/docs/images/live-preview.svg)

*交互效果示意图，并非真实客户端截图。*

## 为什么值得使用？

| 核心优势 | 实际体验 |
| --- | --- |
| **直接粘贴 AI 数学笔记** | 同时支持括号式与美元符号式公式，无需正则替换或格式转换。 |
| **Markdown 编辑区实时预览** | 在 CodeMirror 6 源码编辑区直接看公式，不必反复切换阅读视图。 |
| **点击即编辑** | 点击公式或将光标移入公式即可恢复源码，移开后再次渲染。 |
| **保留原始笔记** | 实时预览只改变显示，不自动修改 Markdown 原文。 |
| **离线与隐私** | 无需 API Key、不上传笔记、不依赖在线公式服务；编辑区内置 KaTeX 与 MathML。 |
| **自动恢复与诊断** | 两阶段组件重建可帮助恢复编辑器切换后丢失的公式，并提供手动刷新入口。 |

适合学生、教师、科研人员、工程师以及经常整理 AI 数学解题过程的用户。

## 支持的六种公式格式

| 类型 | Markdown 写法 | 编辑区实时预览 |
| --- | --- | --- |
| 原生行内公式 | `$E=mc^2$` | 支持 |
| 原生独立公式 | `$$x^2+y^2=z^2$$` | 支持 |
| 单反斜杠行内公式 | `\(E=mc^2\)` | 支持 |
| 单反斜杠独立公式 | `\[x^2+y^2=z^2\]` | 支持 |
| 双反斜杠行内公式 | `\\(E=mc^2\\)` | 支持 |
| 双反斜杠独立公式 | `\\[x^2+y^2=z^2\\]` | 支持 |

支持单行及多行独立公式，避开代码块和行内代码；美元符号采用保守的定界规则，尽量避免误识别常见金额文本。阅读视图中的原生美元公式继续由 Joplin 处理。

## 安装

插件被 [Joplin 官方插件库](https://joplinapp.org/plugins/) 收录后，可在设置 → 插件中搜索 **LaTeX Bracket Compatibility**。

目前也可以手动安装：

1. 前往 [GitHub Releases](https://github.com/wx5223/joplin-latex-compat/releases) 下载 `latex-bracket-compatibility.jpl`。
2. 打开 Joplin → 设置 → 插件 → 从文件安装。
3. 安装后完全退出并重启 Joplin。
4. 使用 CodeMirror 6 Markdown 编辑器；阅读视图和富文本编辑器需启用 Joplin 内置数学表达式（KaTeX）。

## 30 秒体验

复制以下 Markdown 到笔记，将光标移到公式之外。

```markdown
质能方程：$E=mc^2$

三角恒等式：\(\sin^2\theta+\cos^2\theta=1\)

$$
\frac{a}{b}+\frac{c}{d}
$$

\[
\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha
\]

\\(x^2\\)

\\[x^2+y^2=z^2\\]
```

## 兼容性与排查

- 面向桌面版 CodeMirror 6，插件清单最低版本为 Joplin 3.1。已收到 macOS Joplin 3.7.24 的正常使用反馈；其他平台、版本及 v0.2.5 更新后的 KaTeX 尚未充分实测。
- Markdown 实时预览不会改写源码；富文本往返编辑仍受 Joplin 自身转换机制影响。
- 移动端、旧版 CodeMirror 5、列表/引用内嵌独立公式尚未充分验证。
- 若重启或切换编辑器后公式丢失，使用工具 → **LaTeX: Refresh / Diagnose preview**。诊断不包含笔记正文。
- 若有其他实时渲染插件，可先禁用以排查冲突。

## 构建与发布

```bash
npm install --ignore-scripts
npm audit
npm test
npm run dist
```

安装包位于 `dist/latex-bracket-compatibility.jpl`，官方插件库所需的 JPL 与带 SHA-256 校验和源码提交信息的 JSON 位于 `publish/`。见 [发布指南](docs/PUBLISHING.md)。

GitHub Actions 自动执行测试和打包。v0.2.5 升级 KaTeX 和测试依赖 markdown-it，以修复先前报告的 npm 依赖漏洞。

[更新记录](CHANGELOG.md) · [源码仓库](https://github.com/wx5223/joplin-latex-compat) · [版本发布](https://github.com/wx5223/joplin-latex-compat/releases)
