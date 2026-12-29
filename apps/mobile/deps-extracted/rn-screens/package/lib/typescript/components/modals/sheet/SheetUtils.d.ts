import type { SheetBackgroundEffectBlurStyle, SheetDetents, SheetPreferredCornerRadius, SheetProps } from './Sheet.types';
import type { ColorValue } from 'react-native';
export declare function resolveNativeDetents(detents?: SheetDetents): number[] | undefined;
export declare function resolveInitialDetentIndex(initialDetentIndex: SheetProps['initialDetentIndex'], detentsCount?: number): number;
export declare function resolveNativeCornerRadius(radius?: SheetPreferredCornerRadius): number | undefined;
/**
 * Resolves the JS `largestUndimmedDetentIndex` prop to a native numeric value.
 *
 * @param largestUndimmedDetent The prop value passed from the sheet component.
 * @param detentsCount Length of the `detents` array as seen from JS.
 * @returns A value to pass to the native component:
 * - `-1` (`SHEET_ALWAYS_DIMMED`),
 * - `-2` (`SHEET_NEVER_DIMMED`),
 * - a non-negative index.
 */
export declare function resolveLargestUndimmedDetentIndex(largestUndimmedDetent: SheetProps['largestUndimmedDetentIndex'], detentsCount?: number): number;
export type NativeBackgroundEffectProps = {
    backgroundEffect: 'automatic' | 'none' | 'color' | 'blur';
    backgroundEffectColor?: ColorValue;
    backgroundEffectBlurStyle?: SheetBackgroundEffectBlurStyle;
};
export declare function resolveNativeBackgroundEffect(effect: SheetProps['backgroundEffect']): NativeBackgroundEffectProps | undefined;
//# sourceMappingURL=SheetUtils.d.ts.map