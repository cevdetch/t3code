"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SheetBase = SheetBase;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _SheetHostNativeComponent = _interopRequireDefault(require("../../../fabric/modals/sheet/SheetHostNativeComponent"));
var _SheetContentWrapperNativeComponent = _interopRequireDefault(require("../../../fabric/modals/sheet/SheetContentWrapperNativeComponent"));
var _SplitColumnMarkerContext = _interopRequireDefault(require("../../split/SplitColumnMarkerContext"));
var _SheetUtils = require("./SheetUtils");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UIKit `modalPresentationStyle` the sheet host presents with. Pinned by each
 * public sheet component; never exposed on their props.
 */

/**
 * Shared implementation of the sheet modals (`FormSheet`, `PageSheet`), backed
 * by `UISheetPresentationController` on iOS and `BottomSheetDialog` on Android.
 * Resolves the public props to their native representation and mounts the
 * shared native host.
 */
function SheetBase(props) {
  const {
    children,
    detents,
    initialDetentIndex,
    largestUndimmedDetentIndex,
    preferredCornerRadius,
    nativeContainerStyle,
    backgroundEffect,
    presentationStyle,
    ...rest
  } = props;
  const nativeCornerRadius = (0, _SheetUtils.resolveNativeCornerRadius)(preferredCornerRadius);
  const nativeDetents = (0, _SheetUtils.resolveNativeDetents)(detents);
  const detentsCount = nativeDetents?.length ?? 0;
  const resolvedInitialDetentIndex = (0, _SheetUtils.resolveInitialDetentIndex)(initialDetentIndex, detentsCount);
  const resolvedUndimmedDetentIndex = (0, _SheetUtils.resolveLargestUndimmedDetentIndex)(largestUndimmedDetentIndex, detentsCount);
  const isFitToContents = detents === 'fitToContents';
  return /*#__PURE__*/_react.default.createElement(_SheetHostNativeComponent.default, _extends({
    style: styles.host,
    presentationStyle: presentationStyle,
    detents: nativeDetents,
    initialDetentIndex: resolvedInitialDetentIndex,
    largestUndimmedDetentIndex: resolvedUndimmedDetentIndex,
    preferredCornerRadius: nativeCornerRadius,
    nativeContainerBackgroundColor: _reactNative.StyleSheet.flatten(nativeContainerStyle)?.backgroundColor
  }, (0, _SheetUtils.resolveNativeBackgroundEffect)(backgroundEffect), rest), /*#__PURE__*/_react.default.createElement(_SplitColumnMarkerContext.default.Provider, {
    value: false
  }, isFitToContents ? /*#__PURE__*/_react.default.createElement(_SheetContentWrapperNativeComponent.default, {
    style: styles.absoluteWithNoBottom
  }, children) : children));
}
const styles = _reactNative.StyleSheet.create({
  // We use absolute positioning so the Host view doesn't affect the layout of its siblings.
  // Setting `top: 0` and `left: 0` explicitly anchors the view to a predictable origin,
  // preventing it from floating at an arbitrary offset based on its position in the Element tree.
  //
  // IMPORTANT: "Absolute" positioning is still relative to the nearest positioned containing
  // box. This anchors it to that specific container's (0,0), not the global window (0,0).
  host: {
    position: 'absolute',
    top: 0,
    left: 0
  },
  absoluteWithNoBottom: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  }
});
//# sourceMappingURL=SheetBase.js.map