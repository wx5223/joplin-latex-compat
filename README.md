# Joplin LaTeX Bracket Compatibility

[简体中文](README.zh-CN.md) · [Download latest release](https://github.com/wx5223/joplin-latex-compat/releases/latest)

Render LaTeX math copied from ChatGPT and other sources directly in Joplin, without converting bracket delimiters to dollar signs.

**Supports Markdown live preview, the Markdown viewer, and the rich-text editor.** Version 0.2.3 has been confirmed working by the maintainer/user on Joplin 3.7.24 for macOS, including the previously reported missing-widget issue. v0.2.4 adds dollar-delimited live preview; real-client verification is pending.

## Preview

![Illustration of editing LaTeX source and live math preview in Joplin](docs/images/live-preview.svg)

*Behavior illustration, not a screenshot from the Joplin application. Move the cursor outside a formula to preview it; click the rendered formula to edit its LaTeX.*

## Features

| Syntax | Example | Support |
| --- | --- | --- |
| Inline LaTeX | `\(E=mc^2\)` | Viewer and live preview |
| Display LaTeX | `\[x^2+y^2=z^2\]` | Viewer and live preview |
| Double-backslash delimiters | `\\(x\\)` | Supported |
| Dollar-delimited math | `$...# Joplin LaTeX Bracket Compatibility

[简体中文](README.zh-CN.md) · [Download latest release](https://github.com/wx5223/joplin-latex-compat/releases/latest)

Render LaTeX math copied from ChatGPT and other sources directly in Joplin, without converting bracket delimiters to dollar signs.

**Supports Markdown live preview, the Markdown viewer, and the rich-text editor.** Version 0.2.3 has been confirmed working by the maintainer/user on Joplin 3.7.24 for macOS, including the previously reported missing-widget issue.

## Preview

![Illustration of editing LaTeX source and live math preview in Joplin](docs/images/live-preview.svg)

*Behavior illustration, not a screenshot from the Joplin application. Move the cursor outside a formula to preview it; click the rendered formula to edit its LaTeX.*

## Features

| Syntax | Example | Support |
| --- | --- | --- |
| Inline LaTeX | `\(E=mc^2\)` | Viewer and live preview |
| Display LaTeX | `\[x^2+y^2=z^2\]` | Viewer and live preview |
| Double-backslash delimiters | `\\(x\\)` | Supported |
 / `$...$` | Viewer and live preview (v0.2.4+) |

- Supports single-line and multiline standalone display formulas.
- Click a formula or move the cursor into it to edit the source; move away to render it again.
- Works offline: the viewer reuses Joplin's native KaTeX, while the CodeMirror 6 editor uses bundled KaTeX and MathML.
- Skips fenced and inline code; the live-preview extension does not rewrite note content.
- Recovers missing editor widgets using a two-stage decoration reset in v0.2.3.
- Includes a manual refresh and diagnostic command.

## Installation

1. Download `latex-bracket-compatibility.jpl` from [GitHub Releases](https://github.com/wx5223/joplin-latex-compat/releases).
2. In Joplin, open **Settings → Plugins → Install from file** and select the JPL.
3. Fully quit and restart Joplin.
4. Enable the native math expression (KaTeX) option in Markdown settings for the viewer and rich-text rendering.
5. Use the CodeMirror 6 Markdown editor for live preview.

The plugin manifest requires Joplin 3.1 or newer. Desktop macOS Joplin 3.7.24 is the reported working environment; other versions and platforms are not fully verified.

## Try it

```markdown
Native inline: $E=mc^2$

Inline: \(E=mc^2\)

$a^2+b^2=c^2$

\[
\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha
\]

The Pythagorean theorem:

\[a^2+b^2=c^2\]
```

Move the cursor to an unrelated line to preview both inline and display math.

## Troubleshooting

If the Markdown editor loses formula previews after switching from rich text or restarting Joplin, use **Tools → LaTeX: Refresh / Diagnose preview** before switching notes. This command reports recognized formulas, generated decorations, mounted widgets, provider membership and widget creation counts, and attempts recovery. It does not report note text.

Disable overlapping live-preview plugins temporarily if needed. Legacy CodeMirror 5, mobile, nested display formulas in lists or quotes, and every rich-text round-trip case are not fully tested. From v0.2.4, native dollar math is also previewed by this plugin. Standalone display blocks are supported; ambiguous dollar-sign text follows conservative delimiter rules.

## Build from source

```bash
npm install --ignore-scripts
npm test
npm run build
```

The installation package is `dist/latex-bracket-compatibility.jpl`. GitHub Actions runs tests and builds the package.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) and [Releases](https://github.com/wx5223/joplin-latex-compat/releases).
