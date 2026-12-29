import type { CodegenTypes as CT, HostComponent, ViewProps } from 'react-native';
import type { UnsafeMixed } from '../codegenUtils';
type GenericEmptyEvent = Readonly<{}>;
type OnDismissEventPayload = Readonly<{
    isNativeDismiss: boolean;
}>;
type ActivityMode = 'detached' | 'attached';
type StackScreenReplaceAnimation = 'push' | 'pop';
type StackScreenAnimationBezier = [number, number, number, number];
type StackScreenAnimationEasingName = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'standard' | 'standardAccelerate' | 'standardDecelerate' | 'emphasized' | 'emphasizedAccelerate' | 'emphasizedDecelerate';
type StackScreenAnimationEasing = StackScreenAnimationEasingName | StackScreenAnimationBezier;
type StackScreenAnimationLength = number | `${number}%`;
type StackScreenAnimationPresetName = 'default' | 'none' | 'fade' | 'slideFromRight' | 'slideFromLeft' | 'slideFromBottom' | 'slideFromTop' | 'fadeFromBottom' | 'fadeFromTop' | 'iosFromRight' | 'iosFromLeft';
interface StackScreenAnimationTimingOptions {
    duration?: number | undefined;
    easing?: StackScreenAnimationEasing | undefined;
}
type StackScreenAnimationPresetRef = ({
    type: 'preset';
    name: 'fadeFromBottom' | 'fadeFromTop';
    distance?: StackScreenAnimationLength | undefined;
} & StackScreenAnimationTimingOptions) | ({
    type: 'preset';
    name: 'slideFromRight' | 'slideFromLeft' | 'slideFromBottom' | 'slideFromTop' | 'fade' | 'iosFromRight' | 'iosFromLeft';
} & StackScreenAnimationTimingOptions) | {
    type: 'preset';
    name: 'default' | 'none';
};
type StackScreenAnimation = StackScreenAnimationPresetName | StackScreenAnimationPresetRef;
export interface NativeProps extends ViewProps {
    activityMode?: CT.WithDefault<ActivityMode, 'detached'>;
    screenKey: string;
    onWillAppear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onDidAppear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onWillDisappear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onDidDisappear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onDismiss?: CT.DirectEventHandler<OnDismissEventPayload> | undefined;
    onNativeDismissPrevented?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    preventNativeDismiss?: CT.WithDefault<boolean, false>;
    animation?: UnsafeMixed<StackScreenAnimation> | undefined;
    replaceAnimation?: CT.WithDefault<StackScreenReplaceAnimation, 'pop'>;
    animatesPush?: CT.WithDefault<boolean, true>;
    reportsFrameToShadowTree?: CT.WithDefault<boolean, false>;
}
declare const _default: HostComponent<NativeProps>;
export default _default;
//# sourceMappingURL=StackScreenNativeComponent.d.ts.map