import {Colors, Spacing, WidthScreen} from '@/common'
import {IconVector} from '@/components'
import {Input} from 'native-base'
import React, {memo, useRef, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import Animated, {
    Easing,
    Extrapolation,
    interpolate,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated'

const NavigationSearchBar = ({onChangeText, textValue}) => {
    const [isShow, setIsShow] = useState(false)
    const inputRef = useRef<any>(null)

    const onPressShowInput = () => {
        setIsShow(true)
        setTimeout(() => inputRef?.current?.focus?.(), 0)
    }

    const onBlur = () => {
        setIsShow(false)
    }

    const widthView = useAnimatedStyle(() => {
        const widthAnimated = interpolate(
            isShow ? 1 : 0,
            [0, 1],
            [30, WidthScreen - 70],
            {extrapolateRight: Extrapolation.CLAMP},
        )

        return {
            width: withTiming(widthAnimated, {
                duration: isShow ? 300 : 100,
                easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            }),
        }
    })

    return (
        <Animated.View style={[styles.container, widthView]}>
            {isShow ? (
                <Input
                    ref={inputRef}
                    onBlur={onBlur}
                    defaultValue={textValue}
                    onChangeText={onChangeText}
                    background={Colors.gray[100]}
                />
            ) : (
                <TouchableOpacity onPress={onPressShowInput}>
                    <IconVector
                        name="search"
                        type="FontAwesome"
                        size={30}
                        color={Colors.primary[400]}
                    />
                </TouchableOpacity>
            )}
        </Animated.View>
    )
}

export default memo<any>(NavigationSearchBar)

const styles = StyleSheet.create({
    container: {
        marginRight: Spacing[2],
    },
})
