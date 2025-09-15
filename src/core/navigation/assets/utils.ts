import {rootNavigation} from '@/common';
import {Platform} from 'react-native';

const PADDING_IMAGE_BACKGROUND = 58; // Platform.OS === 'android' ? 62 : 66;// 58

const getDefaultHeaderHeight = () => {
    let headerHeight;

    if (Platform.OS === 'ios') {
        headerHeight = 44;
    } else if (Platform.OS === 'android') {
        headerHeight = 56;
    } else {
        headerHeight = 64;
    }

    return headerHeight;
};

const goBackSafe = ({
    navigation,
    onPressLeftHeader,
}: {
    navigation?: any;
    onPressLeftHeader?: any;
    [key: string]: any;
}) => {
    const state = navigation?.getState?.() || {};
    const {routes = []} = state;
    const goBack = () => {
        if (routes.length > 1 && navigation?.canGoBack?.()) {
            navigation.goBack();
        } else {
            rootNavigation.current?.goBack?.();
        }
    };
    if (onPressLeftHeader && typeof onPressLeftHeader === 'function') {
        return onPressLeftHeader({goBack});
    }
    return goBack();
};

export default {goBackSafe, getDefaultHeaderHeight, PADDING_IMAGE_BACKGROUND};
