import type { ASTNode } from './types.js';
/**
 * Whether `text` has a letter to resolve `dir="auto"` from. Chromium resolves
 * an element with none (digits, punctuation, empty) to LTR instead of
 * inheriting, so such elements must not get `dir="auto"`.
 */
export declare function hasStrongChar(text: string): boolean;
/**
 * `hasStrongChar` over the text a parent's `dir="auto"` reads: code blocks
 * carry their own `dir="ltr"` and an image's alt text is not content.
 */
export declare function hasStrongText(node: ASTNode): boolean;
/** Recursively collects plain text content from an AST node's subtree. */
export declare function extractNodeText(node: ASTNode): string;
/** Extracts the filename from a URL path, without extension. */
export declare function filenameFromUrl(url: string): string;
/**
 * Stamps each task ListItem with a sequential `taskIndex` matching the order
 * native C++ assigns — so onTaskListItemPress.index is correct on web too.
 * Mutates the AST in-place (safe: called once on the freshly-parsed result).
 */
export declare function indexTaskItems(node: ASTNode, counter?: {
    value: number;
}): void;
/** Whether a node holds anything besides images, at any depth (even a space). */
export declare function hasNonImageContent(node: ASTNode): boolean;
/**
 * Stamps Image nodes with `isInline` when their paragraph, heading or table
 * cell holds anything besides images, at any depth - so an image inside a
 * link, emphasis or spoiler next to text is inline too. An image alone in its
 * block (or only wrapped in a link) stays block-level, as on native.
 * Mutates the AST in-place (safe: called once on the freshly-parsed result).
 */
export declare function markInlineImages(node: ASTNode): void;
//# sourceMappingURL=utils.d.ts.map