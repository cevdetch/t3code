"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FormSheet = FormSheet;
var _react = _interopRequireDefault(require("react"));
var _sheet = require("../sheet");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Presents its children in a native sheet.
 *
 * @remarks
 * The sheet is presented when {@link FormSheetProps.isOpen | isOpen} becomes
 * `true` and dismissed when it becomes `false`. It rests at the heights given
 * by {@link FormSheetProps.detents | detents}; the user can drag it between
 * them, and dismiss it natively unless
 * {@link FormSheetProps.preventNativeDismiss | preventNativeDismiss} is set.
 *
 * On iPhone, the sheet spans the full width of the screen and is anchored to
 * its bottom. On iPad, it is a centered floating panel of a fixed width, and
 * the screen behind it is dimmed. On Android, it is a bottom sheet dialog.
 *
 * @see {@link PageSheet} for a sheet that differs only in its iPad layout.
 * @platform android, ios, tvos >= 26
 */
function FormSheet(props) {
  return /*#__PURE__*/_react.default.createElement(_sheet.SheetBase, _extends({}, props, {
    presentationStyle: "formSheet"
  }));
}
//# sourceMappingURL=FormSheet.js.map