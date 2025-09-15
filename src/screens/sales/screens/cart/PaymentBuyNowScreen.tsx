import {INavigatorProps} from '@/types'
import {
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
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import {
    ScrollView,
    StyleSheet,
    View,
    Text,
    FlatList,
    TextInput,
    Alert,
    TouchableOpacity,
    Keyboard,
} from 'react-native'
import Header from '../../../setting/components/Header'
import {
    Colors,
    formatCurrency,
    rootNavigation,
    showToast,
    startFeature,
} from '@/common'
import {Actionsheet, HStack, VStack} from 'native-base'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    icMapPointBlack,
    icPhoneBlack,
    icTrash,
    ic_arrow_down,
    ic_arrow_right,
    ic_checkbox,
    ic_un_checkbox,
} from '@/assets'
import {useTranslation} from 'react-i18next'
import {
    addNote,
    cartConfirmSendToCustomer,
    cartSendToCustomer,
    cartUpdateBilling,
    cartUpdateCustomer,
    deleteAllItemInCart,
    deleteCartItem,
    getDefaultCategoryData,
    getPickCartDetail,
    recordSaleRequest,
} from './helpers'
import OrderProductItemCard from './components/OrderProductItemCard'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks'
import {StackActions, useFocusEffect} from '@react-navigation/native'
import SelectPaymentMethodSheet from '../../components/SelectPaymentMethodSheet'
import {Authentication, ProductTypeCode} from '@/core'
import {Swipeable} from 'react-native-gesture-handler'
import {
    checkValidPromotion,
    setWarehouseDocument,
    updateWarehouseDocument,
} from '../orders/helpers'
import {getStaffDetail} from '@/screens/setting/helpers'
import Category from '@/screens/product/Category'
import {useAnalytic} from '@/core/analytic'
import {useDeliveryInfo} from '@/screens/cart/hooks'
import SelectProductItemCard from '../../components/SelectProductItemCard'
import {orderBuyNow, quickPurchaseOrder} from '../../helper'
import PaymentSuccess from './PaymentSuccess'
import SelectShippingAddressSheet from '../../components/SelectShippingAddressSheet'

const PaymentBuyNowScreen: FC<INavigatorProps> = ({
    navigator,
    params,
    navigation,
}) => {
    const {t} = useTranslation()
    const safeAreaInset = useSafeAreaInsets()

    const {
        cart,
        isPreparePayment,
        cartData: cartDataParam,
        postQuantity,
    } = params
    const [cartItems, setCartItems] = useState<any[]>([])
    const [customer, setCustomer] = useState(null)
    const [cartData, setCartData] = useState(cartDataParam)
    const dispatch = useDispatch()
    const [agreed, setAgreed] = useState(true)
    const [billing, setBilling] = useState(false)
    const {data} = useDeliveryInfo(params)
    const billingRef = useRef(null)
    const [totalAmount, setTotalAmount] = useState<number>(0)
    const [totalDiscount, setTotalDiscount] = useState<number>(0)
    const addressTextRef = useRef('')
    const noteRef = useRef('')
    const buyerNameRef = useRef(data.name)

    const {
        addressContract,
        paymentMethod,
        phoneNumber1,
        phoneNumber2,
        name: buyerName,
        addressContract: deliveryAddress,
        shippingAddressList,
    } = data

    const phoneNumberRef = useRef('')

    useEffect(() => {
        phoneNumberRef.current = phoneNumber1 || phoneNumber2 || ''
    }, [phoneNumber1, phoneNumber2])

    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    const paymentData = useSelector(
        (state: RootState) => state.saleDraftOrder.paymentData,
    )
    const flagReload = useSelector(
        (state: RootState) => state.saleDraftOrder.flagReload,
    )

    useEffect(() => {
        addressTextRef.current = data.addressContract
    }, [data.addressContract])

    useEffect(() => {
        progressTotalAmount()
        progressDataItemForList()
    }, [dataSelected])

    const roundDownTo = (num, step) => Math.floor(num / step) * step

    useEffect(() => {
        const arrPromotion =
            dataSelected[0]?.promotionRequests?.map((item) => {
                return item.promotionId
            }) || []
        let totalDiscountPercent = 0
        const promotionData = cartData.promotions

        arrPromotion.forEach((item) => {
            const infoPromotion = promotionData.find((e) => e.id === item)
            if (
                infoPromotion &&
                infoPromotion.promotionType.code == 'DISCOUNT'
            ) {
                totalDiscountPercent +=
                    Math.round(infoPromotion.postDiscount * 100) / 100
            }
        })

        // Calculate discount amount and round to avoid floating-point precision issues
        const discountAmount = Math.round(
            (totalDiscountPercent / 100) * totalAmount,
        )
        setTotalDiscount(discountAmount)
    }, [totalAmount, dataSelected])

    const progressTotalAmount = () => {
        const subPrice =
            dataSelected[0].customerCartPostRequestList.reduce((acc, curr) => {
                // Calculate price for current level item
                const quantity = Number(curr.postQuantity) || 0
                const price = Number(curr.unitPrice) || 0
                const currentLevelPrice = quantity * price

                // Calculate price for nested items
                const nestedPrice = curr.customerCartPostRequestList
                    ? curr.customerCartPostRequestList.reduce(
                          (subAcc, subCurr) => {
                              // Calculate price for each nested item
                              const subQuantity =
                                  Number(subCurr.postQuantity) || 0
                              const subPrice = Number(subCurr.unitPrice) || 0
                              const subItemPrice = subQuantity * subPrice

                              // Calculate price for deeply nested items if they exist
                              const deeplyNestedPrice =
                                  subCurr.customerCartPostRequestList
                                      ? subCurr.customerCartPostRequestList.reduce(
                                            (deepAcc, deepCurr) => {
                                                const deepQuantity =
                                                    Number(
                                                        deepCurr.postQuantity,
                                                    ) || 0
                                                const deepPrice =
                                                    Number(
                                                        deepCurr.unitPrice,
                                                    ) || 0
                                                return (
                                                    deepAcc +
                                                    deepQuantity * deepPrice
                                                )
                                            },
                                            0,
                                        )
                                      : 0

                              return subAcc + subItemPrice + deeplyNestedPrice
                          },
                          0,
                      )
                    : 0

                return acc + currentLevelPrice + nestedPrice
            }, 0) || 0
        const mainPrice = dataSelected[0].postQuantity * cartData.unitPrice || 0
        const total = mainPrice + subPrice
        setTotalAmount(total)
    }

    const filterItemsWithZeroQuantity = (items: any) => {
        return items
            .filter((item) => {
                if (
                    item.postQuantity === 0 ||
                    (item.isObligatory &&
                        (!item.customerCartPostRequestList ||
                            item.customerCartPostRequestList.length === 0))
                ) {
                    return false
                }
                return true
            })
            .map((item) => {
                const filteredSubPosts = filterItemsWithZeroQuantity(
                    item.customerCartPostRequestList || [],
                )
                return {
                    ...item,
                    customerCartPostRequestList: filteredSubPosts,
                }
            })
            .filter((item) => {
                if (
                    item.postQuantity === 0 ||
                    (item.isObligatory &&
                        (!item.customerCartPostRequestList ||
                            item.customerCartPostRequestList.length === 0))
                ) {
                    return false
                }
                return true
            })
    }
    const calculateSubPostAdditionalPrice = (subPost: any) => {
        const filteredData = filterItemsWithZeroQuantity(dataSelected)
        const selectedItem = filteredData[0] || null

        if (!selectedItem) return 0

        const subPostData = selectedItem.customerCartPostRequestList.find(
            (data) => data.postId === subPost.subPost.id,
        )

        if (!subPostData) return 0

        return subPostData.customerCartPostRequestList.reduce(
            (acc, curr) =>
                acc +
                curr.customerCartPostRequestList.reduce(
                    (acc1, curr1) =>
                        acc1 + curr1.postQuantity * curr1.unitPrice,
                    0,
                ),
            0,
        )
    }

    const progressDataItemForList = () => {
        const subCartItems = cartData.postSubPosts.map((item) => {
            return {
                ...item,
                ...item.subPost,
                subCartItems: item.subPost.postSubPosts.map((subItem) => {
                    return {
                        ...subItem,
                        ...subItem.subPost,
                    }
                }),
            }
        })
        const subCount = dataSelected[0].customerCartPostRequestList.reduce(
            (acc, curr) => {
                return (
                    acc +
                    curr?.customerCartPostRequestList?.reduce(
                        (acc, curr) => acc + curr?.postQuantity,
                        0,
                    )
                )
            },
            0,
        )
        const priceSub = dataSelected[0].customerCartPostRequestList.reduce(
            (acc, curr) => {
                return (
                    acc +
                    curr?.customerCartPostRequestList?.reduce(
                        (acc, curr) =>
                            acc + curr?.postQuantity * curr?.unitPrice,
                        0,
                    )
                )
            },
            0,
        )
        const item = {
            ...cartData,
            name: cartData.name,
            productCodes: cartData.code,
            productName: cartData.name,
            productCode: cartData.code,
            postType: cartData.postType,
            totalPrice:
                cartData.productDetail?.unitPrice * postQuantity ||
                0 + priceSub,
            unitPrice: cartData.productDetail?.unitPrice || 0,
            postQuantity: postQuantity,
            subCartItems: subCartItems,
            productInventoryUnit: 0,
            productInventoryNumber: 0,
            validPromotions: cartData.promotions,
            promotionButtonTitle: dataSelected[0]?.promotionRequests?.length
                ? `Đã chọn ${dataSelected[0]?.promotionRequests?.length} CTKM`
                : '',
            hasSupOption: subCartItems.length > 0,
            hasPromotion: cartData.promotions.length > 0,
            allPromotions: cartData.promotions,
            subCount: subCount,
            inventoryUnit: cartData.sellUnit,
        }
        setCartItems([item])
    }

    useEffect(() => {
        progressDataItemForList()
    }, [dataSelected[0]?.promotionRequests])

    const loadCartDetail = (loading: boolean = true) => {}

    const handleBuyNow = async () => {
        const hasSpecialChars = /[^0-9]/.test(phoneNumberRef.current)
        if (
            phoneNumberRef.current.length < 4 ||
            phoneNumberRef.current.length > 13 ||
            hasSpecialChars
        ) {
            showToast({
                status: 'error',
                description: `Số điện thoại không đúng định dạng`,
            })
        } else {
            try {
                const promotionGiftRequests =
                    dataSelected[0]?.promotionRequests || []
                const data = {
                    categoryId: cartData.category.id,
                    displayGroupId: cartData.displayGroups[0]?.id || '',
                    isQuickPurchase: true,
                    postId: cartData.id,
                    postQuantity: postQuantity,
                    customerCartPostRequestList:
                        dataSelected[0].customerCartPostRequestList
                            .filter((e) => e.postQuantity > 0)
                            .map((e) => {
                                return {
                                    ...e,
                                    customerCartPostRequestList:
                                        e.customerCartPostRequestList.filter(
                                            (e) => e.postQuantity > 0,
                                        ),
                                }
                            }),
                    promotionIds: promotionGiftRequests.map(
                        (e) => e.promotionId,
                    ),
                    promotionRequests: promotionGiftRequests,
                }
                quickPurchaseOrder(data)
                    .then((res) => {
                        if (res.response) {
                            const cartItemRequests = [
                                {
                                    ...res.response,
                                    subOrderCartItemRequest:
                                        res.response.subQuickPurchaseResponse.map(
                                            (item) => {
                                                return {
                                                    ...item,
                                                    subOrderCartItemRequest:
                                                        item.subQuickPurchaseResponse,
                                                }
                                            },
                                        ),
                                },
                            ]
                            const dataOrder = {
                                billing:
                                    billingRef.current?.getBilling() || false,
                                buyerName: buyerName,
                                buyerPhoneNumber: phoneNumberRef.current,
                                cartItemRequests: cartItemRequests,
                                deliveryAddress: addressTextRef.current,
                                internalNote: noteRef.current,
                            }
                            console.log('dataOrder', dataOrder)
                            orderBuyNow(dataOrder)
                                .then((res) => {
                                    navigator.push({
                                        screen: PaymentSuccess,
                                        options: {
                                            title: 'Thanh toán thành công',
                                            headerShown: false,
                                            gestureEnabled: false,
                                        },
                                        params: {
                                            unitHasPrice: false,
                                            orderId: null,
                                            isBuyNow: true,
                                        },
                                    })
                                })
                                .catch((error) => {
                                    Alert.alert(error.message)
                                })
                        }
                    })
                    .catch((error) => {
                        Alert.alert(error.message)
                    })
            } catch (error) {
                console.log('errorerrorerrorerrorerrorerrorerrorerror', error)
                Alert.alert('Đã có lỗi xảy ra')
            }
        }
    }

    useEffect(() => {
        loadCartDetail()
    }, [cart])

    const [showSelectPaymentMethod, setShowSelectPaymentMethod] =
        useState(false)
    const [showAddressSheet, setShowAddressSheet] = useState(false)

    const changePaymentMethod = (method) => {
        if (method.id !== cartData.paymentMethod.id) {
            cartUpdateCustomer(cartData.id, {
                productType: ProductTypeCode.HAS_UNIT_PRICE,
                paymentMethodId: method.id,
                customerId: customer.id,
            })
                .then(() => {
                    loadCartDetail()
                })
                .catch()
        }
    }

    const renderSelectPaymentMethod = () => {
        return (
            <Actionsheet
                isOpen={showSelectPaymentMethod}
                onClose={() => setShowSelectPaymentMethod(false)}
            >
                <SelectPaymentMethodSheet
                    onPress={(item) => {
                        setShowSelectPaymentMethod(false)
                        changePaymentMethod(item)
                        dispatch(
                            saleDraftOrderActions.updatePaymentData({
                                paymentMethod: item,
                            }),
                        )
                    }}
                    isOpen={showSelectPaymentMethod}
                    paymentMethod={paymentData.paymentMethod}
                    onClose={() => setShowSelectPaymentMethod(false)}
                />
            </Actionsheet>
        )
    }
    const renderFooter = () => {
        return (
            <View style={styles.paymentMethodContainer}>
                {/* <Text style={styles.paymentMethodTitle}>
                    Phương thức thanh toán
                </Text>
                <View style={styles.paymentMethodSelection}>
                    <BaseTouchable
                        style={{flexGrow: 1}}
                        onPress={() => setShowSelectPaymentMethod(true)}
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
                                {paymentData.paymentMethod.name || ''}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={20} />
                        </View>
                    </BaseTouchable>
                </View> */}
                {/* <View style={{height: 4}} /> */}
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
                    {/* <TextInput
                        style={{minHeight: 40, flexGrow: 1}}
                        defaultValue={buyerName || ''}
                        onChangeText={(text) => {
                            buyerNameRef.current = text
                        }}
                        disabled={true}
                    /> */}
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
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginLeft: 8,
                            flex: 1,
                        }}
                        numberOfLines={3}
                    >
                        {addressTextRef.current || addressContract}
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
                        placeholder="Nhập ghi chú"
                        placeholderTextColor={Colors.text2}
                    />
                </View>
            </View>
        )
    }

    const gotoPromotion = useCallback((data) => {
        startFeature({
            feature: 'SelectPromotionForSelectProduct',
            params: {...data},
        })
    }, [])

    const handlePromotionSelect = useCallback(() => {
        const item = cartData
        const itemSelected = dataSelected.find(
            (data) => data.postId === item.id,
        )
        let quantity = postQuantity
        const promotionGiftRequests =
            dataSelected.find((e) => e.postId === item.id)?.promotionRequests ||
            []
        if (item?.postType?.code === 'GROUP') {
            quantity = itemSelected.customerCartPostRequestList.reduce(
                (acc, cur) => acc + cur.postQuantity,
                0,
            )
        }
        let payload = {
            postId: item.id,
            quantity: quantity,
            customerId: Authentication.getAuthn().accountId,
            promotionRequests: promotionGiftRequests,
            promotionIds: promotionGiftRequests.map((e) => e.promotionId),
        }
        if (item?.postType?.code === 'GROUP') {
            const customerCartList =
                dataSelected.find((e) => e.postId === item.id)
                    ?.customerCartPostRequestList || []

            const postSubPostPromotions = customerCartList
                .filter((item) => item.postQuantity > 0)
                .map((item) => ({
                    quantity: item.postQuantity,
                    postId: item.postId,
                }))
            payload = {
                ...payload,
                postSubPostPromotions: postSubPostPromotions,
            }
        }
        checkValidPromotion(item.id, payload)
            .then((res) => {
                if (res.status === 200) {
                    const data = {
                        dataItemCart: {
                            ...item,
                            allPromotions: res.response,
                        },
                        validPromotion: res.response,
                        productId: item.id,
                        productQuantity: quantity,
                    }
                    gotoPromotion?.(data)
                }
            })
            .catch(() => {
                const data = {
                    dataItemCart: {...item},
                    validPromotion: [],
                }
                gotoPromotion?.(data)
            })
    }, [dataSelected, gotoPromotion, postQuantity])

    const handleSubPostSelect = () => {
        startFeature({
            feature: 'SaleSelectBundle',
            params: {item: cartData, subPost: cartData, cartId: null},
        })
    }

    return (
        <View style={styles.container}>
            <Header
                title="Thanh toán"
                onPressGoBack={async () => {
                    rootNavigation.current.dispatch(StackActions.pop(1))
                }}
            />
            <ScrollView
                contentContainerStyle={{
                    paddingBottom: safeAreaInset.bottom + 12,
                }}
                style={styles.productListContainer}
            >
                {cartItems.map((item, index) => {
                    const prevItem = cartItems[index - 1] || null
                    return (
                        <View
                            key={index}
                            style={{
                                backgroundColor: Colors.white,
                                borderRadius: 12,
                                marginHorizontal: 12,
                                marginTop: 16,
                            }}
                        >
                            {((prevItem &&
                                prevItem.categoryId !== item.categoryId) ||
                                index == 0) && (
                                <Text
                                    style={{
                                        fontSize: 12,
                                        color: Colors.text3,
                                        marginTop: 12,
                                        marginLeft: 12,
                                        fontWeight: '600',
                                    }}
                                >
                                    {cartData.category.name}
                                </Text>
                            )}
                            <SelectProductItemCard
                                item={item}
                                showAdditonal={true}
                                onPressBundle={handleSubPostSelect}
                                cartId={'BUYNOW'}
                                gotoPromotion={handlePromotionSelect}
                                filter={null}
                                isBuyNow={true}
                            />
                        </View>
                    )
                })}
                <View style={{height: 12}} />
                {renderFooter()}
                <FooterComponent ref={billingRef} />
            </ScrollView>
            <VStack
                style={{
                    backgroundColor: Colors.white,
                    padding: 12,
                    paddingTop: 0,
                    borderTopWidth: 1,
                    borderColor: Colors.border2,
                    paddingBottom: 12 + safeAreaInset.bottom,
                }}
            >
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>
                        {`Tổng tiền hàng (1) sản phẩm`}
                    </Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(totalAmount)}
                    </Text>
                </View>
                {/* <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phí giao hàng</Text>
                    <Text style={styles.summaryPrice}>{formatCurrency(0)}</Text>
                </View> */}
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phiếu giảm giá</Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(totalDiscount || 0, 'đ', false)}
                    </Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Tổng thanh toán</Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(
                            totalAmount - totalDiscount || 0,
                            'đ',
                            totalDiscount > 0,
                        )}
                    </Text>
                </View>
                <HStack style={{gap: 4, marginVertical: 12}}>
                    <BaseTouchable onPress={() => setAgreed(!agreed)}>
                        <BaseIcon
                            size={16}
                            source={agreed ? ic_checkbox : ic_un_checkbox}
                        />
                    </BaseTouchable>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                    >
                        Đồng ý với{' '}
                        <Text
                            style={{
                                color: Colors.orange,
                                textDecorationLine: 'underline',
                            }}
                            onPress={() => {
                                startFeature({
                                    feature: 'TermOfServiceScreen',
                                    params: {},
                                })
                            }}
                        >
                            chính sách mua hàng
                        </Text>{' '}
                        của Việt Đăng
                    </Text>
                </HStack>
                <View style={{gap: 8, flexDirection: 'row'}}>
                    <BaseTouchable
                        style={[
                            styles.buttonBottom,
                            {
                                backgroundColor: Colors.orange,
                                borderRadius: 12,
                                flex: 1,
                            },
                        ]}
                        onPress={() => {
                            if (agreed) {
                                handleBuyNow()
                            } else {
                                alert(
                                    'Vui lòng đồng ý với chính sách của Việt Đăng',
                                )
                            }
                        }}
                    >
                        <Text
                            style={[
                                styles.confirmTextBottom,
                                {fontSize: isPreparePayment ? 14 : 16},
                            ]}
                        >
                            {`Mua hàng ${formatCurrency(
                                totalAmount - totalDiscount || 0,
                            )}`}
                        </Text>
                    </BaseTouchable>
                </View>
            </VStack>
            {renderSelectPaymentMethod()}
            <Actionsheet
                isOpen={showAddressSheet}
                onClose={() => setShowAddressSheet(false)}
            >
                <SelectShippingAddressSheet
                    isOpen={showAddressSheet}
                    addressList={shippingAddressList || []}
                    selectedAddress={addressTextRef.current}
                    onClose={() => setShowAddressSheet(false)}
                    onPress={(address) => {
                        const newAddress = address.isCustom
                            ? address.addressDetail
                            : address.addressDetail
                        addressTextRef.current = newAddress
                        setShowAddressSheet(false)
                    }}
                />
            </Actionsheet>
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
                    marginLeft: 12,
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
    confirmTextBottom: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    buttonBottom: {
        height: 42,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    bottomWhiteBackground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40, // You can adjust this height based on your UI
        backgroundColor: '#FFFFFF', // White background at the bottom
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    cancelText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#DC3545', // Red color for cancel
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#F68B1E', // Orange color for confirmation
    },
    addToCart: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 12,
        gap: 12,
    },
    footerContainer: {
        padding: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        borderRadius: 12,
        margin: 12,
    },
    footerTitle: {
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
        color: Colors.text3,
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
    line2: {
        height: 1,
        flex: 1,
        marginTop: 12,
        backgroundColor: Colors.backgroundColor2,
    },
    paymentMethodContainer: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        padding: 12,
        gap: 12,
        borderRadius: 12,
        borderColor: Colors.border2,
        borderWidth: 1,
        marginHorizontal: 12,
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
        gap: 12,
        minHeight: 45,
        backgroundColor: 'transparent',
    },
    footerContainernew: {
        padding: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        borderRadius: 12,
        margin: 12,
        backgroundColor: Colors.white,
        marginBottom: 0,
    },
    footerTitlenew: {
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
        color: Colors.text3,
    },
    summaryRownew: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginTop: 12,
    },
    summaryTextnew: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        lineHeight: 18,
    },
    summaryPricenew: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        lineHeight: 21,
        maxWidth: 200,
        alignItems: 'flex-end',
        textAlign: 'right',
    },
    containernew: {
        flex: 1,
    },
})

export default memo(PaymentBuyNowScreen)
