import type { ImageResolvedAssetSource } from 'react-native';
import type { HeaderBarButtonItem } from '../../types';
export interface ResolvedImageAsset extends ImageResolvedAssetSource {
}
export declare const prepareHeaderBarButtonItems: (barButtonItems: HeaderBarButtonItem[] | HeaderBarButtonItem | null | undefined, placement: "left" | "right" | "center" | "toolbar") => (import("../..").HeaderBarButtonItemSpacing | {
    searchBarPlacement: boolean;
    type: "searchBarPlacement";
    activatesSearchController?: boolean | undefined;
    customView?: boolean | undefined;
    index?: number | undefined;
    width?: number | undefined;
} | {
    searchField: boolean;
    type: "searchField";
    placeholder?: string | undefined;
    width?: number | undefined;
} | {
    mailSearchToolbar: boolean;
    filterMenu: {
        title?: string | undefined;
        items: (import("../..").HeaderBarButtonItemMenuAction | import("../..").HeaderBarButtonItemSubmenu)[];
        singleSelection?: boolean | undefined;
        displayAsPalette?: boolean | undefined;
    } | undefined;
    composeMenu: {
        title?: string | undefined;
        items: (import("../..").HeaderBarButtonItemMenuAction | import("../..").HeaderBarButtonItemSubmenu)[];
        singleSelection?: boolean | undefined;
        displayAsPalette?: boolean | undefined;
    } | undefined;
    type: "mailSearchToolbar";
    composeButtonId?: string | undefined;
    composeSystemImageName?: string | undefined;
    filterButtonId?: string | undefined;
    filterSystemImageName?: string | undefined;
    onComposePress?: (() => void) | undefined;
    onFilterPress?: (() => void) | undefined;
    onSearchTextChange?: ((text: string) => void) | undefined;
    placeholder?: string | undefined;
    searchTextChangeId?: string | undefined;
    showsSearchDismissButton?: boolean | undefined;
    useFallbackSearchField?: boolean | undefined;
    width?: number | undefined;
} | {
    buttonId: string;
    imageSource: ResolvedImageAsset | undefined;
    templateSource: ResolvedImageAsset | undefined;
    sfSymbolName: string | undefined;
    xcassetName: string | undefined;
    titleStyle: {
        color: import("react-native").ProcessedColorValue | null | undefined;
        fontFamily?: string | undefined;
        fontSize?: number | undefined;
        fontWeight?: string | undefined;
        letterSpacing?: number | undefined;
    } | undefined;
    tintColor: import("react-native").ProcessedColorValue | null | undefined;
    badge: {
        style: {
            color: import("react-native").ProcessedColorValue | null | undefined;
            backgroundColor: import("react-native").ProcessedColorValue | null | undefined;
            fontFamily?: string | undefined;
            fontSize?: number | undefined;
            fontWeight?: string | undefined;
        };
        value: string;
    } | undefined;
    type: "button";
    onPress: () => void;
    selected?: boolean | undefined;
    index?: number | undefined;
    title?: string | undefined;
    icon?: import("../../..").PlatformIconIOS | undefined;
    variant?: "plain" | "done" | "prominent" | undefined;
    glassEffect?: boolean | undefined;
    disabled?: boolean | undefined;
    width?: number | undefined;
    hidesSharedBackground?: boolean | undefined;
    sharesBackground?: boolean | undefined;
    axisBehavior?: "automatic" | "horizontalOnly" | "verticalPreferred" | undefined;
    identifier?: string | undefined;
    visibilityPriority?: import("../..").HeaderBarButtonItemVisibilityPriority | undefined;
    accessibilityLabel?: string | undefined;
    accessibilityHint?: string | undefined;
} | {
    buttonId: string;
    imageSource: ResolvedImageAsset | undefined;
    templateSource: ResolvedImageAsset | undefined;
    sfSymbolName: string | undefined;
    xcassetName: string | undefined;
    titleStyle: {
        color: import("react-native").ProcessedColorValue | null | undefined;
        fontFamily?: string | undefined;
        fontSize?: number | undefined;
        fontWeight?: string | undefined;
        letterSpacing?: number | undefined;
    } | undefined;
    tintColor: import("react-native").ProcessedColorValue | null | undefined;
    badge: {
        style: {
            color: import("react-native").ProcessedColorValue | null | undefined;
            backgroundColor: import("react-native").ProcessedColorValue | null | undefined;
            fontFamily?: string | undefined;
            fontSize?: number | undefined;
            fontWeight?: string | undefined;
        };
        value: string;
    } | undefined;
    type: "menu";
    menu: {
        title?: string | undefined;
        items: (import("../..").HeaderBarButtonItemMenuAction | import("../..").HeaderBarButtonItemSubmenu)[];
        singleSelection?: boolean | undefined;
        displayAsPalette?: boolean | undefined;
    };
    changesSelectionAsPrimaryAction?: boolean | undefined;
    index?: number | undefined;
    title?: string | undefined;
    icon?: import("../../..").PlatformIconIOS | undefined;
    variant?: "plain" | "done" | "prominent" | undefined;
    glassEffect?: boolean | undefined;
    disabled?: boolean | undefined;
    width?: number | undefined;
    hidesSharedBackground?: boolean | undefined;
    sharesBackground?: boolean | undefined;
    axisBehavior?: "automatic" | "horizontalOnly" | "verticalPreferred" | undefined;
    identifier?: string | undefined;
    visibilityPriority?: import("../..").HeaderBarButtonItemVisibilityPriority | undefined;
    accessibilityLabel?: string | undefined;
    accessibilityHint?: string | undefined;
} | {
    menu: {
        title?: string | undefined;
        items: (import("../..").HeaderBarButtonItemMenuAction | import("../..").HeaderBarButtonItemSubmenu)[];
        singleSelection?: boolean | undefined;
        displayAsPalette?: boolean | undefined;
    };
    imageSource: ResolvedImageAsset | undefined;
    templateSource: ResolvedImageAsset | undefined;
    sfSymbolName: string | undefined;
    xcassetName: string | undefined;
    titleStyle: {
        color: import("react-native").ProcessedColorValue | null | undefined;
        fontFamily?: string | undefined;
        fontSize?: number | undefined;
        fontWeight?: string | undefined;
        letterSpacing?: number | undefined;
    } | undefined;
    tintColor: import("react-native").ProcessedColorValue | null | undefined;
    badge: {
        style: {
            color: import("react-native").ProcessedColorValue | null | undefined;
            backgroundColor: import("react-native").ProcessedColorValue | null | undefined;
            fontFamily?: string | undefined;
            fontSize?: number | undefined;
            fontWeight?: string | undefined;
        };
        value: string;
    } | undefined;
    type: "button";
    onPress: () => void;
    selected?: boolean | undefined;
    index?: number | undefined;
    title?: string | undefined;
    icon?: import("../../..").PlatformIconIOS | undefined;
    variant?: "plain" | "done" | "prominent" | undefined;
    glassEffect?: boolean | undefined;
    disabled?: boolean | undefined;
    width?: number | undefined;
    hidesSharedBackground?: boolean | undefined;
    sharesBackground?: boolean | undefined;
    axisBehavior?: "automatic" | "horizontalOnly" | "verticalPreferred" | undefined;
    identifier?: string | undefined;
    visibilityPriority?: import("../..").HeaderBarButtonItemVisibilityPriority | undefined;
    accessibilityLabel?: string | undefined;
    accessibilityHint?: string | undefined;
} | {
    menu: {
        title?: string | undefined;
        items: (import("../..").HeaderBarButtonItemMenuAction | import("../..").HeaderBarButtonItemSubmenu)[];
        singleSelection?: boolean | undefined;
        displayAsPalette?: boolean | undefined;
    };
    imageSource: ResolvedImageAsset | undefined;
    templateSource: ResolvedImageAsset | undefined;
    sfSymbolName: string | undefined;
    xcassetName: string | undefined;
    titleStyle: {
        color: import("react-native").ProcessedColorValue | null | undefined;
        fontFamily?: string | undefined;
        fontSize?: number | undefined;
        fontWeight?: string | undefined;
        letterSpacing?: number | undefined;
    } | undefined;
    tintColor: import("react-native").ProcessedColorValue | null | undefined;
    badge: {
        style: {
            color: import("react-native").ProcessedColorValue | null | undefined;
            backgroundColor: import("react-native").ProcessedColorValue | null | undefined;
            fontFamily?: string | undefined;
            fontSize?: number | undefined;
            fontWeight?: string | undefined;
        };
        value: string;
    } | undefined;
    type: "menu";
    changesSelectionAsPrimaryAction?: boolean | undefined;
    index?: number | undefined;
    title?: string | undefined;
    icon?: import("../../..").PlatformIconIOS | undefined;
    variant?: "plain" | "done" | "prominent" | undefined;
    glassEffect?: boolean | undefined;
    disabled?: boolean | undefined;
    width?: number | undefined;
    hidesSharedBackground?: boolean | undefined;
    sharesBackground?: boolean | undefined;
    axisBehavior?: "automatic" | "horizontalOnly" | "verticalPreferred" | undefined;
    identifier?: string | undefined;
    visibilityPriority?: import("../..").HeaderBarButtonItemVisibilityPriority | undefined;
    accessibilityLabel?: string | undefined;
    accessibilityHint?: string | undefined;
})[] | undefined;
//# sourceMappingURL=prepareHeaderBarButtonItems.d.ts.map