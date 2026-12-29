import type { BlockRange } from '../model/blocks.js';
import type { FormattingRange } from '../model/inlineStyles.js';
export interface ParseResult {
    plainText: string;
    formattingRanges: FormattingRange[];
    blockRanges: BlockRange[];
}
export declare function parseToPlainTextAndRanges(markdown: string): Promise<ParseResult>;
//# sourceMappingURL=InputParser.d.ts.map