import React from 'react';
import type { ContainedModalProps } from './ContainedModal.types';
/**
 * The presentation style of a contained modal; selects which public component
 * the native host behaves as.
 *
 * @internal
 */
export type ContainedModalPresentationStyle = 'overContent' | 'replacingContent';
interface ContainedModalHostProps extends ContainedModalProps {
    presentationStyle: ContainedModalPresentationStyle;
}
/**
 * The shared implementation behind `ContainedModalOverContent` and
 * `ContainedModalReplacingContent`. Both render one native host; they differ
 * only in the fixed `presentationStyle` they pass.
 *
 * @internal
 */
export declare function ContainedModalHost(props: ContainedModalHostProps): React.JSX.Element;
export {};
//# sourceMappingURL=ContainedModalHost.d.ts.map