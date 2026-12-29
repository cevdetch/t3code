function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import StackHostNativeComponent from '../../../fabric/stack/StackHostNativeComponent';
import SplitColumnMarkerContext from '../../split/SplitColumnMarkerContext';
function StackHost(props) {
  const {
    children,
    ref,
    direction,
    ...restProps
  } = props;

  // RN's `direction` style sets the native View's layoutDirection, which the
  // stack's native subtree inherits. iOS needs a trait override instead.
  const directionStyle = Platform.OS === 'android' ? {
    direction
  } : undefined;
  const headlessModeEnabled = React.useContext(SplitColumnMarkerContext) && Platform.OS === 'ios';
  return /*#__PURE__*/React.createElement(StackHostNativeComponent, _extends({
    ref: ref,
    style: [styles.container, directionStyle, headlessModeEnabled && styles.headless]
  }, restProps, {
    headlessModeEnabled: headlessModeEnabled
  }), children);
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  headless: {
    display: 'contents'
  }
});
export default StackHost;
//# sourceMappingURL=StackHost.js.map