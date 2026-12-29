import type { CSSProperties } from 'react';
import type { LinkPillInternal, MarkdownStyleInternal } from '../types/MarkdownStyleInternal.js';
export declare function zeroTrailingMargins(style: MarkdownStyleInternal): MarkdownStyleInternal;
type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export declare function toHeadingLevel(level: string): HeadingLevel;
/** The first (longest) `linkVariants` entry whose pattern matches `url`. */
export declare function linkVariantForUrl(style: MarkdownStyleInternal, url: string): MarkdownStyleInternal['linkVariants'][number] | undefined;
export declare function linkStyleForUrl(style: MarkdownStyleInternal, url: string): CSSProperties;
/** The link style of a resolved variant, or of `style.link`. */
export declare function linkStyleForVariant(resolved: MarkdownStyleInternal['link']): CSSProperties;
/**
 * A pill is one inline box that never breaks across lines, like native. The
 * label truncates at the tail when `maxWidth` (or the line) is too narrow.
 *
 * Like native, the label sits on the text baseline and the box is the font's
 * height plus padding and border, whatever the paragraph's `lineHeight`. Only
 * the label takes part in baseline alignment (the icon is centered), so the
 * flex container's baseline is the label's.
 */
export declare function linkPillStyle(pill: LinkPillInternal): CSSProperties;
export declare const linkPillLabelStyle: CSSProperties;
/**
 * Icons are drawn at the label's font size. A tint keeps the image's alpha by
 * painting the color through the image as a mask, so it works for any source.
 */
export declare function linkPillIconStyle(iconUri: string, tintColor: string | undefined): CSSProperties;
export declare function listGap(style: MarkdownStyleInternal): number;
export declare function listItemStyle(style: MarkdownStyleInternal, isTask: boolean, isFirstChild: boolean, column: number): CSSProperties;
export declare function listMarkerStyle(style: MarkdownStyleInternal, column: number, top?: number): CSSProperties;
export declare function leadingCodeBlockMarkerTop(style: MarkdownStyleInternal): number;
export declare function leadingHeadingMarkerTop(style: MarkdownStyleInternal, level: string): number;
export declare const ORDERED_MARKER_NUMBER_STYLE: CSSProperties;
export declare const ORDERED_MARKER_SIZER_STYLE: CSSProperties;
export declare function bulletStyle(style: MarkdownStyleInternal, depth: number): CSSProperties;
export declare function orderedMarkerStyle(style: MarkdownStyleInternal): CSSProperties;
export declare function checkedTaskTextStyle(style: MarkdownStyleInternal): CSSProperties;
export declare const TASK_CHECKBOX_INERT_STYLE: CSSProperties;
export declare function tableBodyRowStyle(style: MarkdownStyleInternal, rowIndex: number): CSSProperties;
export declare const parseErrorFallbackStyle: CSSProperties;
export interface Styles {
    paragraph: CSSProperties;
    paragraphInBlockquote: CSSProperties;
    h1: CSSProperties;
    h2: CSSProperties;
    h3: CSSProperties;
    h4: CSSProperties;
    h5: CSSProperties;
    h6: CSSProperties;
    blockquote: CSSProperties;
    list: CSSProperties;
    listNested: CSSProperties;
    codeBlock: CSSProperties;
    codeBlockFont: CSSProperties;
    thematicBreak: CSSProperties;
    image: CSSProperties;
    inlineImage: CSSProperties;
    strong: CSSProperties;
    emphasis: CSSProperties;
    code: CSSProperties;
    link: CSSProperties;
    strikethrough: CSSProperties;
    underline: CSSProperties;
    superscript: CSSProperties;
    subscript: CSSProperties;
    highlight: CSSProperties;
    spoiler: CSSProperties;
    spoilerRevealed: CSSProperties;
    mathInline: CSSProperties;
    mathDisplay: CSSProperties;
    table: CSSProperties;
    tableWrapper: CSSProperties;
    tableFrame: CSSProperties;
    tableHeaderCell: Record<ColumnAlign, CSSProperties>;
    tableCell: Record<ColumnAlign, CSSProperties>;
    taskCheckbox: CSSProperties;
    taskCheckboxChecked: CSSProperties;
    video: CSSProperties;
}
type ColumnAlign = 'left' | 'center' | 'right' | 'default';
export declare function buildStyles(style: MarkdownStyleInternal): Styles;
export {};
//# sourceMappingURL=styles.d.ts.map