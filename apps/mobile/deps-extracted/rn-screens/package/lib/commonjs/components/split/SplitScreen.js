"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _warnOnce = _interopRequireDefault(require("warn-once"));
var _SplitScreenNativeComponent = _interopRequireDefault(require("../../fabric/split/SplitScreenNativeComponent"));
var _SplitColumnMarkerContext = _interopRequireDefault(require("./SplitColumnMarkerContext"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Reads `disableStackIntegration` once, when the column is mounted, and tells
 * a `Stack.Host` rendered as its child whether to integrate with it.
 */
function useStackIntegration(disableStackIntegration, componentName) {
  const [isStackIntegrationDisabled] = _react.default.useState(disableStackIntegration);
  _react.default.useEffect(() => {
    (0, _warnOnce.default)(disableStackIntegration !== isStackIntegrationDisabled, `[RNScreens] \`disableStackIntegration\` of ${componentName} cannot be changed after the column is mounted. The change is ignored.`);
  }, [disableStackIntegration, isStackIntegrationDisabled, componentName]);
  return !isStackIntegrationDisabled;
}
function Column(props) {
  const {
    children,
    disableStackIntegration = false,
    ...restProps
  } = props;

  // The integration with a stack is configured once, when the column is
  // mounted. `Stack.Host` and `Stack.Screen` read it from the context.
  const integratesStack = useStackIntegration(disableStackIntegration, 'Split.Column');
  return /*#__PURE__*/_react.default.createElement(_SplitScreenNativeComponent.default, _extends({
    columnType: "column"
  }, restProps, {
    style: _reactNative.StyleSheet.absoluteFill
  }), /*#__PURE__*/_react.default.createElement(_SplitColumnMarkerContext.default.Provider, {
    value: integratesStack
  }, children));
}
function Inspector(props) {
  const {
    children,
    disableStackIntegration = false,
    ...restProps
  } = props;
  const integratesStack = useStackIntegration(disableStackIntegration, 'Split.Inspector');
  return /*#__PURE__*/_react.default.createElement(_SplitScreenNativeComponent.default, _extends({
    columnType: "inspector"
  }, restProps, {
    style: _reactNative.StyleSheet.absoluteFill
  }), /*#__PURE__*/_react.default.createElement(_SplitColumnMarkerContext.default.Provider, {
    value: integratesStack
  }, children));
}

// TODO: refactor to drop `Screen` suffix as the API name is really long at the moment
const SplitScreen = {
  Column,
  Inspector
};
var _default = exports.default = SplitScreen;
//# sourceMappingURL=SplitScreen.js.map