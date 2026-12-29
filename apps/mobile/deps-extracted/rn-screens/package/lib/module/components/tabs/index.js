import { TabsHost } from './host';
import { TabsScreen } from './screen';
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
export const Tabs = {
  /**
   * Container that shows a native tab bar and the content of the selected
   * {@link Tabs.Screen}.
   *
   * @platform android, ios
   */
  Host: TabsHost,
  /**
   * A single tab of {@link Tabs.Host}: its tab bar item and the content shown
   * when the tab is selected.
   *
   * @platform android, ios
   */
  Screen: TabsScreen
};
//# sourceMappingURL=index.js.map