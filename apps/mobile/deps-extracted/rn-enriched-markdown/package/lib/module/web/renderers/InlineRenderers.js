"use strict";

import { useCallback, useContext, useEffect, useState } from 'react';
import { extractNodeText, hasNonImageContent } from "../utils.js";
import { KaTeXRenderer } from "./KaTeXRenderer.js";
import { ConcealedSpoilerContext, ImageOnlySpoilerContext, InsideLinkContext } from "./ConcealedSpoilerContext.js";
import { linkPillIconStyle, linkPillLabelStyle, linkPillStyle, linkStyleForUrl, linkStyleForVariant } from "../styles.js";
import { iconRetryDelay, linkPillFor, markIconFailed } from "../linkPills.js";
import { ENRM_SPOILER_CLASS, ENRM_SPOILER_CONTENT_CLASS } from "../globalStyles.js";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function TextRenderer({
  node
}) {
  return /*#__PURE__*/_jsx(_Fragment, {
    children: node.content ?? ''
  });
}
function LineBreakRenderer(_props) {
  return /*#__PURE__*/_jsx("br", {});
}
function SoftBreakRenderer(_props) {
  return /*#__PURE__*/_jsx(_Fragment, {
    children: " "
  });
}
function StrongRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("strong", {
    style: styles.strong,
    children: renderChildren(node)
  });
}
function EmphasisRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("em", {
    style: styles.emphasis,
    children: renderChildren(node)
  });
}
function StrikethroughRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("s", {
    style: styles.strikethrough,
    children: renderChildren(node)
  });
}
function UnderlineRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("u", {
    style: styles.underline,
    children: renderChildren(node)
  });
}
function SuperscriptRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("sup", {
    style: styles.superscript,
    children: renderChildren(node)
  });
}
function SubscriptRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("sub", {
    style: styles.subscript,
    children: renderChildren(node)
  });
}
function HighlightRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("mark", {
    style: styles.highlight,
    children: renderChildren(node)
  });
}
const CONCEALED_CONTENT_STYLE = {
  opacity: 0
};
function SpoilerRenderer({
  node,
  styles,
  renderChildren
}) {
  const isAncestorConcealed = useContext(ConcealedSpoilerContext);
  const text = extractNodeText(node);
  const [isRevealed, setIsRevealed] = useState(false);
  const [seenText, setSeenText] = useState(text);
  if (seenText !== text) {
    setSeenText(text);
    setIsRevealed(false);
  }
  const handleClick = event => {
    event.preventDefault();
    event.stopPropagation();
    if (window.getSelection()?.isCollapsed === false) return;
    setIsRevealed(true);
  };
  const handleKeyDown = event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.stopPropagation();
    setIsRevealed(true);
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.closest('a')?.focus();
    }
  };
  const handleContextMenu = event => {
    event.stopPropagation();
  };
  const isActive = !isRevealed && !isAncestorConcealed;
  const isImageOnly = !hasNonImageContent(node);
  const coverStyle = isRevealed ? styles.spoilerRevealed : isImageOnly ? {
    ...styles.spoilerRevealed,
    cursor: 'pointer'
  } : styles.spoiler;
  return /*#__PURE__*/_jsx("span", {
    className: ENRM_SPOILER_CLASS,
    style: coverStyle,
    "data-revealed": isRevealed ? '' : undefined,
    role: isActive ? 'button' : undefined,
    tabIndex: isActive ? 0 : isRevealed ? -1 : undefined,
    onClick: isActive ? handleClick : undefined,
    onKeyDown: isActive ? handleKeyDown : undefined,
    onContextMenu: isActive ? handleContextMenu : undefined,
    children: /*#__PURE__*/_jsx("span", {
      className: ENRM_SPOILER_CONTENT_CLASS,
      style: isRevealed || isImageOnly ? undefined : CONCEALED_CONTENT_STYLE,
      children: /*#__PURE__*/_jsx(ConcealedSpoilerContext.Provider, {
        value: isAncestorConcealed || !isRevealed,
        children: /*#__PURE__*/_jsx(ImageOnlySpoilerContext.Provider, {
          value: isImageOnly,
          children: renderChildren(node)
        })
      })
    })
  });
}
function CodeRenderer({
  node,
  styles,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("code", {
    style: styles.code,
    children: node.content ?? renderChildren(node)
  });
}

/**
 * Like native, the icon keeps its slot while it loads and gives it up if the
 * source fails, and a source that failed is skipped for 30 seconds. A tint is a
 * CSS mask, which cannot report failure, so the source is probed with an Image.
 * The mask is fetched in CORS mode, so the probe is too: a source the mask
 * cannot load gives up its slot. Keyed by `iconUri`, so a new source starts over.
 */
function LinkPillIcon({
  iconUri,
  tintColor
}) {
  const [failed, setFailed] = useState(() => iconRetryDelay(iconUri) > 0);
  const fail = useCallback(() => {
    markIconFailed(iconUri);
    setFailed(true);
  }, [iconUri]);

  // Like native, a failed source is asked for again after 30 seconds, also
  // while this pill stays mounted.
  useEffect(() => {
    if (!failed) return undefined;
    const timer = setTimeout(() => setFailed(false), iconRetryDelay(iconUri));
    return () => clearTimeout(timer);
  }, [iconUri, failed]);
  useEffect(() => {
    if (!tintColor || failed) return undefined;
    let active = true;
    const probe = new Image();
    probe.crossOrigin = 'anonymous';
    probe.onerror = () => {
      if (!active) return;
      fail();
    };
    probe.src = iconUri;
    return () => {
      active = false;
    };
  }, [iconUri, tintColor, failed, fail]);
  if (failed) return null;
  if (tintColor) {
    return /*#__PURE__*/_jsx("span", {
      "aria-hidden": true,
      style: linkPillIconStyle(iconUri, tintColor)
    });
  }
  return /*#__PURE__*/_jsx("img", {
    alt: "",
    src: iconUri,
    style: linkPillIconStyle(iconUri, undefined),
    onError: fail
  });
}
const URL_SCHEME = /^([a-z][a-z0-9+.-]*):/i;
const BROWSER_SCHEMES = new Set(['http', 'https', 'mailto', 'tel', 'sms']);

// Relative URLs and the schemes above are links the browser can open itself.
function isBrowserOpenable(url) {
  const scheme = URL_SCHEME.exec(url.trim())?.[1];
  return !scheme || BROWSER_SCHEMES.has(scheme.toLowerCase());
}
function LinkRenderer({
  node,
  style,
  callbacks,
  capabilities,
  renderChildren
}) {
  const url = node.attributes?.url;
  const isConcealed = useContext(ConcealedSpoilerContext);
  if (!url) return /*#__PURE__*/_jsx(_Fragment, {
    children: renderChildren(node)
  });
  if (isConcealed) {
    return /*#__PURE__*/_jsx("span", {
      style: linkStyleForUrl(style, url),
      children: /*#__PURE__*/_jsx(InsideLinkContext.Provider, {
        value: true,
        children: renderChildren(node)
      })
    });
  }
  const handleClick = event => {
    // As in web routers, a modified click (new tab, new window) stays with the browser.
    const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (isModified && isBrowserOpenable(url)) return;
    if (callbacks.onLinkPress) {
      event.preventDefault();
      callbacks.onLinkPress({
        url
      });
    }
  };
  const isLabelAllSpoilers = !hasContentOutsideSpoilers(node);
  const handleKeyDown = event => {
    if (event.key !== 'Enter' || !isLabelAllSpoilers) return;
    if (event.target !== event.currentTarget) return;
    const link = event.currentTarget;
    if (link.querySelector(`.${ENRM_SPOILER_CLASS}[data-revealed]`)) return;
    const concealed = link.querySelectorAll(`.${ENRM_SPOILER_CLASS}`);
    if (concealed.length === 0) return;
    event.preventDefault();
    concealed.forEach(spoiler => spoiler.dispatchEvent(new window.KeyboardEvent('keydown', {
      key: 'Enter',
      bubbles: true
    })));
  };
  const handleContextMenu = event => {
    if (callbacks.onLinkLongPress) {
      event.preventDefault();
      callbacks.onLinkLongPress({
        url
      });
    }
  };
  const variant = linkPillFor(style, node);
  if (variant) {
    const {
      pill
    } = variant;
    const content = capabilities.linkPillContent?.[url];
    const originalText = extractNodeText(node);
    const label = content?.label || pill.label || undefined;
    const iconUri = content?.iconUri || pill.iconUri;
    // A per-link icon keeps its colors unless its own entry tints it.
    const iconTintColor = content?.iconTintColor || (content?.iconUri ? undefined : pill.iconTintColor);
    const accessibleName = label && label !== originalText ? `${label}, ${originalText}` : undefined;
    return /*#__PURE__*/_jsxs("a", {
      href: url,
      style: {
        ...linkStyleForVariant(variant),
        ...linkPillStyle(pill)
      },
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": accessibleName,
      onClick: handleClick,
      onContextMenu: handleContextMenu,
      children: [iconUri ? /*#__PURE__*/_jsx(LinkPillIcon, {
        iconUri: iconUri,
        tintColor: iconTintColor || undefined
      }, iconUri) : null, /*#__PURE__*/_jsx("span", {
        style: linkPillLabelStyle,
        children: label ?? originalText
      })]
    });
  }
  return /*#__PURE__*/_jsx("a", {
    href: url,
    style: linkStyleForUrl(style, url),
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: handleClick,
    onKeyDown: handleKeyDown,
    onContextMenu: handleContextMenu,
    children: /*#__PURE__*/_jsx(InsideLinkContext.Provider, {
      value: true,
      children: renderChildren(node)
    })
  });
}
function hasContentOutsideSpoilers(node) {
  if (node.type === 'Spoiler') return false;
  if (node.type === 'SoftBreak' || node.type === 'LineBreak') return false;
  if (!node.children?.length) {
    return node.type !== 'Text' || (node.content ?? '').trim() !== '';
  }
  return node.children.some(hasContentOutsideSpoilers);
}
function LatexMathInlineRenderer({
  node,
  styles,
  capabilities
}) {
  const content = extractNodeText(node);
  return /*#__PURE__*/_jsx(KaTeXRenderer, {
    content: content,
    katex: capabilities.katex,
    displayMode: false,
    style: styles.mathInline
  });
}
export const inlineRenderers = {
  Text: TextRenderer,
  LineBreak: LineBreakRenderer,
  SoftBreak: SoftBreakRenderer,
  Strong: StrongRenderer,
  Emphasis: EmphasisRenderer,
  Strikethrough: StrikethroughRenderer,
  Underline: UnderlineRenderer,
  Superscript: SuperscriptRenderer,
  Subscript: SubscriptRenderer,
  Highlight: HighlightRenderer,
  Spoiler: SpoilerRenderer,
  Code: CodeRenderer,
  Link: LinkRenderer,
  LatexMathInline: LatexMathInlineRenderer
};
//# sourceMappingURL=InlineRenderers.js.map