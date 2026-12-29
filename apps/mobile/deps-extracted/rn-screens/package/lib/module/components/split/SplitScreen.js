function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React from 'react';
import { StyleSheet } from 'react-native';
import warnOnce from 'warn-once';
import SplitScreenNativeComponent from '../../fabric/split/SplitScreenNativeComponent';
import SplitColumnMarkerContext from './SplitColumnMarkerContext';
/**
 * Reads `disableStackIntegration` once, when the column is mounted, and tells
 * a `Stack.Host` rendered as its child whether to integrate with it.
 */
function useStackIntegration(disableStackIntegration, componentName) {
  const [isStackIntegrationDisabled] = React.useState(disableStackIntegration);
  React.useEffect(() => {
    warnOnce(disableStackIntegration !== isStackIntegrationDisabled, `[RNScreens] \`disableStackIntegration\` of ${componentName} cannot be changed after the column is mounted. The change is ignored.`);
  }, [disableStackIntegration, isStackIntegrationDisabled, componentName]);
  return !isStackIntegrationDisabled;
}
function Column(props) {
  const {
    children,
    disableStackIntegration = false,
    ...restProps
  } = props;

  // The integration with a stack is configured once, when the column is
  // mounted. `Stack.Host` and `Stack.Screen` read it from the context.
  const integratesStack = useStackIntegration(disableStackIntegration, 'Split.Column');
  return /*#__PURE__*/React.createElement(SplitScreenNativeComponent, _extends({
    columnType: "column"
  }, restProps, {
    style: StyleSheet.absoluteFill
  }), /*#__PURE__*/React.createElement(SplitColumnMarkerContext.Provider, {
    value: integratesStack
  }, children));
}
function Inspector(props) {
  const {
    children,
    disableStackIntegration = false,
    ...restProps
  } = props;
  const integratesStack = useStackIntegration(disableStackIntegration, 'Split.Inspector');
  return /*#__PURE__*/React.createElement(SplitScreenNativeComponent, _extends({
    columnType: "inspector"
  }, restProps, {
    style: StyleSheet.absoluteFill
  }), /*#__PURE__*/React.createElement(SplitColumnMarkerContext.Provider, {
    value: integratesStack
  }, children));
}

// TODO: refactor to drop `Screen` suffix as the API name is really long at the moment
const SplitScreen = {
  Column,
  Inspector
};
export default SplitScreen;
//# sourceMappingURL=SplitScreen.js.map