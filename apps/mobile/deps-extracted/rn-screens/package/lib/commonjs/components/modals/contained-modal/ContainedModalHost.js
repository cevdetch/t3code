"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContainedModalHost = ContainedModalHost;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _ContainedModalHostNativeComponent = _interopRequireDefault(require("../../../fabric/modals/contained-modal/ContainedModalHostNativeComponent"));
var _SplitColumnMarkerContext = _interopRequireDefault(require("../../split/SplitColumnMarkerContext"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The presentation style of a contained modal; selects which public component
 * the native host behaves as.
 *
 * @internal
 */

/**
 * The shared implementation behind `ContainedModalOverContent` and
 * `ContainedModalReplacingContent`. Both render one native host; they differ
 * only in the fixed `presentationStyle` they pass.
 *
 * @internal
 */
function ContainedModalHost(props) {
  const {
    targetContainerId,
    children,
    ...rest
  } = props;

  // Native maps an empty string to nil, and the modal would assert (debug) or
  // silently never present (release). Fail loudly instead.
  if (targetContainerId === '') {
    throw new Error('[RNScreens] A contained modal requires a non-empty targetContainerId matching the containerId of an ancestor ContainedModalProvider.');
  }
  return /*#__PURE__*/_react.default.createElement(_ContainedModalHostNativeComponent.default, _extends({
    style: styles.host,
    targetContainerId: targetContainerId
  }, rest), /*#__PURE__*/_react.default.createElement(_SplitColumnMarkerContext.default.Provider, {
    value: false
  }, children));
}
const styles = _reactNative.StyleSheet.create({
  // Absolute: the host is an empty anchor and must not take part in sibling
  // layout. Its own origin is irrelevant to the teleported children -
  // measurement stops at this RootNodeKind node and adds the native state's
  // content offset instead - so top/left only pin it predictably.
  host: {
    position: 'absolute',
    top: 0,
    left: 0
  }
});
//# sourceMappingURL=ContainedModalHost.js.map