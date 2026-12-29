'use client';

import { codegenNativeCommands, codegenNativeComponent } from 'react-native';

// eslint-disable-next-line @typescript-eslint/ban-types

// TODO: Type the display modes as a string union, so that codegen generates
// an enum and `SplitHost` does not need to cast `onDisplayModeWillChange`.

export const Commands = codegenNativeCommands({
  supportedCommands: ['showColumn', 'hideColumn']
});
export default codegenNativeComponent('RNSSplitHost', {});
//# sourceMappingURL=SplitHostNativeComponent.js.map