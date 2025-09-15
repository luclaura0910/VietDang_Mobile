import React, {FC, memo} from 'react';
import Carousel from 'react-native-reanimated-carousel';
import {ICarouselProps} from '../type';
import {StyleSheet} from 'react-native';

const CarouselAlignLeft: FC<ICarouselProps> = ({
    renderItem,
    autoPlay,
    data,
    enableProgress,
    autoPlayInterval,
    height,
    width,
}) => {
    return (
        <Carousel
            vertical={false}
            height={height}
            width={width}
            style={styles.container}
            loop={false}
            autoPlay={autoPlay}
            autoPlayInterval={autoPlayInterval}
            data={data}
            pagingEnabled={enableProgress}
            renderItem={renderItem}
        />
    );
};

const styles = StyleSheet.create({
    container: {minHeight: 100},
});

export default memo(CarouselAlignLeft);
