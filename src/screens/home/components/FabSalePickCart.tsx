import {icCartPlus, icShopping} from '@/assets'
import {Colors, HeightScreen, WidthScreen, startFeature} from '@/common'
import {IconVector} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {useAnalytic} from '@/core/analytic'
import {saleDraftOrderActions} from '@/ducks'
import React, {FC, memo} from 'react'
import {StyleSheet, TouchableOpacity, View, Text} from 'react-native'
import {PanGestureHandler} from 'react-native-gesture-handler'
import Animated, {
    useAnimatedGestureHandler,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated'
import {useDispatch} from 'react-redux'

const DEFAULT_RIGHT = (WidthScreen * 80) / 100
const DEFAULT_LEFT = (WidthScreen * 5) / 100
const DEFAULT_TOP = (HeightScreen * 60) / 100

const FabSalePickCart: FC<any> = () => {
    const analytic = useAnalytic()
    const dispatch = useDispatch()
    // const onPressGotoScreenApi = () => startFeature({feature: 'LogApi'})
    const onPress = () => {
        analytic.logEvent('click_create_order')
        dispatch(saleDraftOrderActions.resetCart())
        startFeature({
            feature: 'SaleDraftOrder',
            params: {title: 'Soạn hộ đơn hàng'},
        })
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
                    onPress={onPress}
                    activeOpacity={0.9}
                >
                    {/* <IconVector name="api" size={20} color={'white'} /> */}
                    <View
                        style={{
                            width: '100%',
                            height: '100%',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor: Colors.orange,
                            borderRadius: 25,
                        }}
                    >
                        <BaseIcon
                            source={icCartPlus}
                            size={16}
                            tintColor={Colors.white}
                        />
                        <Text
                            style={{
                                fontSize: 10,
                                fontWeight: '400',
                                color: Colors.white,
                                paddingBottom: 4,
                            }}
                        >
                            Soạn hộ
                        </Text>
                    </View>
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
        backgroundColor: 'white',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'visible',
        elevation: 1,
        shadowColor: Colors.orange,
        shadowRadius: 10,
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 0},
    },
})

export default memo(FabSalePickCart)
