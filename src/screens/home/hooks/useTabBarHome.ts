import {NotchTabBar} from '@/assets';
import {WidthScreen} from '@/common';
import {useMemo, useRef} from 'react';
import {Animated} from 'react-native';

export const useTabBarHome = ({state, navigation, descriptors}) => {
    const lengthOfTab = useMemo(
        () => state?.routeNames?.length || 1,
        [state?.routeNames?.length],
    );

    const value = useRef(new Animated.Value(0)).current;

    const translateX = value.interpolate({
        inputRange: [0, WidthScreen],
        outputRange: [-WidthScreen, 0],
    });

    const tabs = useMemo(() => {
        return state.routes.map((route, index) => {
            const {options} = descriptors[route.key];
            const label =
                options.tabBarIcon !== undefined
                    ? options.tabBarIcon
                    : options.tabBarLabel !== undefined
                    ? options.tabBarLabel
                    : options.title !== undefined
                    ? options.title
                    : route.name;

            const isFocused = state.index === index;

            const onPress = () => !isFocused && navigation.navigate(route.name);

            return {
                key: route.key,
                routeName: route.name,
                label,
                isFocused,
                onPress,
            };
        });
    }, [descriptors]);

    const d = useMemo(() => NotchTabBar(lengthOfTab), [lengthOfTab]);

    return {value, translateX, d, navigation, tabs, indexTab: state.index};
};

export default useTabBarHome;
