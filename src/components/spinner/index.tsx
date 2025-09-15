import {Colors, Sizes} from '@/common'
import React, {FC, memo, useEffect} from 'react'
import Animated, {
    interpolate,
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated'
import {IconVector} from '../icon-vector'

const AnimatedVector = Animated.createAnimatedComponent(IconVector)

const Spinner: FC<any> = () => {
    useEffect(() => {
        animation.value = withRepeat(withTiming(350, {duration: 500}), -1)
    }, [])

    const animation = useSharedValue(0)

    const rotation = useDerivedValue(() => {
        return interpolate(animation.value, [0, 360], [0, 360])
    })

    const animatedStyles = useAnimatedStyle<any>(() => {
        return {
            transform: [{rotate: `${rotation.value}deg`}],
        }
    })

    return (
        <AnimatedVector
            size={Sizes[16]}
            color={Colors.white}
            name={'loading'}
            style={animatedStyles}
        />
    )
}

export default memo(Spinner)
