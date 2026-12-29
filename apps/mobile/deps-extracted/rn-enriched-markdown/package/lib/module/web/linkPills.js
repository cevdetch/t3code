"use strict";

import { linkVariantForUrl } from "./styles.js";
import { extractNodeText } from "./utils.js";

// Same rule as native: links holding these stay ordinary links.
const NON_PILL_CONTENT = new Set(['Image', 'LatexMathInline', 'LineBreak', 'Spoiler']);
export function canBePill(node) {
  return (node.children ?? []).every(child => !NON_PILL_CONTENT.has(child.type) && canBePill(child));
}

/** The pill presentation for a link node, or undefined when it renders as an ordinary link. */
export function linkPillFor(style, node) {
  const url = node.attributes?.url;
  if (!url) return undefined;
  const variant = linkVariantForUrl(style, url);
  // Like iOS, an empty link (`[](cite:x)`) is not a pill.
  return variant?.pill.enabled && canBePill(node) && extractNodeText(node) !== '' ? variant : undefined;
}

/**
 * The largest `pill.lineHeight` among the pills inside `node`, or 0. Like
 * native, a block that holds a pill gets lines at least this tall.
 */
export function pillLineHeightIn(style, node) {
  if (style.linkVariants.length === 0) return 0;
  let max = 0;
  const visit = child => {
    if (child.type === 'Link') {
      max = Math.max(max, linkPillFor(style, child)?.pill.lineHeight ?? 0);
      return;
    }
    child.children?.forEach(visit);
  };
  node.children?.forEach(visit);
  return max;
}

/** `blockStyle` with its line height raised to the block's pill line height. */
export function withPillLineHeight(blockStyle, style, node, blockLineHeight) {
  const pillLineHeight = pillLineHeightIn(style, node);
  return pillLineHeight > blockLineHeight ? {
    ...blockStyle,
    lineHeight: `${pillLineHeight}px`
  } : blockStyle;
}
const ICON_RETRY_MS = 30_000;
const failedIcons = new Map();

/**
 * Like native, a source that failed is not requested again for 30 seconds.
 * Returns the milliseconds left before it may be requested again, or 0.
 */
export function iconRetryDelay(iconUri) {
  const failedAt = failedIcons.get(iconUri);
  if (failedAt === undefined) return 0;
  const remaining = failedAt + ICON_RETRY_MS - Date.now();
  if (remaining > 0) return remaining;
  failedIcons.delete(iconUri);
  return 0;
}
export function markIconFailed(iconUri) {
  failedIcons.set(iconUri, Date.now());
}
//# sourceMappingURL=linkPills.js.map