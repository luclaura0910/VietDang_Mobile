import {ReactNode} from 'react';
import {ViewStyle} from 'react-native';

export type ExpandProps = {
    children: ReactNode;
    containerStyle?: ViewStyle | ViewStyle[];
    renderHeader?: (_props: IRenderHeaderExpand) => any;
    title?: string;
    defaultExpand?: boolean;
};

export type RefExpand = {
    setExpanded?: (_expanded: boolean) => void;
};

export interface IRenderHeaderExpand {
    animatedStyles?: any;
    expanded?: 1 | 0;
    [key: string]: any;
}
