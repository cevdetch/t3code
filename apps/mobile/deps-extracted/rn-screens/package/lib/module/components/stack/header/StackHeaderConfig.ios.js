function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import StackHeaderConfigIOSNativeComponent, { Commands as StackHeaderConfigIOSNativeCommands } from '../../../fabric/stack/StackHeaderConfigIOSNativeComponent';
import StackHeaderItemSpacer from './ios/StackHeaderItemSpacer.ios';
import StackHeaderItem from './ios/StackHeaderItem.ios';
import { Platform, StyleSheet, processColor } from 'react-native';
import { findMenuElementByIdInMenus, validateMenuCallbacks } from './utils';
import { resolveIconAssetSources, resolveMenuIcons } from './ios/iconUtils.ios';
function StackHeaderConfig(props) {
  // android props are safely dropped
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {
    ref: forwardedRef,
    ios,
    android,
    ...restProps
  } = props;
  const {
    searchBar,
    leadingItems,
    trailingItems,
    toolbarItems,
    titleItem,
    titleMenu,
    subtitleItem,
    largeSubtitleItem,
    largeTitle,
    largeSubtitle,
    largeTitleEnabled,
    navigationItemStyle,
    tintColor,
    prompt,
    minimizationBehavior,
    restorationBehavior,
    safeAreaAdjustment,
    backButtonTitle,
    backButtonDisplayMode,
    backButtonMenuEnabled,
    standardAppearance,
    scrollEdgeAppearance
  } = ios ?? {};
  const nativeRef = useRef(null);
  useImperativeHandle(forwardedRef, () => ({
    ios: {
      setMenuItemOptions: (menuElementId, options) => {
        if (!nativeRef.current) {
          console.warn('[RNScreens] Reference to native header config component has not been updated yet.');
          return;
        }
        StackHeaderConfigIOSNativeCommands.setMenuItemOptions(nativeRef.current, menuElementId, parseMenuElementOptionsToNative(options));
      },
      setMenuOptions: (menuElementId, options) => {
        if (!nativeRef.current) {
          console.warn('[RNScreens] Reference to native header config component has not been updated yet.');
          return;
        }
        StackHeaderConfigIOSNativeCommands.setMenuOptions(nativeRef.current, menuElementId, parseMenuElementOptionsToNative(options));
      }
    }
  }));
  const allMenus = useMemo(() => [...(leadingItems ?? []).filter(it => it && it.type === 'item').flatMap(it => [it.menu, it.menuRepresentation]), ...(trailingItems ?? []).filter(it => it && it.type === 'item').flatMap(it => [it.menu, it.menuRepresentation]), ...(toolbarItems ?? []).filter(it => it && it.type === 'item').flatMap(it => [it.menu, it.menuRepresentation]), titleMenu].filter(it => !!it), [leadingItems, trailingItems, toolbarItems, titleMenu]);
  const handleMenuItemPress = useCallback(event => {
    const menuElement = findMenuElementByIdInMenus(allMenus, event.nativeEvent.menuItemId);
    if (menuElement && menuElement.type === 'menuItem') {
      menuElement.onPress?.();
    }
  }, [allMenus]);
  const handleSelectionChange = useCallback(event => {
    const {
      menuId,
      selectedMenuItemIds
    } = event.nativeEvent;
    const menu = findMenuElementByIdInMenus(allMenus, menuId);
    if (menu && menu.type === 'menu') {
      menu.onSelectionChange?.(selectedMenuItemIds);
    }
  }, [allMenus]);
  useEffect(() => {
    for (const menu of allMenus) {
      validateMenuCallbacks(menu);
    }
  }, [allMenus]);
  const resolvedTitleMenu = useMemo(() => titleMenu != null ? resolveMenuIcons(titleMenu) : undefined, [titleMenu]);
  return /*#__PURE__*/React.createElement(StackHeaderConfigIOSNativeComponent, _extends({
    ref: nativeRef
  }, restProps, {
    collapsable: false,
    backButtonTitle: backButtonTitle,
    backButtonDisplayMode: backButtonDisplayMode,
    backButtonMenuEnabled: backButtonMenuEnabled,
    navigationItemStyle: navigationItemStyle,
    tintColor: tintColor,
    largeTitle: largeTitle,
    largeSubtitle: largeSubtitle,
    largeTitleEnabled: !!largeTitleEnabled,
    prompt: prompt,
    minimizationBehavior: minimizationBehavior,
    restorationBehavior: restorationBehavior,
    safeAreaAdjustment: safeAreaAdjustment,
    standardAppearance: mapAppearanceToNativeProp(standardAppearance),
    scrollEdgeAppearance: mapAppearanceToNativeProp(scrollEdgeAppearance),
    titleMenu: resolvedTitleMenu,
    style: styles.config,
    onMenuItemPress: handleMenuItemPress,
    onMenuSelectionChange: handleSelectionChange
  }), !Platform.isTV && searchBar, leadingItems?.map(item => makeItemViewFromItem(item, 'leading')), titleItem && makeItemViewFromItem(titleItem, 'title'), subtitleItem && makeItemViewFromItem(subtitleItem, 'subtitle'), largeSubtitleItem && makeItemViewFromItem(largeSubtitleItem, 'largeSubtitle'), trailingItems?.map(item => makeItemViewFromItem(item, 'trailing')), toolbarItems?.map(item => makeItemViewFromItem(item, 'toolbar')));
}
function toNativeFontWeight(weight) {
  return weight !== undefined ? String(weight) : undefined;
}
const BUTTON_APPEARANCE_STATES = ['normal', 'highlighted', 'disabled', 'focused'];
const BUTTON_STATE_APPEARANCE_KEYS = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontColor'];
function warnUnknownKeys(path, object, allowedKeys) {
  for (const key of Object.keys(object)) {
    if (!allowedKeys.includes(key)) {
      console.warn(`[Stack] Unsupported key "${key}" in ${path}`);
    }
  }
}
function assertsPlainObject(path, value) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    console.warn(`[Stack] Expected ${path} to be an object, got ${typeof value}`);
    return false;
  }
  return true;
}
function mapButtonStateAppearanceToNativeProp(path, stateAppearance) {
  if (stateAppearance === undefined) return undefined;
  if (!assertsPlainObject(path, stateAppearance)) return undefined;
  warnUnknownKeys(path, stateAppearance, BUTTON_STATE_APPEARANCE_KEYS);

  // Font family, size and style pass through unchanged via the spread; color
  // and weight need conversion to the wire format.
  return {
    ...stateAppearance,
    fontColor: processColor(stateAppearance.fontColor),
    fontWeight: toNativeFontWeight(stateAppearance.fontWeight)
  };
}
function mapButtonAppearanceToNativeProp(path, buttonAppearance) {
  if (buttonAppearance === undefined) return undefined;
  if (!assertsPlainObject(path, buttonAppearance)) return undefined;
  warnUnknownKeys(path, buttonAppearance, BUTTON_APPEARANCE_STATES);
  return {
    normal: mapButtonStateAppearanceToNativeProp(`${path}.normal`, buttonAppearance.normal),
    highlighted: mapButtonStateAppearanceToNativeProp(`${path}.highlighted`, buttonAppearance.highlighted),
    disabled: mapButtonStateAppearanceToNativeProp(`${path}.disabled`, buttonAppearance.disabled),
    focused: mapButtonStateAppearanceToNativeProp(`${path}.focused`, buttonAppearance.focused)
  };
}
function mapAppearanceToNativeProp(appearance) {
  if (!appearance) return undefined;

  // Font family, size and style pass through unchanged via the spread; color
  // and weight need conversion to the wire format.
  return {
    ...appearance,
    backgroundColor: processColor(appearance.backgroundColor),
    shadowColor: processColor(appearance.shadowColor),
    titleFontColor: processColor(appearance.titleFontColor),
    titleFontWeight: toNativeFontWeight(appearance.titleFontWeight),
    largeTitleFontColor: processColor(appearance.largeTitleFontColor),
    largeTitleFontWeight: toNativeFontWeight(appearance.largeTitleFontWeight),
    subtitleFontColor: processColor(appearance.subtitleFontColor),
    subtitleFontWeight: toNativeFontWeight(appearance.subtitleFontWeight),
    button: mapButtonAppearanceToNativeProp('appearance.button', appearance.button),
    prominentButton: mapButtonAppearanceToNativeProp('appearance.prominentButton', appearance.prominentButton),
    backButton: mapButtonAppearanceToNativeProp('appearance.backButton', appearance.backButton)
  };
}
function makeItemViewFromItem(item, placement) {
  if ('type' in item && item.type === 'spacer') {
    const {
      id,
      ...rest
    } = item;
    if (!(placement === 'leading' || placement === 'trailing' || placement === 'toolbar')) {
      console.warn(`[Stack] Invalid placement for spacer: "${placement}", defaulting to "trailing"`);
      placement = 'trailing';
    }
    return /*#__PURE__*/React.createElement(StackHeaderItemSpacer, _extends({
      key: id,
      placement: placement
    }, rest));
  }
  const {
    id,
    ...rest
  } = item;
  return /*#__PURE__*/React.createElement(StackHeaderItem, _extends({
    key: id,
    itemId: id,
    placement: placement
  }, rest));
}
function parseMenuElementOptionsToNative(options) {
  const nativeOptions = Object.fromEntries(Object.entries(options).flatMap(([key, value]) => {
    const typedKey = key;
    switch (typedKey) {
      case 'icon':
        return [['icon', options.icon === undefined ? null : resolveIconAssetSources(options.icon)]];
      default:
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          throw new Error(`[RNScreens] Unexpected nested object.`);
        }
        return [[key,
        // We need to replace explicit `undefined` with `null`
        // so that we're able to read that information on the native side.
        value === undefined ? null : value]];
    }
  }));

  // passing array here -- see android implementation
  return [nativeOptions];
}
const styles = StyleSheet.create({
  config: {
    position: 'absolute',
    left: 0,
    top: 0
  }
});
export default StackHeaderConfig;
//# sourceMappingURL=StackHeaderConfig.ios.js.map