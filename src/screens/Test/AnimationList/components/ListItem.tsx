import React, {FC, memo} from 'react';
import {StyleSheet, ViewToken} from 'react-native';
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated';

type ListItemProps = {
    item: {id: number};
    viewableItems: Animated.SharedValue<ViewToken[]>;
};

const ListItem: FC<ListItemProps> = ({item, viewableItems}) => {
    const rStyle = useAnimatedStyle<any>(() => {
        const isVisible = !!viewableItems.value
            .filter((vItem) => vItem.isViewable)
            .find((vItem) => vItem.item.id === item.id);

        return {
            opacity: withTiming(isVisible ? 1 : 0),
            transform: [{scale: withTiming(isVisible ? 1 : 0.6)}],
        };
    });

    return <Animated.View style={[styles.container, rStyle]} />;
};

const styles = StyleSheet.create({
    container: {
        height: 80,
        width: '90%',
        backgroundColor: '#78CAD2',
        alignSelf: 'center',
        borderRadius: 15,
        marginTop: 20,
    },
});

export default memo(ListItem);
