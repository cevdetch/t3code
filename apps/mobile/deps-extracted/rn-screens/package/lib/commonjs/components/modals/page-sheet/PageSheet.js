"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PageSheet = PageSheet;
var _react = _interopRequireDefault(require("react"));
var _sheet = require("../sheet");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Presents its children in a native sheet that, on iPad, is larger than
 * {@link FormSheet}.
 *
 * @remarks
 * The sheet is presented when {@link PageSheetProps.isOpen | isOpen} becomes
 * `true` and dismissed when it becomes `false`. It rests at the heights given
 * by {@link PageSheetProps.detents | detents}; the user can drag it between
 * them, and dismiss it natively unless
 * {@link PageSheetProps.preventNativeDismiss | preventNativeDismiss} is set.
 *
 * On iPhone, the sheet looks the same as {@link FormSheet}: it spans the full
 * width of the screen and is anchored to its bottom. On iPad, it is a large
 * card, and the screen behind it is dimmed. On Android, it is the same bottom
 * sheet dialog as {@link FormSheet}.
 *
 * @see {@link FormSheet} for a sheet that is a smaller centered panel on iPad.
 * @platform android, ios
 */
function PageSheet(props) {
  return /*#__PURE__*/_react.default.createElement(_sheet.SheetBase, _extends({}, props, {
    presentationStyle: "pageSheet"
  }));
}
//# sourceMappingURL=PageSheet.js.map