# Changelog

## 0.2.5 (registry preparation)

- Upgrade bundled KaTeX to 0.19.1 and test-only markdown-it to 14.3.3 to address reported npm advisories.
- Include bundled dependency license and Joplin registry metadata.
- Add official npm package layout and SHA-256/source commit metadata.
- Desktop client regression verification pending.

## 0.2.4

- Add CodeMirror live preview for native `$...$` inline and standalone `$$...$$` display math, including multiline blocks.
- Preserve the existing bracket-math renderer and two-phase widget recovery.
- Add regression tests for mixed delimiters, escaped dollars, common price text, code and source ranges.
- Real Joplin client verification pending.

## 0.2.3

- Recover missing CodeMirror math widgets by removing and republishing decorations in separate animation frames.
- Give math decorations high precedence; expand provider and DOM diagnostics.
- User reported the fix working on Joplin 3.7.24 (macOS).

## 0.2.2

- Reconcile parser state, formula ranges and mounted widgets; add Tools > LaTeX: Refresh / Diagnose preview.

## 0.2.1

- Refresh live preview on editor visibility, focus and mount changes.

## 0.2.0

- Introduce CodeMirror 6 live preview with bundled KaTeX/MathML and click-to-edit behavior.

## 0.1.1

- Support single and double backslash bracket delimiters in native Markdown rendering.

## 0.1.0

- Initial Markdown viewer extension.
