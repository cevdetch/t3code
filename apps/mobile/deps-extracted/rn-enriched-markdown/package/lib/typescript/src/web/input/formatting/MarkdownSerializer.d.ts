import type { BlockRange } from '../model/blocks.js';
import type { FormattingRange } from '../model/inlineStyles.js';
/**
 * Plain text and ranges to markdown. Blocks come one per line. Throws until
 * the WASM module has loaded: callers that cannot wait use
 * {@link serializeOrPlainText}.
 */
export declare function serialize(text: string, ranges: readonly FormattingRange[], blockRanges: readonly BlockRange[]): string;
/** {@link serialize} for text with styles and no blocks. */
export declare function serializeInline(text: string, ranges: readonly FormattingRange[]): string;
/**
 * For callers that cannot wait for the module (`getMarkdown`, the copy
 * handler): the markdown once it has loaded, otherwise - still loading, or the
 * load failed - the plain text without markers, with one warning.
 */
export declare function serializeOrPlainText(text: string, ranges: readonly FormattingRange[], blockRanges: readonly BlockRange[]): string;
//# sourceMappingURL=MarkdownSerializer.d.ts.map