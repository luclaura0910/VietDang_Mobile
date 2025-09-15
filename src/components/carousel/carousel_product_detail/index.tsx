import {Colors, Radius, Spacing, WidthScreen, addOpacity} from '@/common';
import {debounce} from 'lodash';
import {Text} from 'native-base';
import React, {FC, memo, useCallback, useState} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import {ICarouselProps} from '../type';
import { Pagination } from './pagination';
import { useSharedValue } from 'react-native-reanimated';
import BaseIcon from '@/components/baseIcon/BaseIcon';
import { ic_dot_active, ic_dot_slide } from '@/assets';

const PAGE_HEIGHT = WidthScreen * 0.6;

const ProductImagesCarousel: FC<ICarouselProps> = ({
    pagingEnabled = true,
    snapEnabled = true,
    width = WidthScreen,
    height = PAGE_HEIGHT,
    enableProgress = true,
    data,
    style,
    renderItem,
}) => {
    const [progressValue, setProgressValue] = useState(0);

    const ref = React.useRef<ICarouselInstance>(null);
    const scrollX = React.useRef(new Animated.Value(0)).current;

    const isRenderProgress = !!progressValue && enableProgress;

    const onProgressChange = (_, progress) => {
        setProgressValue(Math.round(progress + 1));
    }

    const debounceOnChange = useCallback(debounce(onProgressChange, 0), []);

    const progress = useSharedValue<number>(0);

    return (
        <View style={{flex:1}}>
            <Carousel
                ref={ref}
                width={width}
                height={PAGE_HEIGHT}
                pagingEnabled={pagingEnabled}
                snapEnabled={snapEnabled}
                data={data}
                loop={false}
                renderItem={renderItem}
                style={[style, {elevation: 3, shadowColor: '#000', shadowOffset: {width: 0, height: 0.5}, shadowOpacity: 0.1, shadowRadius: 4}]}
                modeConfig={ModeConfigCarousel}
                onProgressChange={debounceOnChange}
                onSnapToItem={(item) => {
                    progress.value = item;
                }}
            />
            <View style={{flex: 1, flexDirection: 'row', alignItems: 'center', alignSelf: 'center'}}>
                {data?.map((item, index) => {
                    if (index === progressValue - 1) {
                        return (
                            <BaseIcon style={[styles.dotMargin, styles.activeDotStyle]}
                                source={ic_dot_active}
                                size={16}
                                key={index}
                            />
                        )
                    }
                    return (
                        <BaseIcon
                            style={[styles.dotMargin, styles.dotStyle]}
                            source={ic_dot_slide}
                            size={6}
                            key={index}
                        />
                    )
                })}
            </View>

            {/* <Pagination.VD progress={progress} data={data ?? []}
                activeDotStyle={{backgroundColor: '#F68B1E', width: 10, height: 10, borderRadius: 5}} 
                dotStyle={{ backgroundColor: '#A7A7A7' ,width: 10, height: 10, borderRadius: 5}} 
                containerStyle={{ gap: 10}}/> */}
                {/* <Pagination.SlidingBorder data={data} scrollX={scrollX} dotSize={24}
            borderPadding={-5}/> */}
        </View>
    );
};

const ModeConfigCarousel = {
    parallaxScrollingOffset: 100,
    parallaxScrollingScale: 0.8,
};

const styles = StyleSheet.create({
    viewPage: {
        position: 'absolute',
        bottom: 5,
        left: 5,
        paddingHorizontal: Spacing[2],
        borderRadius: Radius.full,
        backgroundColor: addOpacity(Colors.black, 0.2),
    },
    dotMargin: {
        marginHorizontal: 3,
    },
    dotStyle: {
        width: 6, 
        height: 6,
    },
    activeDotStyle: {
        width: 16,
        height: 16,
    },
});

export default memo(ProductImagesCarousel);
