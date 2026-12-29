import React from 'react';
import { type NativeSyntheticEvent } from 'react-native';
import type { NativeProps as TabsScreenAndroidNativeComponentProps } from '../../../fabric/tabs/TabsScreenAndroidNativeComponent';
import type { NativeProps as TabsScreenIOSNativeComponentProps } from '../../../fabric/tabs/TabsScreenIOSNativeComponent';
import type { EmptyEventPayload, NativeEventHandler } from '../../shared/types';
type TabsScreenPlatformNativeComponentProps = TabsScreenAndroidNativeComponentProps | TabsScreenIOSNativeComponentProps;
interface TabsScreenConfig<T> {
    componentNodeRef: React.RefObject<React.Component<T> | null>;
    onDidAppear?: NativeEventHandler<EmptyEventPayload> | undefined;
    onDidDisappear?: NativeEventHandler<EmptyEventPayload> | undefined;
    onWillAppear?: NativeEventHandler<EmptyEventPayload> | undefined;
    onWillDisappear?: NativeEventHandler<EmptyEventPayload> | undefined;
    screenKey: string;
}
export declare function useTabsScreen<T extends TabsScreenPlatformNativeComponentProps>({ componentNodeRef, onDidAppear, onDidDisappear, onWillAppear, onWillDisappear, screenKey, }: TabsScreenConfig<T>): {
    componentNodeRef: React.RefObject<React.Component<T, {}, any> | null>;
    lifecycleCallbacks: {
        onWillAppear: (event: NativeSyntheticEvent<EmptyEventPayload>) => void;
        onDidAppear: (event: NativeSyntheticEvent<EmptyEventPayload>) => void;
        onWillDisappear: (event: NativeSyntheticEvent<EmptyEventPayload>) => void;
        onDidDisappear: (event: NativeSyntheticEvent<EmptyEventPayload>) => void;
    };
};
export {};
//# sourceMappingURL=useTabsScreen.d.ts.map