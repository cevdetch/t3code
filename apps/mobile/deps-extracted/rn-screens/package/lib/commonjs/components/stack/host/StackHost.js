"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _StackHostNativeComponent = _interopRequireDefault(require("../../../fabric/stack/StackHostNativeComponent"));
var _SplitColumnMarkerContext = _interopRequireDefault(require("../../split/SplitColumnMarkerContext"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function StackHost(props) {
  const {
    children,
    ref,
    direction,
    ...restProps
  } = props;

  // RN's `direction` style sets the native View's layoutDirection, which the
  // stack's native subtree inherits. iOS needs a trait override instead.
  const directionStyle = _reactNative.Platform.OS === 'android' ? {
    direction
  } : undefined;
  const headlessModeEnabled = _react.default.useContext(_SplitColumnMarkerContext.default) && _reactNative.Platform.OS === 'ios';
  return /*#__PURE__*/_react.default.createElement(_StackHostNativeComponent.default, _extends({
    ref: ref,
    style: [styles.container, directionStyle, headlessModeEnabled && styles.headless]
  }, restProps, {
    headlessModeEnabled: headlessModeEnabled
  }), children);
}
const styles = _reactNative.StyleSheet.create({
  container: {
    flex: 1
  },
  headless: {
    display: 'contents'
  }
});
var _default = exports.default = StackHost;
//# sourceMappingURL=StackHost.js.map