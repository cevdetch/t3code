export type { TabsHostNavStateRequest, TabSelectedEvent, TabSelectionActionOrigin, TabSelectionRejectedEvent, TabSelectionRejectionReason, TabSelectionPreventedEvent, TabsColorScheme, TabsDirection, TabsHostNativeContainerStyleProps, TabsHostPropsBase, TabsHostProps, TabsHostPropsAndroid, MoreTabSelectedEvent, TabsBottomAccessoryComponentFactory, TabBarMinimizeBehavior, TabBarControllerMode, TabBarSidebarPreferredPlacement, TabsHostPropsIOS, } from './host';
export type { TabsOrientation, TabsScreenStyleProps, TabsScreenSpecialEffects, TabsScreenRepeatedTabSelectionEffects, TabsScreenPropsBase, TabsScreenProps, TabsScreenIconAndroid, TabsScreenIconDrawableResourceAndroid, TabsScreenIconImageSourceAndroid, TabsPlatformIconTintingAndroid, TabBarItemLabelVisibilityMode, TabsScreenItemStateAppearanceAndroid, TabsScreenAppearanceAndroid, TabsScreenPropsAndroid, TabsScreenIconIOS, TabsScreenIconSfSymbolIOS, TabsScreenIconImageSourceIOS, TabsPlatformIconImageRenderingModeIOS, TabsPlatformIconSymbolRenderingModeIOS, TabsBlurEffect, TabsUserInterfaceStyle, TabsScreenRole, TabsScreenSystemItem, TabsScreenAppearanceIOS, TabsScreenItemAppearanceIOS, TabsScreenItemTitlePositionAdjustmentIOS, TabsScreenItemStateAppearanceIOS, TabsScreenPropsIOS, } from './screen';
export type { TabsBottomAccessoryEnvironment } from './bottom-accessory';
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
export declare const Tabs: {
    /**
     * Container that shows a native tab bar and the content of the selected
     * {@link Tabs.Screen}.
     *
     * @platform android, ios
     */
    Host: import("react").ComponentType<import("./host").TabsHostProps>;
    /**
     * A single tab of {@link Tabs.Host}: its tab bar item and the content shown
     * when the tab is selected.
     *
     * @platform android, ios
     */
    Screen: import("react").ComponentType<import("./screen").TabsScreenProps>;
};
//# sourceMappingURL=index.d.ts.map