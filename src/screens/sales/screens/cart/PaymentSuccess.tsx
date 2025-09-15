import {INavigatorProps} from '@/types'
import {FC, memo, useEffect} from 'react'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import {StyleSheet, View, Text, BackHandler} from 'react-native'
import {
    backToTop,
    Colors,
    formatCurrency,
    rootNavigation,
    startFeature,
} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {image_congrats} from '@/assets'
import {BaseImage} from '@/components'
import {useTranslation} from 'react-i18next'
import {StackActions} from '@react-navigation/native'
import {useNavigation} from '@react-navigation/native'
import {CommonActions} from '@react-navigation/native'
import {useDispatch} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks'

const PaymentSuccess: FC<INavigatorProps> = ({navigator, params}) => {
    const navigation = useNavigation()
    const dispatch = useDispatch()
    const safeAreaInsets = useSafeAreaInsets()
    const hasPrice = params.unitHasPrice || false
    const isBuyNow = params.isBuyNow || false

    const order = params.order || null
    const responseCreatedOrder = params.response || null

    const onViewDetail = () => {
        if (isBuyNow) {
            backToTop()
            startFeature({
                feature: 'OrdersTab',
            })
        } else {
            backToTop()
            startFeature({
                feature: 'ListOrderSale',
                params: {
                    showButtonBack: true,
                },
            })
        }
    }

    const goToDraft = () => {
        backToTop()
        dispatch(saleDraftOrderActions.resetCart())
        startFeature({
            feature: 'SaleDraftOrder',
            params: {
                shouldBackToRoot: true,
                title: 'Soạn hộ đơn hàng',
            },
        })
    }

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => {
                backToTop()
                return true // Prevents default back action
            },
        )

        return () => backHandler.remove() // Cleanup on unmount
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {/* {hasPrice ? 'Đơn hàng đã đặt thành công': 'Yêu cầu báo giá thành công'} */}
                {isBuyNow
                    ? 'Đặt hàng thành công'
                    : 'Đặt hộ đơn hàng thành công'}
            </Text>
            <BaseImage
                source={image_congrats}
                style={{width: 300, height: 300}}
                resizeMode="cover"
            />
            {/* <Text style={styles.subTitle}>Đặt hộ đơn hàng thành công</Text> */}

            <BaseTouchable style={{marginTop: 16}} onPress={onViewDetail}>
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: '500',
                        color: Colors.orange,
                    }}
                >
                    Xem chi tiết đơn hàng
                </Text>
            </BaseTouchable>

            {!isBuyNow && (
                <BaseTouchable
                    style={[
                        styles.confirmButton,
                        {bottom: safeAreaInsets.bottom + 54},
                    ]}
                    onPress={() => {
                        goToDraft()
                    }}
                >
                    <Text style={styles.confirmText}>
                        Tiếp tục soạn hộ đơn hàng
                    </Text>
                </BaseTouchable>
            )}

            <BaseTouchable
                style={[
                    styles.homeButton,
                    {bottom: safeAreaInsets.bottom + 12},
                ]}
                onPress={() => {
                    backToTop()
                }}
            >
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: '500',
                        color: Colors.text3,
                    }}
                >
                    Về trang chủ
                </Text>
            </BaseTouchable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.backgroundColor2,
    },
    homeButton: {
        position: 'absolute',
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmButton: {
        position: 'absolute',
        left: 12,
        right: 12,
        height: 50,
        borderRadius: 12,
        backgroundColor: Colors.orange,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmText: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.white,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        color: Colors.text3,
    },
    subTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
    },
})

export default memo(PaymentSuccess)
