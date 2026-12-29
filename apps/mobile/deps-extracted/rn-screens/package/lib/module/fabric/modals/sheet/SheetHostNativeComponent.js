'use client';

import { codegenNativeComponent } from 'react-native';

// eslint-disable-next-line @typescript-eslint/ban-types

// Internal. Selects the UIKit `modalPresentationStyle` the host presents with.
// `FormSheet` and `PageSheet` pin it; it is not part of their public props.

export default codegenNativeComponent('RNSSheetHost', {
  interfaceOnly: true
});
//# sourceMappingURL=SheetHostNativeComponent.js.map