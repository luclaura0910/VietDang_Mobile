import {
    ic_arrow_right,
    ic_checkbox,
    ic_close_modal,
    ic_ticket_sale,
    ic_un_checkbox,
} from '@/assets'
import {Colors, formatCurrency, showToast, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {PostTypeCode} from '@/core'
import {customRound} from '@/core/analytic/helper'
import {INavigatorProps} from '@/types'
import {get} from 'lodash'
import {Actionsheet, Checkbox} from 'native-base'
import React, {
    FC,
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react'
import {useTranslation} from 'react-i18next'
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View,
    TouchableOpacity,
    Keyboard,
    ScrollView,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useSelector} from 'react-redux'
import ProductConfirm from '../product/ProductConfirm'
import OrderProductItemCard from '../sales/screens/orders/components/OrderProductItemCard'
import Header from '../setting/components/Header'
import {
    getAllCartFromBE,
    getAllPaymentMethod,
    getTotalSubOptions,
} from './helper'
import {useCheckout, useDeliveryInfo} from './hooks'
import PaymentSuccess from './PaymentSuccess'
import SelectShippingAddressSheet from '../sales/components/SelectShippingAddressSheet'
import {icMapPointBlack} from '@/assets'

const ListedCartPayment: FC<INavigatorProps> = ({navigator, params}) => {
    const dataSelected = useSelector(
        (state: any) => state?.cart?.HAS_UNIT_PRICE,
    )
    const safeAreaInsets = useSafeAreaInsets()
    const {t} = useTranslation()

    const keyExtractor = useCallback((item) => `key_${item.id}`, [])
    const {data} = useDeliveryInfo(params)
    const listItemSelected = useMemo(() => {
        return dataSelected.filter((item) => item?.isSelected)
    }, [data])
    const {
        addressContract,
        paymentMethod,
        phoneNumber1,
        phoneNumber2,
        shippingAddressList,
        name: buyerName,
    } = data

    const [addressText, setAddressText] = useState(addressContract ?? '')

    const [selectedPaymentIndex, setSelectedPaymentIndex] = useState(-1)
    const [allPaymentMethod, setAllPaymentMethod] = useState([])
    const [isOpenPayment, setIsOpenPayment] = useState(false)
    const [showAddressSheet, setShowAddressSheet] = useState(false)
    const [note, setNote] = useState('')
    const [phoneNumber, setPhoneNumber] = useState(phoneNumber1 ?? '')
    // Add these refs near the top of the component
    const phoneNumberRef = useRef(phoneNumber1 ?? '')
    const addressTextRef = useRef(addressContract ?? '')
    const billingRef = useRef(null)
    const noteRef = useRef('')

    useEffect(() => {
        setAddressText(data.addressContract ?? '')
        // let numericText = (
        //     data.phoneNumber1 ||
        //     data.phoneNumber2 ||
        //     ''
        // ).replace(/[^0-9]/g, '')
        // if (numericText.startsWith('84')) {
        //     numericText = numericText.slice(2)
        // }
        // if (numericText.startsWith('0')) {
        //     numericText = numericText.slice(1)
        // }
        // if (numericText.length < 9) {
        //     setPhoneNumber(numericText)
        // } else {
        //     const formattedText =
        //         '+84 ' +
        //         numericText.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3')
        //     setPhoneNumber(formattedText)
        // }
        setPhoneNumber(data.phoneNumber1 || data.phoneNumber2 || '')
        addressTextRef.current = data.addressContract ?? ''
        phoneNumberRef.current = data.phoneNumber1 || data.phoneNumber2 || ''
    }, [data])

    useEffect(() => {
        Promise.allSettled([getAllPaymentMethod()])
            .then(onSuccess)
            .catch(() => {})
    }, [])

    const onSuccess = (listResult: any[]) => {
        const listFormat = listResult
            ?.map?.((item, index) => {
                if (item?.status === 'fulfilled') {
                    return {
                        index,
                        response: item?.value?.response,
                    }
                } else return null
            })
            .filter((item) => item !== null)
        listFormat.forEach((item) => {
            const {index, response} = item || {}
            if (index === 0) {
                setAllPaymentMethod(response)
                // if (response.length > 0) {
                //     setSelectedPaymentIndex(0)
                // }
                // else {
                //     setSelectedPaymentIndex(-1)
                // }
            }
        })
    }

    const {listCart, onCheckout, onCheckoutWithAddress} = useCheckout(data)

    const totalAmount = useMemo(() => {
        return listItemSelected.reduce((total, item) => {
            const {
                amountDiscount,
                postTypeCode,
                subCartItems,
                unitPricePromotion,
                unitPrice,
                validPromotions,
                totalPrice,
            } = item
            const isGroup = item.postType?.code == PostTypeCode.GROUP
            let listSub = subCartItems?.filter?.(
                (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
            ) as any[]

            let subAmount = 0
            if (isGroup) {
                const realPost = subCartItems
                listSub = realPost?.subCartItems?.filter?.(
                    (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
                )

                const totalPriceGroup = realPost.reduce((total, item) => {
                    return (total += item.postQuantity * item.unitPrice)
                }, 0)

                const validPromotionsFilter = validPromotions.filter(
                    (item) => item?.promotionType?.code === 'DISCOUNT',
                )
                const calculateValidPromotions =
                    totalPriceGroup -
                    customRound(
                        totalPriceGroup *
                            ((validPromotionsFilter?.[0]?.postDiscount || 0) /
                                100),
                    )

                subAmount = calculateValidPromotions
                // if (item.subCartItems) {
                // subAmount = item.subCartItems?.reduce((totalSub, itemSub) => {
                //     return totalSub + (itemSub.finalPrice || 0)
                // }, 0)
                // }
            }
            const sumAmountSubPost = getTotalSubOptions(listSub)
            // let discountAmount = validPromotions.reduce(
            //     (totalDiscount, item2) => {
            //         if (item2.promotionType?.code == 'DISCOUNT') {
            //             console.log('SSSSssss4', item2.postDiscount, amount)
            //             return (totalDiscount +=
            //                 amount * (item2.postDiscount / 100))
            //         } else {
            //             return totalDiscount
            //         }
            //     },
            // )
            return (total += totalPrice + sumAmountSubPost + subAmount)
            // return (total += totalPrice)
        }, 0)
    }, [listItemSelected])

    const totalAmountWithoutDiscount = useMemo(() => {
        return listItemSelected.reduce((total, item) => {
            const {
                amountDiscount,
                postTypeCode,
                subCartItems,
                unitPricePromotion,
                unitPrice,
                validPromotions,
            } = item
            const isGroup = item.postType?.code == PostTypeCode.GROUP
            let listSub = subCartItems?.filter?.(
                (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
            ) as any[]
            let amount = unitPricePromotion || unitPrice
            let postQuantity = item?.postQuantity || 0
            let maxQuantity = item?.maxQuantity || 9999
            let isPostQuanEditable = item?.isPostQuanEditable || false
            let subAmount = 0
            if (isGroup) {
                const realPost = subCartItems
                listSub = realPost?.subCartItems?.filter?.(
                    (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
                )
                amount = realPost?.unitPrice
                postQuantity = realPost?.postQuantity
                maxQuantity = realPost?.maxQuantity || 9999
                isPostQuanEditable = realPost?.isPostQuanEditable
                // if (item.subCartItems) {

                const totalPriceGroup = realPost.reduce((total, item) => {
                    return (total += item.postQuantity * item.unitPrice)
                }, 0)

                const validPromotionsFilter = validPromotions.filter(
                    (item) => item?.promotionType?.code === 'GIFT',
                )
                const priceGroupAndGift = validPromotionsFilter.reduce(
                    (total, item) => {
                        const gift = item.promotionGifts.reduce(
                            (totalGift, itemGift) => {
                                const subGift =
                                    itemGift.giftInfo.subGiftInfos.reduce(
                                        (totalSubGift, itemSubGift) => {
                                            return (totalSubGift +=
                                                itemSubGift.subPost
                                                    .chosenQuantity *
                                                itemSubGift.subPost.unitPrice)
                                        },
                                        0,
                                    )
                                return (totalGift += subGift)
                            },
                            0,
                        )
                        return (total += gift)
                    },
                    totalPriceGroup || 0,
                )

                subAmount = priceGroupAndGift

                // subAmount = item.subCartItems?.reduce((totalSub, itemSub) => {
                //     return totalSub + (itemSub.finalPrice || 0)
                // }, 0)
                // }
            }
            const sumAmountSubPost = getTotalSubOptions(listSub)
            const giftAmount = validPromotions.reduce((totalGift, item2) => {
                if (item2.promotionGifts?.length > 0) {
                    return (
                        totalGift +
                        item2.promotionGifts?.reduce((totalGift2, itemGift) => {
                            return (
                                totalGift2 +
                                (itemGift?.giftQuantity || 0) *
                                    (itemGift?.giftPrice || 0)
                            )
                        }, 0)
                    )
                } else {
                    return totalGift
                }
            }, 0)
            if (isGroup) {
                return (total += subAmount + sumAmountSubPost + giftAmount)
            } else {
                return (total +=
                    amount * postQuantity + sumAmountSubPost + giftAmount)
            }
        }, 0)
    }, [listItemSelected])

    const [bottomContainerHeight, setBottomContainerHeight] = useState(0)

    const onPressCheckout = () => {
        const hasSpecialChars = /[^0-9]/.test(phoneNumberRef.current)
        if (addressTextRef.current.trim() == '') {
            showToast({
                status: 'error',
                description: 'Vui lòng nhập địa chỉ',
            })
        } else if (phoneNumberRef.current.trim() == '') {
            showToast({
                status: 'error',
                description: 'Vui lòng nhập số điện thoại',
            })
        } else if (
            phoneNumberRef.current.length < 4 ||
            phoneNumberRef.current.length > 13 ||
            hasSpecialChars
        ) {
            showToast({
                status: 'error',
                description: 'Số điện thoại không đúng định dạng',
            })
        } else if (!billingRef.current) {
            showToast({
                status: 'error',
                description: 'Vui lòng chọn hình thức thanh toán',
            })
        } else {
            onCheckoutWithAddress({
                internalNote: noteRef.current,
                address: addressTextRef.current,
                buyerPhoneNumber: phoneNumberRef.current,
                billing: billingRef.current.getBilling(),
                buyerName: buyerName,
            })
                .then(({response}: any) => {
                    getAllCartFromBE()
                    const {id, buyerName, orders} = response || {}
                    navigator.push({
                        screen: PaymentSuccess,
                        options: {
                            title: 'Thanh toán thành công',
                            headerShown: false,
                            gestureEnabled: false,
                        },
                        params: {
                            unitHasPrice: true,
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
    }

    const renderPromotionSelection = () => {
        return (
            <BaseTouchable
                onPress={() => {
                    alert('Tính năng đang phát triển')
                }}
            >
                <View
                    style={{
                        height: 44,
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        flexDirection: 'row',
                        gap: 8,
                        paddingHorizontal: 12,
                        borderColor: Colors.border2,
                        borderRadius: 12,
                        borderWidth: 1,
                    }}
                >
                    <BaseIcon source={ic_ticket_sale} size={24} />
                    <Text
                        style={{
                            flexGrow: 1,
                            flexShrink: 1,
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                        numberOfLines={1}
                    >
                        Chọn CTKM{' '}
                    </Text>
                    <BaseIcon source={ic_arrow_right} size={20} />
                </View>
            </BaseTouchable>
        )
    }

    const renderPaymentListItem = ({item, index}) => {
        return (
            <BaseTouchable
                onPress={() => {
                    setSelectedPaymentIndex(index)
                }}
            >
                <View
                    style={[
                        {
                            marginVertical: 6,
                            marginHorizontal: 12,
                            height: 45,
                            borderRadius: 12,
                            borderWidth: 1,

                            backgroundColor: Colors.backgroundColor3,
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            flexDirection: 'row',
                            paddingHorizontal: 12,
                        },
                        {
                            borderColor:
                                index === selectedPaymentIndex
                                    ? Colors.orange
                                    : Colors.backgroundColor3,
                        },
                    ]}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                    >
                        {item.name}
                    </Text>
                </View>
            </BaseTouchable>
        )
    }

    const renderPaymentPickerSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenPayment}
                onClose={() => {
                    setIsOpenPayment(false)
                }}
                size={'full'}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={styles.sheetWrapper}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Phương thức thanh toán
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenPayment(false)}
                                customStyle={styles.closeButton}
                                disabled={true}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <FlatList
                            bounces={true}
                            data={allPaymentMethod}
                            keyExtractor={keyExtractor}
                            renderItem={renderPaymentListItem}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderPaymentMethod = () => {
        return (
            <View style={styles.paymentMethodContainer}>
                {/* <Text style={styles.paymentMethodTitle}>
                    Phương thức thanh toán
                </Text>
                <View style={styles.paymentMethodSelection}>
                    <BaseTouchable
                        style={{flexGrow: 1}}
                        onPress={() => setIsOpenPayment(true)}
                    >
                        <View
                            style={{
                                height: 45,
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingRight: 12,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontWeight: '400',
                                    color: Colors.text3,
                                    flexShrink: 1,
                                }}
                                numberOfLines={1}
                            >
                                {selectedPaymentIndex >= 0
                                    ? allPaymentMethod[selectedPaymentIndex]
                                          ?.name ?? ''
                                    : paymentMethod?.name}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={20} />
                        </View>
                    </BaseTouchable>
                </View> */}
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Text style={styles.paymentMethodTitle}>
                        Tên người nhận
                    </Text>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderColor: Colors.border2,
                        borderWidth: 1,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                        backgroundColor: Colors.border_color_gray,
                    }}
                >
                    <Text
                        style={{
                            minHeight: 40,
                            flexGrow: 1,
                            paddingTop: 12,
                        }}
                    >
                        {buyerName}
                    </Text>
                </View>
                <View style={{height: 4}} />
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Text style={styles.paymentMethodTitle}>
                        Số điện thoại giao hàng
                    </Text>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderColor: Colors.border2,
                        borderWidth: 1,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                    }}
                >
                    <TextInput
                        style={{
                            height: 40,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginLeft: 8,
                            flex: 1,
                            padding: 0,
                        }}
                        // maxLength={13}
                        placeholderTextColor={Colors.text2}
                        defaultValue={phoneNumber1 || phoneNumber2 || ''}
                        onChangeText={(text) => {
                            phoneNumberRef.current = text
                        }}
                        keyboardType="numeric"
                        placeholder="Nhập số điện thoại"
                    />
                </View>
                <View style={{height: 4}} />
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Text style={styles.paymentMethodTitle}>
                        Địa chỉ giao hàng
                    </Text>
                </View>
                <TouchableOpacity
                    style={{
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 12,
                        minHeight: 46,
                        height: 'auto',
                    }}
                    onPress={() => {
                        setShowAddressSheet(true)
                        Keyboard.dismiss()
                    }}
                >
                    <BaseIcon size={24} source={icMapPointBlack} />
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: addressText ? Colors.text3 : Colors.text2,
                            marginLeft: 8,
                            flex: 1,
                        }}
                        numberOfLines={3}
                    >
                        {addressText || 'Nhập địa chỉ'}
                    </Text>
                </TouchableOpacity>
                <View style={{height: 4}} />
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Text style={styles.paymentMethodTitle}>
                        Ghi chú đơn hàng
                    </Text>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderColor: Colors.border2,
                        borderWidth: 1,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                    }}
                >
                    <TextInput
                        style={{minHeight: 40, flexGrow: 1}}
                        onChangeText={(text) => {
                            noteRef.current = text
                        }}
                    />
                </View>
            </View>
        )
    }

    const renderOrderItemList = () => {
        return (
            <View style={styles.productListContainer}>
                {listCart.map((item) => {
                    return (
                        // <PaymentProductItemCard
                        //     item={item}
                        //     onPressAddition={() => {
                        //         // setAdditionProducts(item.subCartItems[0].subCartItems[0].subCartItems)
                        //         // setIsOpenAdditionProducts(true)
                        //     }}
                        // />
                        <OrderProductItemCard
                            key={item.id}
                            isPayment={true}
                            item={item}
                            onPressAddition={() => {}}
                            gotoPromotion={(cartItem) => {
                                const {
                                    cartItemId,
                                    name,
                                    allPromotions,
                                    maxQuantity,
                                    postAvatarImage,
                                    postQuantity,
                                    validPromotions,
                                    postType,
                                    subCartItems,
                                    amount,
                                } = cartItem || {}
                                const isGroup =
                                    postType?.code === PostTypeCode.GROUP
                                const cartItemIdUpdate = isGroup
                                    ? subCartItems[0]?.cartItemId
                                    : cartItemId
                                navigator?.push?.({
                                    screen: ProductConfirm,
                                    options: {title: t('confirm')},
                                    params: {
                                        typeScreen: 'update',
                                        cartItem: {
                                            cartItemId: cartItemIdUpdate,
                                        },
                                        unitPrice: amount,
                                        activePromotions: allPromotions,
                                        name,
                                        postQuantity,
                                        promotionSelected: validPromotions,
                                        maxQuantity,
                                        image: postAvatarImage?.url,
                                        postType: postType?.code,
                                        isBlock: true,
                                    },
                                })
                            }}
                        />
                    )
                })}
            </View>
        )
    }

    const keyExtractor2 = useCallback(
        (_, index) => `selection_item_${index}`,
        [],
    )

    return (
        <View style={styles.container}>
            <Header title="Thanh toán" onPressGoBack={() => navigator.pop()} />
            <>
                <ScrollView
                    contentContainerStyle={{
                        paddingBottom:
                            safeAreaInsets.bottom + bottomContainerHeight,
                        paddingHorizontal: 12,
                    }}
                >
                    {listCart.map((item, index) => (
                        <OrderProductItemCard
                            key={keyExtractor2(item, index)}
                            isPayment={true}
                            item={item}
                            onPressAddition={() => {}}
                            gotoPromotion={(cartItem) => {
                                startFeature({
                                    feature: 'SelectPromotion',
                                    params: {
                                        dataItemCart: cartItem,
                                        allCart: cartItem,
                                        cartId: cartItem.cartItemId,
                                        disableEdit: true,
                                    },
                                })
                                // const {
                                //     cartItemId,
                                //     name,
                                //     allPromotions,
                                //     maxQuantity,
                                //     postAvatarImage,
                                //     postQuantity,
                                //     validPromotions,
                                //     postType,
                                //     subCartItems,
                                //     amount,
                                // } = cartItem || {}
                                // const isGroup =
                                //     postType?.code === PostTypeCode.GROUP
                                // const cartItemIdUpdate = isGroup
                                //     ? subCartItems[0]?.cartItemId
                                //     : cartItemId
                                // navigator?.push?.({
                                //     screen: ProductConfirm,
                                //     options: {title: t('confirm')},
                                //     params: {
                                //         typeScreen: 'update',
                                //         cartItem: {
                                //             cartItemId: cartItemIdUpdate,
                                //         },
                                //         unitPrice: amount,
                                //         activePromotions: allPromotions,
                                //         name,
                                //         postQuantity,
                                //         promotionSelected: validPromotions,
                                //         maxQuantity,
                                //         image: postAvatarImage?.url,
                                //         postType: postType?.code,
                                //         isBlock: true,
                                //     },
                                // })
                            }}
                        />
                    ))}
                    <View style={{height: 12}} />
                    {/* {renderPromotionSelection()} */}
                    <View style={{height: 12}} />
                    {renderPaymentMethod()}
                    <FooterComponent ref={billingRef} />
                </ScrollView>
            </>
            <PaymentComponent
                totalAmountWithoutDiscount={totalAmountWithoutDiscount}
                totalAmount={totalAmount}
                onPressCheckout={onPressCheckout}
            />
            {renderPaymentPickerSheet()}
            <Actionsheet
                isOpen={showAddressSheet}
                onClose={() => setShowAddressSheet(false)}
            >
                <SelectShippingAddressSheet
                    isOpen={showAddressSheet}
                    addressList={shippingAddressList || []}
                    selectedAddress={addressText}
                    onClose={() => setShowAddressSheet(false)}
                    onPress={(address) => {
                        const newAddress = address.isCustom
                            ? address.addressDetail
                            : address.addressDetail
                        setAddressText(newAddress)
                        addressTextRef.current = newAddress
                        setShowAddressSheet(false)
                    }}
                />
            </Actionsheet>
        </View>
    )
}

const PaymentComponent = ({
    totalAmountWithoutDiscount,
    totalAmount,
    onPressCheckout,
}) => {
    const safeAreaInsets = useSafeAreaInsets()
    const [bottomContainerHeight, setBottomContainerHeight] = useState(0)
    const [agreementCheck, setAgreementCheck] = useState(false)
    const onChangeAgreement = (isAgree) => {
        setAgreementCheck(isAgree)
    }
    return (
        <View
            style={[
                styles.paymentConfirmContainer,
                {paddingBottom: safeAreaInsets.bottom},
            ]}
            onLayout={(event) => {
                const {x, y, width, height} = event.nativeEvent.layout
                setBottomContainerHeight(height)
            }}
        >
            <View style={styles.line} />
            <View style={styles.paymentConfirmRowContainer}>
                <Text style={styles.paymentConfirmRowTitle}>
                    Tổng tiền hàng
                </Text>
                <Text style={styles.paymentConfirmRowValue}>
                    {formatCurrency(totalAmountWithoutDiscount)}
                </Text>
            </View>
            <View style={styles.paymentConfirmRowContainer}>
                <Text style={styles.paymentConfirmRowTitle}>Phí giao hàng</Text>
                <Text style={styles.paymentConfirmRowValue}>
                    {formatCurrency(0)}
                </Text>
            </View>
            <View style={styles.paymentConfirmRowContainer}>
                <Text style={styles.paymentConfirmRowTitle}>
                    Phiếu giảm giá
                </Text>
                <Text style={styles.paymentConfirmRowValue}>
                    -{formatCurrency(totalAmountWithoutDiscount - totalAmount)}
                </Text>
            </View>
            <View style={styles.paymentConfirmRowContainer}>
                <Text style={styles.paymentConfirmRowValue}>
                    Tổng thanh toán
                </Text>
                <Text style={styles.paymentConfirmRowValue}>
                    {formatCurrency(totalAmount)}
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    paddingHorizontal: 12,
                }}
            >
                <Checkbox
                    value=""
                    style={styles.checkBox}
                    defaultIsChecked={agreementCheck}
                    onChange={onChangeAgreement}
                />
                <Text
                    style={[styles.agreeText, {color: Colors.text3}]}
                >{`Đồng ý với `}</Text>
                <BaseTouchable
                    hitSlop={{top: 5, bottom: 5}}
                    onPress={() => {
                        startFeature({
                            feature: 'TermOfServiceScreen',
                            params: {},
                        })
                    }}
                >
                    <Text
                        style={[
                            styles.agreeText,
                            {
                                color: Colors.orange,
                                textDecorationLine: 'underline',
                            },
                        ]}
                    >{`chính sách mua hàng`}</Text>
                </BaseTouchable>
                <Text
                    style={[styles.agreeText, {color: Colors.text3}]}
                >{` của Việt Đăng`}</Text>
            </View>
            <BaseTouchable
                disabled={!agreementCheck}
                onPress={onPressCheckout}
                style={[
                    styles.paymentButton,
                    {
                        backgroundColor: agreementCheck
                            ? Colors.orange
                            : Colors.backgroundColor2,
                    },
                ]}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: '500',
                            color: Colors.white,
                        }}
                    >{`Mua hàng ${formatCurrency(totalAmount)}`}</Text>
                </View>
            </BaseTouchable>
        </View>
    )
}

const FooterComponent = forwardRef((props, ref) => {
    const [billing, setBilling] = useState(false)

    // Expose `billing` value to parent via ref
    useImperativeHandle(ref, () => ({
        getBilling: () => billing,
    }))

    return (
        <View style={{marginTop: 8}}>
            <BaseTouchable
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    marginTop: 12,
                }}
                onPress={() => setBilling((prev) => !prev)}
            >
                <BaseIcon
                    size={20}
                    source={billing ? ic_checkbox : ic_un_checkbox}
                />
                <Text
                    style={{
                        fontWeight: '400',
                        fontSize: 14,
                        color: Colors.text3,
                    }}
                >
                    Lấy hóa đơn
                </Text>
            </BaseTouchable>
            <Text
                style={{
                    fontSize: 12,
                    color: Colors.gray5,
                    lineHeight: 18,
                    marginTop: 12,
                    fontStyle: 'italic',
                    paddingHorizontal: 12,
                }}
            >
                Lưu ý sản phẩm trên hóa đơn
            </Text>
            <Text
                style={{
                    fontSize: 12,
                    color: Colors.gray5,
                    lineHeight: 18,
                    fontStyle: 'italic',
                    marginTop: 4,
                    paddingHorizontal: 12,
                }}
            >
                {` •  Đã bao gồm VAT`}
            </Text>
            <Text
                style={{
                    fontSize: 12,
                    color: Colors.gray5,
                    lineHeight: 18,
                    fontStyle: 'italic',
                    paddingHorizontal: 12,
                }}
            >
                {` •  Chưa bao gồm phí vận chuyển`}
            </Text>
            <View style={{height: 300}} />
        </View>
    )
})

const styles = StyleSheet.create({
    footerContainer: {
        padding: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        borderRadius: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginTop: 12,
    },
    summaryText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        lineHeight: 18,
    },
    summaryPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        lineHeight: 21,
        maxWidth: 200,
        alignItems: 'flex-end',
        textAlign: 'right',
    },
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
        marginHorizontal: 12,
    },
    paymentConfirmContainer: {
        flexDirection: 'column',
        backgroundColor: Colors.white,
        justifyContent: 'center',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        gap: 20,
    },
    paymentConfirmRowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    paymentConfirmRowTitle: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        lineHeight: 21,
    },
    paymentConfirmRowValue: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        lineHeight: 21,
    },
    checkBox: {
        marginRight: 8,
    },
    agreeText: {
        fontSize: 12,
        fontWeight: '400',
    },
    paymentButton: {
        marginHorizontal: 12,
        borderRadius: 12,
        height: 50,
        alignSelf: 'stretch',
    },
    line: {
        backgroundColor: Colors.backgroundColor2,
        height: 1,
        alignSelf: 'stretch',
    },
    paymentMethodContainer: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        padding: 12,
        gap: 12,
        borderRadius: 12,
        borderColor: Colors.border2,
        borderWidth: 1,
        backgroundColor: Colors.white,
    },
    paymentMethodTitle: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text3,
    },
    paymentMethodSelection: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 0,
        paddingHorizontal: 12,
    },
    productListContainer: {
        flex: 1,
        flexDirection: 'column',
        gap: 12,
        alignItems: 'center',
        minHeight: 45,
        backgroundColor: 'transparent',
        // marginTop: 0,
        // marginHorizontal: 12,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        // paddingBottom: 34,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        gap: 12,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
        width: '100%',
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: Colors.text3,
        lineHeight: 30,
    },
    closeButton: {
        padding: 8,
    },
})

export default memo(ListedCartPayment)
