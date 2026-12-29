"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Stack = void 0;
var _host = require("./host");
var _screen = require("./screen");
var _header = require("./header");
/**
 * Native stack of screens, pushed and popped with platform transitions.
 *
 * @remarks
 * {@link Stack.Host} presents the screens declared with {@link Stack.Screen},
 * and each screen configures its header with {@link Stack.HeaderConfig}.
 *
 * @namespace
 */
const Stack = exports.Stack = {
  /**
   * Container that presents its {@link Stack.Screen} children as a native
   * stack.
   *
   * @platform android, ios
   */
  Host: _host.StackHost,
  /**
   * A screen of {@link Stack.Host}.
   *
   * @platform android, ios
   */
  Screen: _screen.StackScreen,
  /**
   * Configures the native header of the {@link Stack.Screen} it is rendered
   * in.
   *
   * @remarks
   * On Android, it must be the last child of the screen.
   *
   * @platform android, ios
   */
  HeaderConfig: _header.StackHeaderConfig
};
//# sourceMappingURL=index.js.map