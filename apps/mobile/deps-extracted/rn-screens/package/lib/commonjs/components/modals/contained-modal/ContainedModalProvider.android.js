"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContainedModalProvider = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _warnOnce = _interopRequireDefault(require("warn-once"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// The provider wraps regular, always-visible content (unlike the modal, whose
// content is hidden anyway), so the unsupported-platform stub must still
// render its children - dropping them would erase the wrapped pane.
const ContainedModalProvider = ({
  children,
  style
}) => {
  (0, _warnOnce.default)(true, '[RNScreens] As of now, ContainedModal presentation is supported only on iOS; ContainedModalProvider renders its children as a plain container.');
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: style
  }, children);
};
exports.ContainedModalProvider = ContainedModalProvider;
//# sourceMappingURL=ContainedModalProvider.android.js.map