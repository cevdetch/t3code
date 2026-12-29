"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContainedModalProvider = ContainedModalProvider;
var _react = _interopRequireDefault(require("react"));
var _ContainedModalProviderNativeComponent = _interopRequireDefault(require("../../../fabric/modals/contained-modal/ContainedModalProviderNativeComponent"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
/**
 * Defines the presentation area for contained modals.
 *
 * @remarks
 * A contained modal whose `targetContainerId` equals this provider's
 * `containerId` presents within the provider's bounds, fully covering it.
 * The provider must be an ancestor of the modal in the React tree.
 *
 * Intended for region-scoped native modality; see `ContainedModalOverContent`
 * for when it is the right tool.
 *
 * @platform ios
 * @experimental
 */
function ContainedModalProvider(props) {
  const {
    children,
    style,
    containerId
  } = props;

  // Native maps an empty string to nil, and a modal targeting it would assert
  // (debug) or silently never present (release). Fail loudly instead.
  if (containerId === '') {
    throw new Error('[RNScreens] ContainedModalProvider requires a non-empty containerId.');
  }
  return /*#__PURE__*/_react.default.createElement(_ContainedModalProviderNativeComponent.default, {
    containerId: containerId,
    style: style
  }, children);
}
//# sourceMappingURL=ContainedModalProvider.js.map