import { type BlockRange } from '../model/blocks.js';
import { type FormattingRange } from '../model/inlineStyles.js';
import type { ParseResult } from './InputParser.js';
export declare function isInputCoreLoaded(): boolean;
/** Markdown to plain text and ranges. Throws if the module is not loaded. */
export declare function parseWithCore(markdown: string): ParseResult;
/** Plain text and ranges to markdown. Throws if the module is not loaded. */
export declare function serializeWithCore(text: string, formattingRanges: readonly FormattingRange[], blockRanges: readonly BlockRange[]): string;
//# sourceMappingURL=inputCore.d.ts.map