import {INavigatorProps} from '@/types'
import {FC, memo} from 'react'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import {StyleSheet, View, Text} from 'react-native'
import Header from '../setting/components/Header'
import {Colors, formatCurrency, rootNavigation, startFeature} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {image_congrats} from '@/assets'
import {BaseImage} from '@/components'
import {useTranslation} from 'react-i18next'

const PaymentSuccess: FC<INavigatorProps> = ({navigator, params}) => {
    const safeAreaInsets = useSafeAreaInsets()
    const hasPrice = params.unitHasPrice || false

    const orderId = params.orderId || 0
    const documentId = params.documentId || 0

    const onViewDetail = () => {
        if (hasPrice) {
            // startFeature({
            //     feature: 'OrderDetail',
            //     params: {
            //         screen: 'OrderItemDetailScreen',
            //         orderId: orderId,
            //         shouldBackToRoot: true,
            //     },
            // })
            startFeature({
                feature: 'OrdersTab',
            })
        }
        // else {
        //     startFeature({
        //         feature: 'OrderDetail',
        //         params: {
        //             screen: 'OrderItemDetailScreen',
        //             idDocument: documentId,
        //             shouldBackToRoot: true,
        //         },
        //     })
        // }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {hasPrice
                    ? 'Đơn hàng đã đặt thành công'
                    : 'Yêu cầu báo giá thành công'}
            </Text>
            <BaseImage
                source={image_congrats}
                style={{width: 300, height: 300}}
                resizeMode="cover"
            />
            <Text style={styles.subTitle}>
                Cảm ơn bạn mua hàng với chúng tôi
            </Text>

            {hasPrice && (
                <BaseTouchable style={{marginTop: 24}} onPress={onViewDetail}>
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
            )}

            <BaseTouchable
                style={[
                    styles.confirmButton,
                    {bottom: safeAreaInsets.bottom + 24},
                ]}
                onPress={() => {
                    // navigator.popToTop()
                    rootNavigation.current?.goBack?.()
                }}
            >
                <Text style={styles.confirmText}>Tiếp tục mua sắm</Text>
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
