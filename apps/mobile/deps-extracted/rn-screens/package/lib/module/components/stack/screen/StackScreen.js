import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import StackScreenNativeComponent from '../../../fabric/stack/StackScreenNativeComponent';
import { useRenderDebugInfo } from '../../../private';
import SplitColumnMarkerContext from '../../split/SplitColumnMarkerContext';
function StackScreen({
  children,
  // Control
  activityMode,
  screenKey,
  // Events
  onWillAppear,
  onWillDisappear,
  onDidAppear,
  onDidDisappear,
  onDismiss,
  onNativeDismiss,
  onNativeDismissPrevented,
  // Configuration
  preventNativeDismiss,
  animation,
  replaceAnimation,
  animatesPush
}) {
  const onDismissWrapper = React.useCallback(event => {
    if (event.nativeEvent.isNativeDismiss) {
      onNativeDismiss?.(screenKey);
    } else {
      onDismiss?.(screenKey);
    }
  }, [onDismiss, onNativeDismiss, screenKey]);
  const componentRef = useRenderDebugInfo(React.useMemo(() => `StackScreen (${screenKey})`, [screenKey]));
  const isSplitColumnContent = React.useContext(SplitColumnMarkerContext) && Platform.OS === 'ios';
  return /*#__PURE__*/React.createElement(StackScreenNativeComponent
  // @ts-ignore - debug only
  , {
    ref: componentRef,
    style: StyleSheet.absoluteFill
    // Control
    ,
    activityMode: activityMode,
    screenKey: screenKey
    // Events
    ,
    onWillAppear: onWillAppear,
    onDidAppear: onDidAppear,
    onWillDisappear: onWillDisappear,
    onDidDisappear: onDidDisappear,
    onDismiss: onDismissWrapper,
    onNativeDismissPrevented: onNativeDismissPrevented
    // Configuration
    ,
    preventNativeDismiss: preventNativeDismiss,
    animation: animation,
    replaceAnimation: replaceAnimation,
    animatesPush: animatesPush,
    reportsFrameToShadowTree: isSplitColumnContent
  }, /*#__PURE__*/React.createElement(SplitColumnMarkerContext.Provider, {
    value: false
  }, children));
}
export default StackScreen;
//# sourceMappingURL=StackScreen.js.map