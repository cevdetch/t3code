import { StackHost } from './host';
import { StackScreen } from './screen';
import { StackHeaderConfig } from './header';
/**
 * Native stack of screens, pushed and popped with platform transitions.
 *
 * @remarks
 * {@link Stack.Host} presents the screens declared with {@link Stack.Screen},
 * and each screen configures its header with {@link Stack.HeaderConfig}.
 *
 * @namespace
 */
export const Stack = {
  /**
   * Container that presents its {@link Stack.Screen} children as a native
   * stack.
   *
   * @platform android, ios
   */
  Host: StackHost,
  /**
   * A screen of {@link Stack.Host}.
   *
   * @platform android, ios
   */
  Screen: StackScreen,
  /**
   * Configures the native header of the {@link Stack.Screen} it is rendered
   * in.
   *
   * @remarks
   * On Android, it must be the last child of the screen.
   *
   * @platform android, ios
   */
  HeaderConfig: StackHeaderConfig
};
//# sourceMappingURL=index.js.map