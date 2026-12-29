"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
/**
 * Whether a `Stack.Host` rendered here asks a `Split.Column` to integrate with
 * it.
 *
 * `Split.Column` provides `true`, unless it has `disableStackIntegration`.
 * Components that render their children in a native container of their own
 * reset it to `false`: `Stack.Screen`, `Tabs.Host`, the sheets and
 * contained modals.
 */
const SplitColumnMarkerContext = /*#__PURE__*/_react.default.createContext(false);
var _default = exports.default = SplitColumnMarkerContext;
//# sourceMappingURL=SplitColumnMarkerContext.js.map