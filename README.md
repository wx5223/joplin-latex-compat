# Joplin LaTeX Bracket Compatibility

Render LaTeX delimiters in Joplin without rewriting note Markdown.

## v0.2.0 — experimental CodeMirror 6 live preview

- Viewer and rich-text editor: native Joplin KaTeX renderer (enable Markdown math).
- Markdown source editor: inline \(\) and standalone display \[\] formulas are rendered with bundled KaTeX using Chromium's native MathML. One or two delimiter backslashes are recognized. Cursor/selection inside a formula shows the original source; click the preview to edit.
- Existing dollar-delimited formulas are untouched by this extension. Disable other overlapping live-preview extensions while testing.
- Fenced code, indented code and inline code are excluded. Nested display formulas in lists/quotes, mobile, legacy CodeMirror 5 and full client integration are not yet verified.

## Install
Download the JPL from a successful [Actions build](https://github.com/wx5223/joplin-latex-compat/actions). In Joplin Settings > Plugins, install from file, then fully quit and restart. Requires Joplin 3.1+; target desktop 3.7.24.

## Build and test
Run npm install --ignore-scripts (esbuild uses its optional platform binary), npm test, npm run build. The JPL is dist/latex-bracket-compatibility.jpl.

## Test note

```markdown
行内：\(E=mc^2\)

\[
\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha
\]
```

Move the cursor to an unrelated line to see both previews.

## v0.2.1 — lifecycle refresh fix

Rebuild math decorations when the editor mounts or becomes visible after switching from rich text, with short bounded retries while Joplin restores layout. On blur, all valid bracket formulas preview; when focused, only selected formulas show their source. Added state-level regression tests. Real Joplin mode switching still requires manual verification.

## v0.2.2 — preview reconciliation

Explicit refresh rescans the current document. Syntax-tree updates are compared with the last rendered tree, and code exclusion requires the entire formula to be contained in the relevant node. The view checks expected mounted widgets in the viewport, requests layout measurement, and performs bounded recovery. Tools > LaTeX: Refresh / Diagnose preview displays recognized formulas, decorations, expected visible widgets and mounted widgets before refresh, without exposing note text. Real macOS Joplin startup and mode-switch regression remains to be verified.

## v0.2.3 — missing widget recovery

When formulas and decorations exist but DOM widgets are absent, temporarily remove the replacements and restore them on a separate animation frame. Publish math decorations at high precedence. Diagnostics now include provider membership, widget creation count, visible range count, and suspension state. This is an experimental fix for macOS startup and editor mode switching; actual Joplin verification is still required.
