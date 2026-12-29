"use strict";
'use client';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ScrollToTopGuard = ScrollToTopGuard;
var _react = _interopRequireDefault(require("react"));
var _ScrollToTopGuardNativeComponent = _interopRequireDefault(require("../../fabric/scroll-to-top-guard/ScrollToTopGuardNativeComponent"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ScrollToTopGuard(props) {
  return /*#__PURE__*/_react.default.createElement(_ScrollToTopGuardNativeComponent.default, _extends({}, props, {
    collapsable: false
  }));
}
//# sourceMappingURL=ScrollToTopGuard.ios.js.map