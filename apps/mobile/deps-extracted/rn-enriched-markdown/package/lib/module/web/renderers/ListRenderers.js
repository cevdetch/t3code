"use strict";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { extractNodeText } from "../utils.js";
import { ENRM_LIST_ATTR, ENRM_LIST_MARKER_ATTR, ENRM_TASK_CHECKBOX_CLASS, injectGlobalStyles } from "../globalStyles.js";
import { bulletStyle, checkedTaskTextStyle, leadingCodeBlockMarkerTop, leadingHeadingMarkerTop, listGap, listItemStyle, listMarkerStyle, orderedMarkerStyle, ORDERED_MARKER_NUMBER_STYLE, ORDERED_MARKER_SIZER_STYLE, TASK_CHECKBOX_INERT_STYLE, toHeadingLevel } from "../styles.js";
import { pillLineHeightIn, withPillLineHeight } from "../linkPills.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const NESTED_LIST_TYPES = new Set(['UnorderedList', 'OrderedList']);
const NUMBER_COLUMN_EM = 1.5;
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const ListContext = /*#__PURE__*/createContext(null);
const LIST_ATTRS = {
  [ENRM_LIST_ATTR]: true
};
const NestedListOffsetContext = /*#__PURE__*/createContext(0);
function ListRenderer({
  node,
  style,
  styles,
  parentType,
  capabilities,
  renderChildren,
  listTag: ListTag
}) {
  const parent = useContext(ListContext);
  const nestedOffset = useContext(NestedListOffsetContext);
  const isNested = parentType === 'ListItem';
  const ordered = ListTag === 'ol';
  const start = Math.max(0, Number(node.attributes?.start ?? 1) || 0);
  const listRef = useRef(null);
  const numbers = useNumberColumn(listRef, ordered, node.children, style.list);
  const {
    markerMinWidth,
    bulletSize,
    fontSize
  } = style.list;
  const baseColumn = Math.max(markerMinWidth, ordered ? numbers?.base ?? fontSize * NUMBER_COLUMN_EM : bulletSize / 2, 0);
  const info = {
    depth: parent ? parent.depth + 1 : 0,
    ordered,
    start,
    column: Math.max(baseColumn, numbers?.widest ?? 0),
    baseColumn
  };
  return /*#__PURE__*/_jsx(ListContext.Provider, {
    value: info,
    children: /*#__PURE__*/_jsx(ListTag, {
      ref: listRef,
      ...LIST_ATTRS,
      start: ordered && start !== 1 ? start : undefined,
      style: isNested ? {
        ...styles.listNested,
        marginInlineStart: nestedOffset
      } : styles.list,
      dir: capabilities.blockDir,
      children: renderChildren(node)
    })
  });
}
function useNumberColumn(listRef, ordered, items, listStyle) {
  const [size, setSize] = useState(null);
  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list || typeof list.querySelectorAll !== 'function') return;
    if (list.ownerDocument !== document) {
      injectGlobalStyles(list.ownerDocument);
    }
    if (!ordered) return;
    const boxes = Array.from(list.querySelectorAll(`:scope > li > [${ENRM_LIST_MARKER_ATTR}] > span`));
    const measure = () => {
      let widest = 0;
      for (const box of boxes) widest = Math.max(widest, box.offsetWidth);
      const sizer = boxes[0]?.lastElementChild;
      const base = sizer?.offsetWidth ?? 0;
      setSize(previous => !widest ? null : previous?.widest === widest && previous.base === base ? previous : {
        widest,
        base
      });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    boxes.forEach(box => observer.observe(box));
    return () => observer.disconnect();
  }, [listRef, ordered, items, listStyle]);
  return ordered ? size : null;
}
function ListMarker({
  list,
  style,
  index,
  top
}) {
  const cell = {
    [ENRM_LIST_MARKER_ATTR]: true,
    'aria-hidden': true,
    'style': listMarkerStyle(style, list.column, top)
  };
  if (!list.ordered) {
    return /*#__PURE__*/_jsx("span", {
      ...cell,
      children: /*#__PURE__*/_jsx("span", {
        style: bulletStyle(style, list.depth)
      })
    });
  }
  return /*#__PURE__*/_jsx("span", {
    ...cell,
    children: /*#__PURE__*/_jsxs("span", {
      style: orderedMarkerStyle(style),
      children: [/*#__PURE__*/_jsx("span", {
        style: ORDERED_MARKER_NUMBER_STYLE,
        children: `${list.start + index}.`
      }), /*#__PURE__*/_jsx("span", {
        style: ORDERED_MARKER_SIZER_STYLE,
        children: "99."
      })]
    })
  });
}
function UnorderedListRenderer(props) {
  return /*#__PURE__*/_jsx(ListRenderer, {
    ...props,
    listTag: "ul"
  });
}
function OrderedListRenderer(props) {
  return /*#__PURE__*/_jsx(ListRenderer, {
    ...props,
    listTag: "ol"
  });
}
function isNestedList(child) {
  return NESTED_LIST_TYPES.has(child.type);
}

/** Half of how far the pills in `node` raise its lines past `lineHeight`. */
function halfPillRaise(style, node, lineHeight) {
  return Math.max(0, pillLineHeightIn(style, node) - lineHeight) / 2;
}
function markerTop(style, item) {
  const first = item.children?.[0];
  // A pill raises the item's lines (and so the marker's), and a heading's.
  const itemRaise = halfPillRaise(style, item, style.list.lineHeight);
  if (first?.type === 'CodeBlock') {
    return leadingCodeBlockMarkerTop(style) - itemRaise;
  }
  if (first?.type === 'Heading') {
    const level = first.attributes?.level ?? '1';
    const headingRaise = halfPillRaise(style, first, style[toHeadingLevel(level)].lineHeight);
    return leadingHeadingMarkerTop(style, level) + headingRaise - itemRaise;
  }
  return 0;
}
function ListItemRenderer({
  node,
  style,
  styles,
  index,
  callbacks,
  capabilities,
  renderChildren
}) {
  const list = useContext(ListContext);
  const isTask = node.attributes?.isTask === 'true';
  const initialChecked = node.attributes?.taskChecked === 'true';
  const taskText = isTask ? extractNodeText(node) : '';
  const [isChecked, setIsChecked] = useState(initialChecked);
  useEffect(() => {
    setIsChecked(initialChecked);
  }, [initialChecked]);
  const handleChange = () => {
    if (!capabilities.enableTaskListItemToggle) return;
    const taskIndex = node.attributes?.taskIndex;
    if (taskIndex === undefined) return;
    const newChecked = !isChecked;
    setIsChecked(newChecked);
    callbacks.onTaskListItemPress?.({
      index: taskIndex,
      checked: newChecked,
      text: taskText
    });
  };
  const hasNestedList = node.children?.some(isNestedList);
  const checkedStyle = isTask && isChecked ? checkedTaskTextStyle(style) : undefined;
  const inlineNode = hasNestedList ? {
    ...node,
    children: node.children?.filter(child => !isNestedList(child))
  } : node;
  const nestedNode = hasNestedList ? {
    ...node,
    children: node.children?.filter(isNestedList)
  } : null;
  const marker = !isTask && list ? /*#__PURE__*/_jsx(ListMarker, {
    list: list,
    style: style,
    index: index ?? 0,
    top: markerTop(style, inlineNode)
  }) : null;
  const nestedOffset = !(marker && list) ? style.list.marginLeft : inlineNode.children?.length ? style.list.marginLeft - list.baseColumn - listGap(style) : Math.max(0, style.list.marginLeft - list.baseColumn - listGap(style));
  return /*#__PURE__*/_jsxs("li", {
    style: withPillLineHeight(listItemStyle(style, isTask, (index ?? 0) === 0, list?.column ?? 0), style, inlineNode, style.list.lineHeight),
    children: [marker, /*#__PURE__*/_jsxs("span", {
      style: checkedStyle,
      children: [isTask && /*#__PURE__*/_jsx("input", {
        type: "checkbox",
        className: ENRM_TASK_CHECKBOX_CLASS,
        checked: isChecked,
        onChange: handleChange,
        readOnly: !capabilities.enableTaskListItemToggle,
        "aria-disabled": capabilities.enableTaskListItemToggle ? undefined : true,
        style: {
          ...styles.taskCheckbox,
          ...(isChecked && styles.taskCheckboxChecked),
          ...(!capabilities.enableTaskListItemToggle && TASK_CHECKBOX_INERT_STYLE)
        },
        "aria-label": `Task: ${taskText}`
      }), renderChildren(inlineNode)]
    }), nestedNode && /*#__PURE__*/_jsx(NestedListOffsetContext.Provider, {
      value: nestedOffset,
      children: renderChildren(nestedNode)
    })]
  });
}
export const listRenderers = {
  UnorderedList: UnorderedListRenderer,
  OrderedList: OrderedListRenderer,
  ListItem: ListItemRenderer
};
//# sourceMappingURL=ListRenderers.js.map