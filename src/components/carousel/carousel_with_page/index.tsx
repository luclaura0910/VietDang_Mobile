import {Colors, Radius, Spacing, WidthScreen, addOpacity} from '@/common'
import {debounce} from 'lodash'
import {Text} from 'native-base'
import React, {FC, memo, useCallback, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import Carousel from 'react-native-reanimated-carousel'
import {ICarouselProps} from '../type'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_dot_active, ic_dot_slide} from '@/assets'

const PAGE_HEIGHT = WidthScreen * 0.6

const CarouselWithPage: FC<ICarouselProps> = ({
    pagingEnabled = true,
    snapEnabled = true,
    width = WidthScreen,
    height = PAGE_HEIGHT,
    enableProgress = true,
    data,
    style,
    renderItem,
}) => {
    const [progressValue, setProgressValue] = useState(0)

    const isRenderProgress = !!progressValue && enableProgress

    const onProgressChange = (_, progress) =>
        setProgressValue(Math.round(progress + 1))

    const debounceOnChange = useCallback(debounce(onProgressChange, 100), [])

    return (
        <View>
            <Carousel
                width={width}
                height={315}
                pagingEnabled={pagingEnabled}
                snapEnabled={snapEnabled}
                data={data}
                loop={false}
                renderItem={renderItem}
                style={style}
                modeConfig={ModeConfigCarousel}
                onProgressChange={debounceOnChange}
            />
            {!!isRenderProgress && (
                <View style={styles.viewPage}>
                    {data?.map((item, index) => {
                        if (index === progressValue - 1) {
                            return (
                                <BaseIcon
                                    source={ic_dot_active}
                                    size={16}
                                    key={index}
                                />
                            )
                        }
                        return (
                            <BaseIcon
                                source={ic_dot_slide}
                                size={6}
                                key={index}
                            />
                        )
                    })}
                </View>
            )}
        </View>
    )
}

const ModeConfigCarousel = {
    parallaxScrollingOffset: 100,
    parallaxScrollingScale: 0.8,
}

const styles = StyleSheet.create({
    viewPage: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: 20,
    },
})

export default memo(CarouselWithPage)
