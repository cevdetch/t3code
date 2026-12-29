import React from 'react';
import type { ContainedModalProviderProps } from './ContainedModal.types';
/**
 * Defines the presentation area for contained modals.
 *
 * @remarks
 * A contained modal whose `targetContainerId` equals this provider's
 * `containerId` presents within the provider's bounds, fully covering it.
 * The provider must be an ancestor of the modal in the React tree.
 *
 * Intended for region-scoped native modality; see `ContainedModalOverContent`
 * for when it is the right tool.
 *
 * @platform ios
 * @experimental
 */
export declare function ContainedModalProvider(props: ContainedModalProviderProps): React.JSX.Element;
//# sourceMappingURL=ContainedModalProvider.d.ts.map