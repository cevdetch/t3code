import type { CodegenTypes as CT, HostComponent, ViewProps } from 'react-native';
type GenericEmptyEvent = Readonly<{}>;
interface NativeProps extends ViewProps {
    isOpen?: CT.WithDefault<boolean, false>;
    targetContainerId?: CT.WithDefault<string, ''>;
    presentationStyle?: CT.WithDefault<'overContent' | 'replacingContent', 'overContent'>;
    onPresentationRejected?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onWillAppear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onDidAppear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onWillDisappear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
    onDidDisappear?: CT.DirectEventHandler<GenericEmptyEvent> | undefined;
}
declare const _default: HostComponent<NativeProps>;
export default _default;
//# sourceMappingURL=ContainedModalHostNativeComponent.d.ts.map