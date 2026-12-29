"use strict";
'use client';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.Commands = void 0;
var _reactNative = require("react-native");
// eslint-disable-next-line @typescript-eslint/ban-types

// TODO: Type the display modes as a string union, so that codegen generates
// an enum and `SplitHost` does not need to cast `onDisplayModeWillChange`.

const Commands = exports.Commands = (0, _reactNative.codegenNativeCommands)({
  supportedCommands: ['showColumn', 'hideColumn']
});
var _default = exports.default = (0, _reactNative.codegenNativeComponent)('RNSSplitHost', {});
//# sourceMappingURL=SplitHostNativeComponent.js.map