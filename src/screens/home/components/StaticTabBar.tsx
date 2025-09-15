import {WidthScreen} from '@/common';
import React, {FC, Fragment, useEffect, useRef} from 'react';
import {
    Animated,
    StyleSheet,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

interface Tab {
    key: string;
    routeName: string;
    label: any;
    isFocused: boolean;
    onPress: any;
    name: string;
}

interface StaticTabBarProps {
    tabs: Tab[];
    indexTab?: number;
    value: Animated.Value;
}

const StaticTabBar: FC<StaticTabBarProps> = ({tabs, indexTab, value}) => {
    const values = useRef<any>(
        tabs.map((_, index) => new Animated.Value(index === 0 ? 1 : 0)),
    );

    useEffect(() => {
        onPress(indexTab || 0);
    }, [indexTab]);

    const onPress = (index: number) => {
        tabs[index].onPress?.();
    };

    return (
        <View style={styles.container}>
            {tabs.map((item, key) => {
                const tabWidth = WidthScreen / tabs.length;
                const cursor = tabWidth * key;
                const opacity = value.interpolate({
                    inputRange: [cursor - tabWidth, cursor, cursor + tabWidth],
                    outputRange: [1, 0, 1],
                    extrapolate: 'clamp',
                });
                const translateY = values.current[key].interpolate({
                    inputRange: [0, 1],
                    outputRange: [64, 0],
                    extrapolate: 'clamp',
                });
                const opacity1 = values.current[key].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 1],
                    extrapolate: 'clamp',
                });
                return (
                    <Fragment key={`tab_${key}`}>
                        <TouchableWithoutFeedback onPress={() => onPress(key)}>
                            <Animated.View style={[styles.tab, {opacity}]}>
                                {item.label?.({focused: item.isFocused})}
                            </Animated.View>
                        </TouchableWithoutFeedback>
                        <Animated.View
                            style={[
                                styles.viewLabel,
                                {
                                    left: tabWidth * key,
                                    width: tabWidth,
                                    opacity: opacity1,
                                    transform: [{translateY}],
                                },
                            ]}
                        >
                            {item.label?.({focused: item.isFocused})}
                        </Animated.View>
                    </Fragment>
                );
            })}
        </View>
    );
};

export default StaticTabBar;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    tab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 64,
    },
    viewLabel: {
        position: 'absolute',
        top: -8,
        height: 64,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
