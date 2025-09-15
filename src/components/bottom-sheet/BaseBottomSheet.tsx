import {HeightScreen, dismiss} from '@/common'
import {debounce, get} from 'lodash'
import {Actionsheet, useDisclose} from 'native-base'
import React, {useCallback, useEffect, useRef, useState} from 'react'
import {Keyboard, Platform} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

const useKeyboardBottomInset = () => {
    const insets = useSafeAreaInsets()
    const [bottomInset, setBottom] = useState(0)
    const subscriptions = useRef<any>([])
    const contentRef = useRef<any>(null)
    const heightContent = useRef<number>(0)

    useEffect(() => {
        subscriptions.current = [
            Keyboard.addListener('keyboardDidHide', () => setBottom(0)),
            Keyboard.addListener('keyboardDidShow', (e: any) => {
                let heightBottom = Platform.select({
                    ios: Math.max(
                        e.startCoordinates?.height,
                        e.endCoordinates?.height,
                    ),
                    android: e.endCoordinates?.height,
                })
                const totalHeight = heightContent.current + heightBottom
                if (totalHeight > HeightScreen) {
                    heightBottom =
                        heightBottom - (totalHeight - HeightScreen) - insets.top
                }
                setBottom(heightBottom)
            }),
        ]

        return () => {
            subscriptions.current.forEach((subscription: any) => {
                subscription?.remove?.()
            })
        }
    }, [setBottom, subscriptions])

    const onLayout = useCallback(() => {
        contentRef.current.measure?.(
            (_x, _y, _w, h) => (heightContent.current = h),
        )
    }, [])

    return {bottomInset, onLayout, contentRef}
}

const BaseBottomSheet = (props) => {
    const params = get(props, 'route.params', {})

    const {
        renderContent: Content,
        propsDialog,
        propsContent,
        callbackOnClose,
        ...propsPopup
    } = params

    const debounceDismiss = useCallback(debounce(dismiss, 500), [])

    const {bottomInset, contentRef, onLayout} = useKeyboardBottomInset()

    const {isOpen, onClose} = useDisclose(true)

    const onClosePopup = () => {
        onClose?.()
        callbackOnClose?.()
        debounceDismiss?.()
    }

    return (
        <Actionsheet isOpen={isOpen} onClose={onClosePopup} {...propsDialog}>
            <Actionsheet.Content
                ref={contentRef}
                onLayout={onLayout}
                bottom={bottomInset}
                {...propsContent}
            >
                {typeof Content === 'function' ? (
                    Content({onClosePopup, ...propsPopup})
                ) : (
                    <Content onClosePopup={onClosePopup} {...propsPopup} />
                )}
            </Actionsheet.Content>
        </Actionsheet>
    )
}

export {BaseBottomSheet}
