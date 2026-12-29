import type { CSSProperties } from 'react';
import type { MarkdownStyleInternal } from '../types/MarkdownStyleInternal.js';
import type { ASTNode } from './types.js';
export declare function canBePill(node: ASTNode): boolean;
/** The pill presentation for a link node, or undefined when it renders as an ordinary link. */
export declare function linkPillFor(style: MarkdownStyleInternal, node: ASTNode): Readonly<import("../types/MarkdownStyleInternal.js").LinkVariantEntryInternal> | undefined;
/**
 * The largest `pill.lineHeight` among the pills inside `node`, or 0. Like
 * native, a block that holds a pill gets lines at least this tall.
 */
export declare function pillLineHeightIn(style: MarkdownStyleInternal, node: ASTNode): number;
/** `blockStyle` with its line height raised to the block's pill line height. */
export declare function withPillLineHeight(blockStyle: CSSProperties | undefined, style: MarkdownStyleInternal, node: ASTNode, blockLineHeight: number): CSSProperties | undefined;
/**
 * Like native, a source that failed is not requested again for 30 seconds.
 * Returns the milliseconds left before it may be requested again, or 0.
 */
export declare function iconRetryDelay(iconUri: string): number;
export declare function markIconFailed(iconUri: string): void;
//# sourceMappingURL=linkPills.d.ts.map