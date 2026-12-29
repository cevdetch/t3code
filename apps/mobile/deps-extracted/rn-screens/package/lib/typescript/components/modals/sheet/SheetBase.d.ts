import React from 'react';
import type { SheetProps } from './Sheet.types';
/**
 * UIKit `modalPresentationStyle` the sheet host presents with. Pinned by each
 * public sheet component; never exposed on their props.
 */
export type SheetPresentationStyle = 'formSheet' | 'pageSheet';
export interface SheetBaseProps extends SheetProps {
    presentationStyle: SheetPresentationStyle;
}
/**
 * Shared implementation of the sheet modals (`FormSheet`, `PageSheet`), backed
 * by `UISheetPresentationController` on iOS and `BottomSheetDialog` on Android.
 * Resolves the public props to their native representation and mounts the
 * shared native host.
 */
export declare function SheetBase(props: SheetBaseProps): React.JSX.Element;
//# sourceMappingURL=SheetBase.d.ts.map