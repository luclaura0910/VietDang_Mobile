import {Colors, WidthScreen} from '@/common';
import React, {FC, memo} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {ICarouselProps} from '../type';

const PAGE_HEIGHT = WidthScreen * 0.6;

const CarouselParallaxHorizontal: FC<ICarouselProps> = ({
    autoPlay = true,
    pagingEnabled = true,
    snapEnabled = true,
    loop = true,
    width = WidthScreen,
    height = PAGE_HEIGHT,
    autoPlayInterval = 1500,
    enableProgress = true,
    data,
    color = '#5C6265',
    style,
    renderItem,
}) => {
    const progressValue = useSharedValue<number>(0);

    const isRenderProgress = !!progressValue && enableProgress;

    const onProgressChange = (_, test) => (progressValue.value = test);

    return (
        <View style={styles.alignItemsCenter}>
            <Carousel
                vertical={false}
                width={width}
                height={height}
                loop={loop}
                pagingEnabled={pagingEnabled}
                snapEnabled={snapEnabled}
                autoPlay={autoPlay}
                autoPlayInterval={autoPlayInterval}
                mode={'parallax'}
                data={data}
                renderItem={renderItem}
                style={style}
                modeConfig={ModeConfigCarousel}
                onProgressChange={onProgressChange}
            />
            {!!isRenderProgress && (
                <View style={[{width: width * 0.5}, styles.viewPage]}>
                    {data.map((_, index) => {
                        return (
                            <PaginationItem
                                backgroundColor={color}
                                animValue={progressValue}
                                index={index}
                                key={index}
                                length={data.length}
                            />
                        );
                    })}
                </View>
            )}
        </View>
    );
};

const PaginationItem: FC<{
    index: number;
    backgroundColor: string;
    length: number;
    animValue: Animated.SharedValue<number>;
}> = (props) => {
    const {animValue, index, length, backgroundColor} = props;
    const width = 10;

    const animStyle = useAnimatedStyle<any>(() => {
        let inputRange = [index - 1, index, index + 1];
        let outputRange = [-width, 0, width];

        if (index === 0 && animValue?.value > length - 1) {
            inputRange = [length - 1, length, length + 1];
            outputRange = [-width, 0, width];
        }

        return {
            transform: [
                {
                    translateX: interpolate(
                        animValue?.value,
                        inputRange,
                        outputRange,
                        Extrapolate.CLAMP,
                    ),
                },
            ],
        };
    }, [animValue, index, length]);

    return (
        <View
            style={[
                styles.container,
                {width, height: width / 2, borderRadius: width / 2},
            ]}
        >
            <Animated.View
                style={[
                    {
                        borderRadius: width / 2,
                        backgroundColor,
                    },
                    styles.flex1,
                    animStyle,
                ]}
            />
        </View>
    );
};

const ModeConfigCarousel = {
    parallaxScrollingOffset: 100,
    parallaxScrollingScale: 0.8,
};

const styles = StyleSheet.create({
    flex1: {flex: 1},
    container: {
        backgroundColor: Colors.gray[400],
        overflow: 'hidden',
    },
    alignItemsCenter: {
        alignItems: 'center',
    },
    viewPage: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
    },
});

export default memo(CarouselParallaxHorizontal);
