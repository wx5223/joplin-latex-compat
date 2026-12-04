# Joplin LaTeX 括号公式兼容插件

[English](README.md) · [下载最新版](https://github.com/wx5223/joplin-latex-compat/releases/latest)

直接在 Joplin 中渲染 ChatGPT 等来源的 LaTeX 公式，无需手动把括号定界符替换成美元符号。

支持 Markdown 源码编辑区实时预览、阅读视图和富文本编辑器。v0.2.3 已由用户在 macOS Joplin 3.7.24 上确认生效，之前反馈的公式组件丢失问题也已恢复正常。v0.2.4 新增美元符号公式实时预览，真实客户端测试待确认。

## 效果示例

![Markdown 编辑区 LaTeX 源码与实时预览的交互示意](docs/images/live-preview.svg)

*示意图，并非真实客户端截图。点击公式恢复源码，光标离开公式后自动渲染。*

## 功能

| 语法 | 示例 | 支持 |
| --- | --- | --- |
| 行内公式 | `\(E=mc^2\)` | 支持 |
| 独立公式 | `\[x^2+y^2=z^2\]` | 支持 |
| 双反斜杠定界符 | `\\(x\\)` | 支持 |
| 原生美元符号公式 | `$...# Joplin LaTeX 括号公式兼容插件

[English](README.md) · [下载最新版](https://github.com/wx5223/joplin-latex-compat/releases/latest)

直接在 Joplin 中渲染 ChatGPT 等来源的 LaTeX 公式，无需手动把括号定界符替换成美元符号。

支持 Markdown 源码编辑区实时预览、阅读视图和富文本编辑器。v0.2.3 已由用户在 macOS Joplin 3.7.24 上确认生效，之前反馈的公式组件丢失问题也已恢复正常。

## 效果示例

![Markdown 编辑区 LaTeX 源码与实时预览的交互示意](docs/images/live-preview.svg)

*示意图，并非真实客户端截图。点击公式恢复源码，光标离开公式后自动渲染。*

## 功能

| 语法 | 示例 | 支持 |
| --- | --- | --- |
| 行内公式 | `\(E=mc^2\)` | 支持 |
| 独立公式 | `\[x^2+y^2=z^2\]` | 支持 |
| 双反斜杠定界符 | `\\(x\\)` | 支持 |
 / `$...$` | 阅读视图及实时预览（v0.2.4 起） |

- 单行及多行独立公式。
- Markdown 编辑器实时预览，点击公式即可编辑。
- 阅读视图复用 Joplin 内置 KaTeX，源码编辑区使用内置 KaTeX 与 MathML，离线运行。
- 避开代码块和行内代码，实时预览不会改写笔记原文。
- v0.2.3 增加两阶段装饰重建机制，修复公式组件丢失问题。
- 提供手动刷新和诊断菜单。

## 安装

1. 在 [GitHub Releases](https://github.com/wx5223/joplin-latex-compat/releases) 下载 `latex-bracket-compatibility.jpl`。
2. 打开 Joplin → 设置 → 插件 → 从文件安装。
3. 选择 JPL 文件，完全退出并重启 Joplin。
4. 在 Markdown 设置中启用数学表达式（KaTeX）。
5. 使用 CodeMirror 6 Markdown 编辑器体验实时预览。

插件清单要求 Joplin 3.1 及以上。已反馈正常的环境为 macOS Joplin 3.7.24；其他版本和平台尚未充分验证。

## 测试笔记

```markdown
原生行内公式：$E=mc^2$

行内公式：\(E=mc^2\)

$a^2+b^2=c^2$

\[
\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha
\]

勾股定理：

\[a^2+b^2=c^2\]
```

将光标移到公式以外的行即可查看预览。

## 故障排查

如果切换富文本/Markdown 或重启后公式未显示，请先通过 **工具 → LaTeX: Refresh / Diagnose preview** 执行刷新，并记录诊断结果。诊断包含公式识别数、装饰数、挂载组件数等，不输出笔记正文。

建议排查时临时禁用其他实时渲染插件。旧版 CodeMirror 5、移动端、列表或引用内嵌独立公式，以及所有富文本往返编辑情况尚未充分验证。美元符号公式采用保守的定界规则，独立公式需单独成块。

## 从源码构建

```bash
npm install --ignore-scripts
npm test
npm run build
```

生成文件为 `dist/latex-bracket-compatibility.jpl`。GitHub Actions 自动运行测试与构建。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md) 与 [Releases](https://github.com/wx5223/joplin-latex-compat/releases)。
