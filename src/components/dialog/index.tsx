import {Spacing, dismiss} from '@/common'
import {debounce, get} from 'lodash'
import {View} from 'native-base'
import React, {useCallback, useState} from 'react'
import {Pressable, StyleSheet} from 'react-native'
import Animated, {SlideInDown, SlideOutDown} from 'react-native-reanimated'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

const BaseDialog = (props) => {
    const params = get(props, 'route.params', {})

    const [isShow, setIsShow] = useState(true)

    const {bottom, top} = useSafeAreaInsets()

    const {
        renderContent: Content,
        closeOnOverlayClick = true,
        ...propsPopup
    } = params

    const debounceDismiss = useCallback(debounce(dismiss, 100), [])

    const onClosePopup = () => {
        setIsShow(false)
        debounceDismiss?.()
    }

    return (
        <View
            style={[styles.container, {paddingTop: top, paddingBottom: bottom}]}
        >
            <Pressable
                onPress={closeOnOverlayClick ? onClosePopup : () => {}}
                style={styles.pressable}
            />
            {isShow && (
                <Animated.View
                    entering={SlideInDown}
                    exiting={SlideOutDown}
                    style={styles.contentView}
                >
                    {typeof Content === 'function' ? (
                        Content({onClosePopup, ...propsPopup})
                    ) : (
                        <Content onClosePopup={onClosePopup} {...propsPopup} />
                    )}
                </Animated.View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing[2],
    },
    pressable: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    contentView: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: Spacing[2],
    },
})

export {BaseDialog}
