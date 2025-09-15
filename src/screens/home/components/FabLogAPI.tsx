import {HeightScreen, WidthScreen, startFeature} from '@/common'
import {IconVector} from '@/components'
import React, {FC, memo} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {PanGestureHandler} from 'react-native-gesture-handler'
import Animated, {
    useAnimatedGestureHandler,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated'

const DEFAULT_RIGHT = (WidthScreen * 80) / 100
const DEFAULT_LEFT = (WidthScreen * 5) / 100
const DEFAULT_TOP = (HeightScreen * 60) / 100

const FabLogAPI: FC<any> = () => {
    const onPressGotoScreenApi = () => {
        startFeature({feature: 'LogApi'})
    }

    const x = useSharedValue(DEFAULT_RIGHT)
    const y = useSharedValue(DEFAULT_TOP)

    const gestureHandler = useAnimatedGestureHandler({
        onStart: (_, ctx: any) => {
            ctx.startX = x.value
            ctx.startY = y.value
        },
        onActive: (event, ctx) => {
            x.value = ctx.startX + event.translationX
            y.value = ctx.startY + event.translationY
        },
        onEnd: () => {
            const isRight = x.value > WidthScreen / 2
            x.value = withSpring(isRight ? DEFAULT_RIGHT : DEFAULT_LEFT)
        },
    })

    const animatedStyle = useAnimatedStyle<any>(() => {
        return {
            transform: [{translateX: x.value}, {translateY: y.value}],
        }
    })

    return (
        <PanGestureHandler onGestureEvent={gestureHandler}>
            <Animated.View style={[styles.container, animatedStyle]}>
                <TouchableOpacity
                    style={styles.viewButton}
                    onPress={onPressGotoScreenApi}
                >
                    <IconVector name="api" size={20} color={'white'} />
                </TouchableOpacity>
            </Animated.View>
        </PanGestureHandler>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        zIndex: 9999,
    },
    viewButton: {
        width: 50,
        height: 50,
        backgroundColor: 'gray',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(FabLogAPI)
