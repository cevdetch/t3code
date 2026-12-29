"use strict";

import { useContext } from 'react';
import { extractNodeText, filenameFromUrl } from "../utils.js";
import { toHeadingLevel } from "../styles.js";
import { withPillLineHeight } from "../linkPills.js";
import { KaTeXRenderer } from "./KaTeXRenderer.js";
import { ADMONITION_ICON_PATHS, ADMONITION_ICON_VIEWBOX } from "./admonitionIcons.js";
import { DEFAULT_ADMONITION_TITLES } from "../../admonitionDefaults.js";
import { ENRM_ADMONITION_CLASS, ENRM_SPOILER_IMAGE_CLASS, ENRM_SPOILER_IMAGE_COVER_CLASS } from "../globalStyles.js";
import { ConcealedSpoilerContext, ImageOnlySpoilerContext, InsideLinkContext } from "./ConcealedSpoilerContext.js";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
const LIST_ITEM_PARAGRAPH_STYLE = {
  display: 'block'
};
function ParagraphRenderer({
  node,
  style,
  styles,
  parentType,
  index,
  capabilities,
  renderChildren
}) {
  const isImageOnly = node.children?.length === 1 && node.children[0]?.type === 'Image';
  const inQuote = parentType === 'Blockquote' || parentType === 'Admonition';
  const slot = blockSlotFor(node, capabilities);
  if (slot !== undefined) {
    const spacing = isImageOnly ? styles.image : inQuote ? styles.paragraphInBlockquote : styles.paragraph;
    return /*#__PURE__*/_jsx("div", {
      style: slotSpacing(spacing),
      children: slot
    });
  }
  if (isImageOnly) return /*#__PURE__*/_jsx(_Fragment, {
    children: renderChildren(node)
  });
  if (inQuote) {
    return /*#__PURE__*/_jsx("p", {
      style: withPillLineHeight(styles.paragraphInBlockquote, style, node, style.paragraph.lineHeight),
      children: renderChildren(node)
    });
  }

  // The list item raises its own line height for pills.
  if (parentType === 'ListItem') {
    return /*#__PURE__*/_jsx("span", {
      style: index ? LIST_ITEM_PARAGRAPH_STYLE : undefined,
      children: renderChildren(node)
    });
  }
  return /*#__PURE__*/_jsx("p", {
    style: withPillLineHeight(styles.paragraph, style, node, style.paragraph.lineHeight),
    dir: capabilities.blockDir,
    children: renderChildren(node)
  });
}
function HeadingRenderer({
  node,
  style,
  styles,
  capabilities,
  renderChildren
}) {
  const Tag = toHeadingLevel(node.attributes?.level ?? '1');
  return /*#__PURE__*/_jsx(Tag, {
    style: withPillLineHeight(styles[Tag], style, node, style[Tag].lineHeight),
    dir: capabilities.blockDir,
    children: renderChildren(node)
  });
}
function BlockquoteRenderer({
  node,
  styles,
  capabilities,
  renderChildren
}) {
  return /*#__PURE__*/_jsx("blockquote", {
    style: styles.blockquote,
    dir: capabilities.blockDir,
    children: renderChildren(node)
  });
}

// A long title must not squeeze the icon.
const ADMONITION_ICON_STYLE = {
  flexShrink: 0
};
const ADMONITION_TITLE_STYLE = {
  minWidth: 0,
  overflowX: 'clip',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
};
function AdmonitionRenderer({
  node,
  style,
  styles,
  capabilities,
  renderChildren
}) {
  const type = node.attributes?.admonitionType ?? 'note';
  const blockquote = style.blockquote;
  const colors = blockquote.admonitions[type] ?? blockquote.admonitions.note;
  const title = capabilities.admonitionTitles?.[type] ?? DEFAULT_ADMONITION_TITLES[type];
  const tint = colors.color;
  const iconSize = Math.ceil(blockquote.fontSize);
  // Reuse the blockquote box geometry; override the accent bar + fill per type.
  const boxStyle = {
    ...styles.blockquote,
    borderInlineStart: `${blockquote.borderWidth}px solid ${tint}`,
    backgroundColor: colors.backgroundColor
  };
  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: Math.round(iconSize * 0.4),
    marginBottom: Math.round(blockquote.fontSize * 0.4),
    color: tint,
    fontWeight: 'bold',
    fontSize: blockquote.fontSize,
    lineHeight: 1.2
  };
  return /*#__PURE__*/_jsxs("div", {
    className: ENRM_ADMONITION_CLASS,
    style: boxStyle,
    dir: capabilities.blockDir,
    children: [/*#__PURE__*/_jsxs("div", {
      style: headerStyle,
      children: [/*#__PURE__*/_jsx("svg", {
        width: iconSize,
        height: iconSize,
        viewBox: `0 0 ${ADMONITION_ICON_VIEWBOX} ${ADMONITION_ICON_VIEWBOX}`,
        fill: tint,
        style: ADMONITION_ICON_STYLE,
        "aria-hidden": "true",
        children: /*#__PURE__*/_jsx("path", {
          d: ADMONITION_ICON_PATHS[type]
        })
      }), title ? /*#__PURE__*/_jsx("bdi", {
        style: ADMONITION_TITLE_STYLE,
        children: title
      }) : null]
    }), renderChildren(node)]
  });
}
function CodeBlockRenderer({
  node,
  styles,
  renderChildren,
  callbacks,
  capabilities
}) {
  const slot = blockSlotFor(node, capabilities);
  if (slot !== undefined) {
    return /*#__PURE__*/_jsx("div", {
      style: slotSpacing(styles.codeBlock),
      children: slot
    });
  }
  const language = node.attributes?.language;
  const label = language ? `Code block: ${language}` : 'Code block';
  if (callbacks.onCodeBlockPress == null) {
    return /*#__PURE__*/_jsx("pre", {
      style: styles.codeBlock,
      dir: "ltr",
      "aria-label": label,
      children: /*#__PURE__*/_jsx("code", {
        style: styles.codeBlockFont,
        children: renderChildren(node)
      })
    });
  }
  const press = () => callbacks.onCodeBlockPress?.({
    code: extractNodeText(node).replace(/\n+$/, ''),
    language: language ?? ''
  });

  // Don't fire while code text is selected - selection stays separate from the tap.
  const handleClick = () => {
    const selection = typeof window !== 'undefined' ? window.getSelection() : null;
    if (selection && !selection.isCollapsed) return;
    press();
  };
  const handleKeyDown = event => {
    if (event.repeat) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      press();
    }
  };
  return /*#__PURE__*/_jsx("pre", {
    style: {
      ...styles.codeBlock,
      cursor: 'pointer'
    },
    dir: "ltr",
    "aria-label": label,
    role: "button",
    tabIndex: 0,
    onClick: handleClick,
    onKeyDown: handleKeyDown,
    children: /*#__PURE__*/_jsx("code", {
      style: styles.codeBlockFont,
      children: renderChildren(node)
    })
  });
}
function ThematicBreakRenderer({
  styles
}) {
  return /*#__PURE__*/_jsx("hr", {
    style: styles.thematicBreak
  });
}

// Each blank line in the source becomes one empty line. Rendered as a spacer
// sized to the paragraph line height (rather than a run of <br>, whose height
// would follow the container line height) so the vertical rhythm matches the
// surrounding paragraphs. Any extra block spacing is left to the caller.
function BlankLineRenderer({
  node,
  style
}) {
  const count = Number.parseInt(node.attributes?.count ?? '0', 10);
  const lines = Number.isFinite(count) ? Math.max(0, count) : 0;
  if (lines === 0) return null;
  return /*#__PURE__*/_jsx("div", {
    "aria-hidden": "true",
    style: {
      height: lines * style.paragraph.lineHeight
    }
  });
}

// A replacement keeps the vertical spacing of the block it stands in for, as the
// native hosts give its placeholder the block's margins.
function slotSpacing(style) {
  return {
    marginTop: style.marginTop,
    marginBottom: style.marginBottom
  };
}

// A block slot the app filled, or undefined to keep the default rendering.
function blockSlotFor(node, capabilities) {
  const id = node.attributes?.blockSlotId;
  if (id === undefined) return undefined;
  return capabilities.blockSlots?.get(id);
}
function ImageRenderer({
  node,
  styles,
  parentType,
  callbacks,
  capabilities
}) {
  const isConcealed = useContext(ConcealedSpoilerContext);
  const isInsideLink = useContext(InsideLinkContext);
  const isInImageOnlySpoiler = useContext(ImageOnlySpoilerContext);
  const url = node.attributes?.url;
  if (!url) return null;
  const occurrenceId = node.attributes?.imageOccurrenceId;
  const resolved = occurrenceId !== undefined && capabilities.imageSources?.has(occurrenceId) ? capabilities.imageSources.get(occurrenceId) : url;
  // A pending or failed resolution keeps the element, so layout holds, without a request.
  const src = resolved === null || resolved === '' ? undefined : resolved;
  const title = node.attributes?.title;
  const markdownAlt = extractNodeText(node).trim();
  const alt = markdownAlt || title || filenameFromUrl(url) || 'Image';
  const isInline = node.attributes?.isInline === true;
  const baseStyle = isInline ? styles.inlineImage : styles.image;
  let imgStyle = baseStyle;
  if (isInImageOnlySpoiler) {
    imgStyle = {
      ...imgStyle,
      opacity: isConcealed ? 0 : 1
    };
    if (isInline) {
      imgStyle = {
        ...imgStyle,
        display: 'block',
        verticalAlign: undefined
      };
    }
  }
  const interactive = callbacks.onImagePress != null && !isConcealed && !isInsideLink && parentType !== 'TableCell' && parentType !== 'TableHeaderCell';
  if (!interactive) {
    const img = /*#__PURE__*/_jsx("img", {
      src: src,
      alt: alt,
      title: title,
      style: imgStyle,
      className: isInImageOnlySpoiler ? ENRM_SPOILER_IMAGE_CLASS : undefined
    });
    return isInImageOnlySpoiler ? withSpoilerCover(img, baseStyle, isInline, isConcealed, styles) : img;
  }
  const press = () => callbacks.onImagePress?.({
    url,
    altText: markdownAlt
  });
  const handleKeyDown = event => {
    if (event.repeat) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      press();
    }
  };
  const img = /*#__PURE__*/_jsx("img", {
    src: src,
    alt: alt,
    title: title,
    style: imgStyle,
    className: isInImageOnlySpoiler ? ENRM_SPOILER_IMAGE_CLASS : undefined,
    role: "button",
    tabIndex: 0,
    "aria-label": alt,
    onClick: press,
    onKeyDown: handleKeyDown
  });
  return isInImageOnlySpoiler ? withSpoilerCover(img, baseStyle, isInline, isConcealed, styles) : img;
}
function withSpoilerCover(img, imgStyle, isInline, isConcealed, styles) {
  const boxStyle = isInline ? {
    position: 'relative',
    display: 'inline-block',
    verticalAlign: imgStyle.verticalAlign,
    lineHeight: 0
  } : {
    position: 'relative',
    display: 'block',
    width: imgStyle.width === '100%' ? '100%' : 'fit-content',
    maxWidth: '100%'
  };
  const coverStyle = {
    position: 'absolute',
    inset: 0,
    backgroundColor: styles.spoiler.backgroundColor,
    borderRadius: styles.spoiler.borderRadius,
    opacity: isConcealed ? 1 : 0,
    pointerEvents: 'none'
  };
  return /*#__PURE__*/_jsxs("span", {
    style: boxStyle,
    children: [img, /*#__PURE__*/_jsx("span", {
      className: ENRM_SPOILER_IMAGE_COVER_CLASS,
      style: coverStyle,
      "aria-hidden": true
    })]
  });
}
function LatexMathDisplayRenderer({
  node,
  styles,
  capabilities
}) {
  const content = extractNodeText(node);
  return /*#__PURE__*/_jsx(KaTeXRenderer, {
    content: content,
    katex: capabilities.katex,
    displayMode: true,
    style: styles.mathDisplay
  });
}
function VideoRenderer({
  node,
  styles,
  capabilities
}) {
  const slot = blockSlotFor(node, capabilities);
  if (slot !== undefined) {
    return /*#__PURE__*/_jsx("div", {
      style: slotSpacing(styles.video),
      children: slot
    });
  }
  const url = node.attributes?.url;
  if (!url) return null;
  const title = node.attributes?.title;
  const alt = extractNodeText(node).trim();
  const label = alt || title || 'Video';
  return /*#__PURE__*/_jsx("video", {
    controls: true,
    playsInline: true,
    preload: "metadata",
    style: styles.video,
    title: title,
    "aria-label": label,
    children: /*#__PURE__*/_jsx("source", {
      src: url
    })
  });
}
export const blockRenderers = {
  Paragraph: ParagraphRenderer,
  Heading: HeadingRenderer,
  Blockquote: BlockquoteRenderer,
  Admonition: AdmonitionRenderer,
  CodeBlock: CodeBlockRenderer,
  ThematicBreak: ThematicBreakRenderer,
  BlankLine: BlankLineRenderer,
  Image: ImageRenderer,
  LatexMathDisplay: LatexMathDisplayRenderer,
  Video: VideoRenderer
};
//# sourceMappingURL=BlockRenderers.js.map