import {lottieOrderSuccess} from '@/assets'
import {
    Colors,
    Radius,
    Spacing,
    dismissAll,
    showPopup,
    showToast,
    startFeature,
} from '@/common'
import {IconVector, InfoItem, InputOutline} from '@/components'
import {ProductTypeCode} from '@/core'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {format} from 'date-fns'
import AnimatedLottieView from 'lottie-react-native'
import {
    Button,
    HStack,
    KeyboardAvoidingView,
    ScrollView,
    Text,
} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo} from 'react'
import {useTranslation} from '@/core'
import {StyleSheet, View} from 'react-native'
import {CartItem, SummaryTotal} from './components'
import {CONFIG_TABLE_USER, getAllCartFromBE} from './helper'
import {useCheckout} from './hooks'
import {ICardView} from './types'
import {Controller} from 'react-hook-form'
import Header from '../setting/components/Header'
import PaymentSuccess from './PaymentSuccess'

const {HAS_UNIT_PRICE} = ProductTypeCode

const PaymentCheckout: FC<INavigatorProps> = ({navigator, params}) => {
    const {dataUser} = params
    const {listCart, totalAmount, onCheckout, handleSubmit, control} =
        useCheckout(dataUser)
    const {t} = useTranslation()

    const isHavePrice = useMemo(
        () => listCart?.[0]?.productTypeCode === HAS_UNIT_PRICE,
        [listCart?.[0]?.productTypeCode],
    )

    useEffect(() => {
        navigator?.setOptions({
            title: isHavePrice ? t('payment.title') : t('payment.checkInfo'),
        })
    }, [isHavePrice])

    const popScreen = (number = 1) => {
        navigator?.popN(number)
    }

    const onPressCheckout = ({internalNote}) => {
        onCheckout({internalNote: dataUser?.orderNotes || ''})
            .then(({response}: any) => {
                getAllCartFromBE()
                const {id, buyerName, orders} = response || {}
                // showPopup({
                //     closeOnOverlayClick: false,
                //     renderContent: () => (
                //         <SuccessCheckout
                //             orderId={id || orders?.[0]?.id || 0}
                //             orderDate={format(new Date(), 'dd/MM/yyyy')}
                //             userOrder={
                //                 buyerName || orders?.[0]?.buyerName || ''
                //             }
                //             onPressCart={onPressCart}
                //             onPressHome={onPressHome}
                //             isHavePrice={isHavePrice}
                //         />
                //     ),
                // })
                navigator.push({
                    screen: PaymentSuccess,
                    options: {
                        title: 'Thanh toán thành công',
                        headerShown: false,
                        gestureEnabled: false,
                    },
                    params: {
                        unitHasPrice: false,
                        orderId: id || orders?.[0]?.id || 0,
                    },
                })
            })
            .catch(({error_message}) => {
                showToast({
                    status: 'error',
                    description: error_message || t('payment.paymentError'),
                })
            })
    }

    const onPressCart = () => {
        dismissAll?.()
        startFeature({feature: 'Cart'})
    }

    const onPressHome = () => {
        dismissAll?.()
    }

    const onPressEditCartSelected = () => popScreen(2)

    const onPressEditInfo = () => popScreen(1)

    const keyExtractor = useCallback((_, index) => `Cart_Checkout_${index}`, [])

    const renderItem = useCallback(({item}) => {
        return <CartItem cartItem={item} />
    }, [])

    const renderDescriptionRow = (title, value, titleStyle, valueStyle) => {
        return (
            <View style={styles.descRowItem}>
                <Text style={titleStyle}>{title}</Text>
                <Text style={valueStyle}>{value}</Text>
            </View>
        )
    }

    const renderOrderDescription = () => {
        return (
            <View style={[styles.descriptionContainer]}>
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Thông tin nhận hàng
                    </Text>
                    {renderDescriptionRow(
                        'Người mua',
                        `${dataUser?.name}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Số điện thoại',
                        `${dataUser?.buyerPhoneNumber}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Địa chỉ giao hàng',
                        `${dataUser?.deliveryAddress}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Lấy hoá đơn',
                        `${dataUser?.billing === true ? 'Có' : 'Không'}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Ghi chú',
                        `${dataUser?.orderNotes || 'Không có ghi chú'}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                </View>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView style={styles.container}>
                <Header
                    title="Xác nhận thông tin"
                    onPressGoBack={() => navigator.pop()}
                />
                <ScrollView style={styles.scrollView} bounces={false}>
                    {/* <CardView
                    title={t('payment.listProduct')}
                    onPressEdit={onPressEditCartSelected}
                > */}
                    <View
                        style={[
                            styles.minHeight,
                            {marginHorizontal: Spacing[2]},
                        ]}
                    >
                        <FlashList
                            bounces={false}
                            data={listCart}
                            renderItem={renderItem}
                            keyExtractor={keyExtractor}
                            estimatedItemSize={50}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                    {/* </CardView> */}
                    {/* <CardView
                    title={t('payment.deliveryInfo')}
                    onPressEdit={onPressEditInfo}
                >
                    {Object.keys(dataUser).map((key) => {
                        if (!CONFIG_TABLE_USER()[key]) return null
                        return (
                            <InfoItem
                                key={key}
                                title={CONFIG_TABLE_USER()[key]}
                                value={dataUser[key]}
                            />
                        )
                    })}
                </CardView> */}
                    {/* <Controller
                    control={control}
                    render={({field: {onChange, value}}) => (
                        <InputOutline
                            multiline
                            style={styles.textNote}
                            onChangeText={onChange}
                            value={value}
                            placeholder={t('sampleCart.note')}
                        />
                    )}
                    name="internalNote"
                /> */}
                    {renderOrderDescription()}
                </ScrollView>
                {/* <SummaryTotal
                style={styles.summaryTotal}
                titleButton={
                    isHavePrice
                        ? t('payment.order')
                        : t('product.requestReportPrice')
                }
                showTotalAmount={isHavePrice}
                totalAmount={totalAmount}
                onPress={handleSubmit(onPressCheckout)}
            /> */}
            </KeyboardAvoidingView>
            <View
                style={{
                    backgroundColor: Colors.white,
                    borderTopColor: Colors.backgroundColor2,
                    borderTopWidth: 1,
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                }}
            >
                <Button
                    style={styles.viewBottom}
                    onPress={handleSubmit(onPressCheckout)}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.white,
                        }}
                    >
                        {t('continue')}
                    </Text>
                </Button>
            </View>
        </View>
    )
}

const SuccessCheckout = memo<any>(
    ({
        orderId,
        orderDate,
        userOrder,
        onPressCart,
        onPressHome,
        isHavePrice,
    }) => {
        const {t} = useTranslation()

        return (
            <View style={styles.viewPopup}>
                <AnimatedLottieView
                    source={lottieOrderSuccess}
                    style={styles.imageSize}
                    autoPlay
                />
                <Text fontSize={'2xl'} style={styles.textSuccess}>
                    {isHavePrice
                        ? t('payment.orderSuccess')
                        : t('payment.requestPriceSuccess')}
                </Text>
                <Text>
                    {t('product.orderID').replace('{orderID}', orderId)}
                </Text>
                <Text style={styles.textOrderDate}>
                    {t('product.orderDate').replace('{orderDate}', orderDate)}
                </Text>
                <Text>
                    {t('product.userOrder').replace('{userOrder}', userOrder)}
                </Text>
                <Button onPress={onPressCart} style={styles.buttonPopup}>
                    <HStack alignItems={'center'}>
                        <IconVector name={'cart-outline'} size={20} />
                        <Text>{t('payment.cart')}</Text>
                    </HStack>
                </Button>
                <Button
                    onPress={onPressHome}
                    style={styles.buttonGoHome}
                    variant={'outline'}
                >
                    {t('payment.goHome')}
                </Button>
            </View>
        )
    },
)

const CardView: FC<ICardView> = ({children, title, onPressEdit}) => {
    const {t} = useTranslation()

    if (!children) return null

    return (
        <View style={styles.containerCardView}>
            <HStack style={styles.viewTitleCardView}>
                <Text>{title}</Text>
                <Button
                    onPress={onPressEdit}
                    colorScheme={'darkBlue'}
                    size={'xs'}
                >
                    {t('product.edit')}
                </Button>
            </HStack>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        marginBottom: Spacing[20],
    },
    containerCardView: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        margin: Spacing[2],
    },
    viewTitleCardView: {
        height: 50,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        paddingHorizontal: Spacing[3],
    },
    imageSize: {
        width: '100%',
        height: 200,
    },
    textOrderDate: {marginVertical: Spacing[1]},
    textSuccess: {
        marginVertical: Spacing[5],
        fontWeight: 'bold',
    },
    buttonPopup: {
        marginVertical: Spacing[2],
        width: '100%',
    },
    summaryTotal: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    buttonGoHome: {
        marginVertical: Spacing[2],
        width: '100%',
    },
    viewPopup: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    textNote: {
        minHeight: 100,
        marginHorizontal: Spacing[2],
    },
    minHeight: {minHeight: 100},
    viewBottom: {
        marginVertical: Spacing[5],
        marginHorizontal: Spacing[5],
        justifyContent: 'space-around',
        borderRadius: 12,
        backgroundColor: Colors.orange,
    },
    descriptionContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'flex-start',
        backgroundColor: 'transparent',
        gap: 12,
        borderColor: Colors.border2,
        borderWidth: 0.5,
        borderRadius: 12,
        marginTop: 12,
        marginHorizontal: Spacing[2],
        padding: 12,
    },
    descriptionSectionContainer: {
        alignSelf: 'stretch',
        gap: 14,
        marginBottom: 12,
    },
    descriptionSectionTitle: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
    },
    descRowItem: {
        // flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    descRowTitle: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text2,
    },
    descRowValue: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
        flexWrap: 'wrap',
        flexShrink: 1,
        textAlign: 'right',
    },
})

export default memo(PaymentCheckout)
