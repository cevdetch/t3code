import React from 'react';
import type { SplitColumnProps, SplitInspectorProps } from './SplitScreen.types';
declare function Column(props: SplitColumnProps): React.JSX.Element;
declare function Inspector(props: SplitInspectorProps): React.JSX.Element;
declare const SplitScreen: {
    Column: typeof Column;
    Inspector: typeof Inspector;
};
export default SplitScreen;
//# sourceMappingURL=SplitScreen.d.ts.map