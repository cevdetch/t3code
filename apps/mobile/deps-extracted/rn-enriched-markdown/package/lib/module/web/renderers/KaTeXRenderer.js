"use strict";

import { useEffect, useMemo } from 'react';
import { isDev } from "../../utils/isDev.js";
import { jsx as _jsx } from "react/jsx-runtime";
let warnedMissingKaTeX = false;
export function KaTeXRenderer({
  content,
  katex,
  displayMode,
  style
}) {
  const delimiter = displayMode ? '$$' : '$';
  const html = useMemo(() => {
    if (!katex) return null;
    return katex.renderToString(content, {
      output: 'mathml',
      displayMode,
      throwOnError: false,
      trust: false
    });
  }, [katex, content, displayMode]);
  useEffect(() => {
    if (katex || !isDev || warnedMissingKaTeX) return;
    warnedMissingKaTeX = true;
    console.warn('[EnrichedMarkdownText] LaTeX math is shown as source because KaTeX is not available. ' + "Install `katex` and call `registerKaTeX(katex)` from 'react-native-enriched-markdown' once at startup, " + 'or set `md4cFlags={{ latexMath: false }}` to treat dollar signs as text.');
  }, [katex]);
  const displayStyle = displayMode ? {
    ...style,
    display: 'block',
    whiteSpace: 'pre-wrap'
  } : style;
  if (!html) {
    return /*#__PURE__*/_jsx("span", {
      role: "math",
      "aria-label": content,
      style: displayStyle,
      children: `${delimiter}${content}${delimiter}`
    });
  }
  return /*#__PURE__*/_jsx("span", {
    role: "math",
    "aria-label": content,
    style: displayStyle,
    dangerouslySetInnerHTML: {
      __html: html
    }
  });
}
//# sourceMappingURL=KaTeXRenderer.js.map