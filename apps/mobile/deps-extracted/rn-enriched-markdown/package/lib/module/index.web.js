"use strict";

export { EnrichedMarkdownText, default } from "./web/EnrichedMarkdownText.js";
export { EnrichedMarkdownTextInput } from "./EnrichedMarkdownTextInput.web.js";
export { createMarkdownStream } from "./markdownStream.js";
export { registerKaTeX } from "./web/katex.js";
export { DEFAULT_ADMONITION_TITLES } from "./admonitionDefaults.js";
export { DEFAULT_ACCESSIBILITY_LABELS, resolveAccessibilityLabels } from "./accessibilityLabelDefaults.js";

// Every name the native entry exports, so imports in code shared across
// platforms (and in React Native projects whose TypeScript resolves this entry)
// resolve against either; `__tests__/shared-public-types.test.ts` enforces it.
// All of these are free of `react-native`. The component prop types still
// differ: the web ones leave out native-only props.
//# sourceMappingURL=index.web.js.map