"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Tabs = void 0;
var _host = require("./host");
var _screen = require("./screen");
/**
 * Native tab navigation, with a platform tab bar that switches between
 * screens.
 *
 * @remarks
 * {@link Tabs.Host} hosts the tab bar and shows the selected
 * {@link Tabs.Screen}; each screen configures its own tab bar item.
 *
 * @namespace
 */
const Tabs = exports.Tabs = {
  /**
   * Container that shows a native tab bar and the content of the selected
   * {@link Tabs.Screen}.
   *
   * @platform android, ios
   */
  Host: _host.TabsHost,
  /**
   * A single tab of {@link Tabs.Host}: its tab bar item and the content shown
   * when the tab is selected.
   *
   * @platform android, ios
   */
  Screen: _screen.TabsScreen
};
//# sourceMappingURL=index.js.map