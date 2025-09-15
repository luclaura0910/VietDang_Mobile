import {Colors, Radius, Spacing} from '@/common'
import {Text} from 'native-base'
import React, {forwardRef, memo, useImperativeHandle, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import Animated, {
    Extrapolation,
    FadeInUp,
    FadeOutUp,
    Layout,
    interpolate,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated'
import {IconVector} from '../icon-vector'
import {ExpandProps} from './types'

const AnimatedIcon = Animated.createAnimatedComponent(IconVector)

const ExpandCollapseItem = (props: ExpandProps, ref?: any) => {
    const {
        children,
        containerStyle,
        renderHeader,
        title,
        defaultExpand = true,
        ...allPros
    } = props

    const [expanded, setExpanded] = useState<1 | 0>(defaultExpand ? 1 : 0)

    useImperativeHandle(ref, () => ({setExpanded}))

    const onPressExpand = () => {
        setExpanded(expanded === 0 ? 1 : 0)
    }

    const animatedStyles = useAnimatedStyle<any>(() => {
        const rotate = interpolate(expanded, [0, 1], [0, 180], {
            extrapolateLeft: Extrapolation.EXTEND,
        })

        return {
            transform: [{rotate: withTiming(`${rotate}deg`, {duration: 300})}],
        }
    })

    const renderHeaderDefault = () => {
        return (
            <>
                <Text bold>{title}</Text>
                <AnimatedIcon
                    style={animatedStyles}
                    name={'chevron-down'}
                    color={Colors.black_17}
                />
            </>
        )
    }

    return (
        <Animated.View style={[styles.container, containerStyle]}>
            <TouchableOpacity
                activeOpacity={1}
                style={styles.expander}
                onPress={onPressExpand}
                hitSlop={HIT_SLOP}
                disabled
            >
                {renderHeader
                    ? renderHeader({animatedStyles, expanded, ...allPros})
                    : renderHeaderDefault()}
            </TouchableOpacity>
            {!!expanded && (
                <Animated.View
                    entering={FadeInUp.duration(200)}
                    exiting={FadeOutUp.duration(100)}
                    layout={Layout.delay(100)}
                >
                    {children}
                </Animated.View>
            )}
        </Animated.View>
    )
}

const NUM_HIT_SLOP = 20

const HIT_SLOP = {
    top: NUM_HIT_SLOP,
    bottom: NUM_HIT_SLOP,
    left: NUM_HIT_SLOP,
    right: NUM_HIT_SLOP,
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderRadius: Radius.md,
        padding: Spacing[2],
    },
    expander: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
})

export const ExpandItem = memo(forwardRef(ExpandCollapseItem))
