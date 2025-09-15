import {INavigatorProps} from '@/types'
import {
    FC,
    memo,
    useCallback,
    useEffect,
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
    BackHandler,
} from 'react-native'
import Header from '../../../setting/components/Header'
import {
    backToTop,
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
    ic_checkbox,
    ic_close_modal,
    ic_un_checkbox,
} from '@/assets'
import {useTranslation} from 'react-i18next'
import {
    addNote,
    cartConfirmSendToCustomer,
    cartConfirmSendToCustomerAdminAccept,
    cartSendToCustomer,
    cartUpdateBilling,
    cartUpdateCustomer,
    deleteAllItemInCart,
    deleteCartItem,
    getDefaultCategoryData,
    getNote,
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
    cloneOrder,
    getCategorySalesAdminWarehouse,
    getConfigPaymentMethod,
    pickDocument,
    refuseOrder,
    setWarehouseDocument,
    updateOrderCart,
    updateWarehouseDocument,
} from '../orders/helpers'
import {getStaffDetail} from '@/screens/setting/helpers'
import Category from '@/screens/product/Category'
import {useAnalytic} from '@/core/analytic'
import ConfirmActionSheet from '../../components/ConfirmActionSheet'

const PaymentScreenForListedCart: FC<INavigatorProps> = ({
    navigator,
    params,
    navigation,
}) => {
    const {t} = useTranslation()
    const safeAreaInset = useSafeAreaInsets()

    const {
        cart,
        reload,
        isGotoSelectProduct,
        isPreparePayment,
        isGotoOrderSaleTab,
    } = params
    const [cartItems, setCartItems] = useState<any[]>([])
    const [customer, setCustomer] = useState(cart.customer)
    const [cartData, setCartData] = useState(cart)
    const dispatch = useDispatch()
    const [agreed, setAgreed] = useState(true)
    const [billing, setBilling] = useState(cart.billing)
    const [staffData, setStaffData] = useState(null)
    const [role, setRole] = useState('SALE')
    const [flagCompleted, setFlagCompleted] = useState(false)
    const [cartCategoriesOrder, setCartCategoriesOrder] = useState([])
    const [isShowOptionSheet, setIsShowOptionSheet] = useState(false)
    const [isEnablePaymentChange, setIsEnablePaymentChange] = useState(false)
    const [showConfirmActionForRefuse, setShowConfirmActionForRefuse] =
        useState(false)
    const [showConfirmActionForAccept, setShowConfirmActionForAccept] =
        useState(false)
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    const [showNoteAlert, setShowNoteAlert] = useState(false)

    const paymentData = useSelector(
        (state: RootState) => state.saleDraftOrder.paymentData,
    )
    const flagReload = useSelector(
        (state: RootState) => state.saleDraftOrder.flagReload,
    )
    const cartIdRedux = useSelector(
        (state: RootState) => state.saleDraftOrder.cartId,
    )
    const orderSubItem = useSelector(
        (state: RootState) => state.saleDraftOrder.orderSubItem,
    )
    const customerRedux = useSelector(
        (state: RootState) => state.saleDraftOrder.customer,
    )
    let note1 = useRef(null)
    let note2 = useRef(null)
    let note3 = useRef(null)
    const analytic = useAnalytic()

    const [showConfirmAction, setShowConfirmAction] = useState(false)

    const carts = useSelector((state: RootState) => state.saleDraftOrder.carts)

    useEffect(() => {
        getConfigPaymentMethodConfig()
    }, [])

    const getConfigPaymentMethodConfig = async () => {
        // Try to get payment config, but continue if it fails
        let dataConfigPayment = null
        let enable = false
        try {
            const configResponse = await getConfigPaymentMethod()
            dataConfigPayment = configResponse?.response || configResponse

            console.log('DSDSADSD', JSON.stringify(dataConfigPayment))
        } catch (error) {
            console.log('Error getting payment config:', error)
            dataConfigPayment = null
        }
        if (dataConfigPayment && dataConfigPayment?.value?.enable) {
            enable =
                dataConfigPayment?.value?.object?.isVisible?.enable || false
        }
        setIsEnablePaymentChange(enable)
    }

    const updateSaleAdminWarehouse = (categoryId: string, dataDefault: any) => {
        getStaffDetail().then((res) => {
            const role = res.staffType.code
            const staff = Authentication.getStaffData()
            setStaffData(staff)
            setRole(role)
            const defaultValue = dataDefault
            // .filter(
            //     (item) => item.category && item.category.id === categoryId,
            // )
            let data = {
                saleAdminId:
                    role !== 'SALE'
                        ? staff?.staffId
                        : defaultValue[0]?.saleAdmin?.id,
                saleId:
                    role === 'SALE'
                        ? staff?.staffId
                        : defaultValue[0]?.sale?.id,
                warehouseId: defaultValue[0]?.warehouse?.id,
            }
        })
    }

    useEffect(() => {
        reUpdateBillingMethod()
        if (isPreparePayment) {
            getCartNote()
        }
    }, [])

    const getCartNote = async () => {
        const res1 = await getNote(cartData.id, '')
        const {response} = res1
        response.forEach((item) => {
            if (item.type === 'WAREHOUSE') {
                dispatch(
                    saleDraftOrderActions.updatePaymentData({
                        note1: item.value,
                    }),
                )
            }
            if (item.type === 'INTERNAL') {
                dispatch(
                    saleDraftOrderActions.updatePaymentData({
                        note3: item.value,
                    }),
                )
            }
            if (item.type === 'ACCOUNTING') {
                dispatch(
                    saleDraftOrderActions.updatePaymentData({
                        note2: item.value,
                    }),
                )
            }
        })
    }

    const reUpdateBillingMethod = (response: any = cartData) => {
        if (paymentData?.paymentMethod?.id) {
            cartUpdateCustomer(cartData.id, {
                productType: ProductTypeCode.HAS_UNIT_PRICE,
                paymentMethodId: paymentData.paymentMethod.id,
                customerId: response.customer.id,
                deliveryAddress: response.deliveryAddress,
                deliveryPhoneNumber: response.deliveryPhoneNumber,
            })
                .then(() => {})
                .catch((error) => {
                    console.log('error', error)
                })
        }
    }

    useEffect(() => {
        if (isPreparePayment) {
            orderListData(() => {
                loadCartDetail()
            })
        } else {
            loadCartDetail()
        }
    }, [flagReload])

    const isCanEdit = cartData.pickCartStatus === 'CHO_GUI_KH'

    // Handle Android back button press
    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => {
                onGoback()
                return true // Prevents default back action
            },
        )

        return () => backHandler.remove() // Cleanup on unmount
    }, [cartItems, isPreparePayment])

    useEffect(() => {
        if (customerRedux.customerId !== customer.id) {
            loadCartDetail()
        }
    }, [customerRedux])

    function getUniqueCategoryIds(cartItems: any[]): number[] {
        // Use a Set to store unique categoryId values
        const uniqueCategoryIds = new Set<number>()

        // Iterate through the cartItems and add categoryId to the Set
        cartItems.forEach((item) => {
            if (item.categoryId !== undefined && item.categoryId !== null) {
                uniqueCategoryIds.add(item.categoryId)
            }
        })

        // Convert the Set back to an array and return
        return Array.from(uniqueCategoryIds)
    }

    function groupByCategoryId(array) {
        const grouped = {}
        const orderKeys = [] // Mảng để lưu thứ tự xuất hiện của categoryId

        array.forEach((item) => {
            const categoryId = item.categoryId

            // Nếu categoryId chưa tồn tại, tạo mảng mới và lưu thứ tự
            if (!grouped[categoryId]) {
                grouped[categoryId] = []
                orderKeys.push(categoryId) // Lưu thứ tự xuất hiện
            }

            // Thêm item vào mảng tương ứng với categoryId
            grouped[categoryId].push(item)
        })

        // Trả về mảng theo đúng thứ tự xuất hiện
        return orderKeys.map((key) => grouped[key])
    }

    const syncListItemToReduxCart = async (response, isFirtLoad = false) => {
        const {cartItemsOrder, cartItems} = response
        const categoryId = cartItems[0].categoryId
        let cartItemsOrderArr =
            JSON.parse(cartItemsOrder)?.cartCategoriesOrder || []
        // if (isFirtLoad) {
        //     cartItemsOrderArr = (
        //         JSON.parse(cartItemsOrder)?.cartCategoriesOrder || []
        //     ).filter((value) => {
        //         return value.categoryId == categoryId
        //     })
        // } else {
        //     cartItemsOrderArr =
        //         JSON.parse(cartItemsOrder)?.cartCategoriesOrder || []
        // }
        setCartCategoriesOrder(cartItemsOrderArr)
        let DataMapping = []
        const {response: warehouseDataMapping} =
            (await getCategorySalesAdminWarehouse(cart.id)) || null
        let newcartItems = []
        let newOrderSubItem = []
        cartItems.forEach((cartItem) => {
            const type = cartItem.postType?.code || null
            if (type && warehouseDataMapping) {
                const warehouseCode =
                    (
                        warehouseDataMapping.find(
                            (item) => item.category?.id === categoryId,
                        ) || null
                    )?.warehouse?.code || null
                let data = null
                const subCartItems = cartItem.subCartItems || []
                switch (type) {
                    case 'SINGLE':
                        data = {
                            cartId: cart.id,
                            postId: cartItem.postId,
                            postQuantity: cartItem.postQuantity,
                            customerCartPostRequestList: [],
                            categoryId: cartItem.categoryId,
                            warehouseCode: warehouseCode,
                            postType: 'SINGLE',
                            promotionRequests: (
                                cartItem.validPromotions || []
                            ).map((item) => {
                                return {
                                    promotionId: item.id,
                                    promotionGiftRequests: (
                                        item.promotionGifts || []
                                    ).map((gift) => {
                                        console.log('gift9999', gift)
                                        return {
                                            giftId: gift.giftId,
                                            giftIsChosen: true,
                                            giftQuantity: gift.giftQuantity,
                                            promotionGiftId: gift.id,
                                            promotionGiftRequests: [],
                                        }
                                    }),
                                }
                            }),
                            arrRef: (cartItem.validPromotions || []).map(
                                (item) => {
                                    return item.id
                                },
                            ),
                        }
                        break
                    case 'GROUP':
                        data = {
                            cartId: cart.id,
                            postId: cartItem.postId,
                            postQuantity: cartItem.postQuantity,
                            customerCartPostRequestList: subCartItems.map(
                                (subCartItem) => {
                                    return {
                                        postId: subCartItem.postId,
                                        postQuantity: subCartItem.postQuantity,
                                        customerCartPostRequestList: [],
                                        unitPrice: subCartItem.unitPrice,
                                    }
                                },
                            ),
                            categoryId: cartItem.categoryId,
                            warehouseCode: warehouseCode,
                            postType: 'GROUP',
                            promotionRequests: (
                                cartItem.validPromotions || []
                            ).map((item) => {
                                return {
                                    promotionId: item.id,
                                    promotionGiftRequests: (
                                        item.promotionGifts || []
                                    ).map((gift) => {
                                        return {
                                            giftId: gift.giftId,
                                            giftIsChosen: false,
                                            giftQuantity: gift.quantity,
                                            promotionGiftId: gift.id,
                                            promotionGiftRequests: (
                                                gift.giftInfo?.subGiftInfos ||
                                                []
                                            )
                                                .map((subGiftInfo) => {
                                                    if (
                                                        subGiftInfo.subPost &&
                                                        subGiftInfo.subPost
                                                            .isChosenGift
                                                    ) {
                                                        return {
                                                            giftId: subGiftInfo
                                                                .subPost.id,
                                                            giftIsChosen: true,
                                                            giftQuantity:
                                                                subGiftInfo.subPostQuantity,
                                                            promotionGiftId:
                                                                gift.id,
                                                            promotionGiftRequests:
                                                                [],
                                                        }
                                                    }
                                                    return null
                                                })
                                                .filter(
                                                    (item) => item !== null,
                                                ),
                                        }
                                    }),
                                }
                            }),
                            arrRef: (cartItem.validPromotions || []).map(
                                (item) => {
                                    return item.id
                                },
                            ),
                        }
                        break
                    case 'COMBO':
                        data = {
                            cartId: cart.id,
                            postId: cartItem.postId,
                            postQuantity: cartItem.postQuantity,
                            customerCartPostRequestList: subCartItems.map(
                                (subCartItem) => {
                                    return {
                                        postId: subCartItem.postId,
                                        postQuantity: subCartItem.postQuantity,
                                        customerCartPostRequestList: [],
                                        unitPrice: subCartItem.unitPrice,
                                    }
                                },
                            ),
                            categoryId: cartItem.categoryId,
                            warehouseCode: warehouseCode,
                            postType: 'COMBO',
                            promotionRequests: (
                                cartItem.validPromotions || []
                            ).map((item) => {
                                return {
                                    promotionId: item.id,
                                    promotionGiftRequests: [],
                                }
                            }),
                            arrRef: (cartItem.validPromotions || []).map(
                                (item) => {
                                    return item.id
                                },
                            ),
                        }
                        break
                    default:
                        break
                }
                if (data) {
                    DataMapping.push(data)
                }
            }
        })
        console.log('DataMapping', JSON.stringify(DataMapping))
        // mapping thứ tự
        try {
            cartItemsOrderArr.forEach((catergory) => {
                const cartItemOrderList = catergory?.cartItemOrderList || []
                cartItemOrderList.forEach((cartItem) => {
                    const data =
                        DataMapping.find(
                            (value) => value.postId == cartItem.postId,
                        ) || null
                    let subCartItems = []
                    const subItemIdsArr = cartItem.subCartItemsOrder.map(
                        (element) => {
                            return element.postId
                        },
                    )
                    if (data) {
                        subItemIdsArr.forEach((element) => {
                            const subCartItem =
                                data.customerCartPostRequestList.find(
                                    (value) => value.postId == element,
                                ) || null
                            if (subCartItem) {
                                subCartItems.push(subCartItem)
                            }
                        })
                        newcartItems.push({
                            ...data,
                            customerCartPostRequestList: subCartItems,
                        })
                        newOrderSubItem = [
                            ...newOrderSubItem,
                            ...subCartItems.map((value) => {
                                return value.postId
                            }),
                        ]
                    }
                })
            })
        } catch (error) {
            newcartItems = DataMapping
        }
        dispatch(saleDraftOrderActions.updateOrderSubitem(newOrderSubItem))
        dispatch(saleDraftOrderActions.updateCarts(newcartItems))
    }

    //xử lý sắp xếp đơn hàng và update backend
    const orderListData = (callback: () => void) => {
        //update cho case soạn hộ
        if (dataSelected && dataSelected.length > 0) {
            getPickCartDetail(cart.id, true).then((res) => {
                const {cartItems} = res.response
                let dataForOrder = []
                const groupedData = groupByCategoryId(dataSelected)
                try {
                    groupedData.forEach((item) => {
                        let cartItemOrderList = []
                        item.forEach((i: any) => {
                            const itemCart =
                                cartItems.find(
                                    (cartItem) => cartItem.postId === i.postId,
                                ) || null
                            if (itemCart) {
                                const subItemIdsArr = (
                                    itemCart?.subCartItems || []
                                ).map((element) => {
                                    return element.postId
                                })
                                const orderIds = [...orderSubItem].filter(
                                    (element) => {
                                        return subItemIdsArr.includes(element)
                                    },
                                )
                                cartItemOrderList.push({
                                    postId: itemCart?.postId,
                                    postType: itemCart?.postType?.code,
                                    subCartItemsOrder: orderIds.map(
                                        (itemsubId) => {
                                            const itemCartSub =
                                                itemCart.subCartItems.find(
                                                    (cartItem) =>
                                                        cartItem.postId ===
                                                        itemsubId,
                                                ) || null
                                            return {
                                                postId:
                                                    itemCartSub?.postId || '',
                                                postType:
                                                    itemCartSub?.postType
                                                        ?.code || '',
                                                cartItemId:
                                                    itemCartSub?.cartItemId ||
                                                    '',
                                                subCartItemsOrder: [],
                                            }
                                        },
                                    ),
                                    cartItemId: itemCart?.cartItemId || '',
                                })
                            }
                        })
                        dataForOrder.push({
                            cartItemOrderList: cartItemOrderList,
                            categoryId: item[0].categoryId,
                        })
                    })
                } catch (error) {
                    console.log('ERROR2', error)
                }
                const cartItemsOrderData = {
                    cartCategoriesOrder: dataForOrder,
                    cartId: cart.id,
                }
                console.log(
                    'cartItemsOrderDataSSSSSS',
                    JSON.stringify(cartItemsOrderData),
                )
                updateOrderCart(cart.id, {
                    cartItemsOrder: JSON.stringify(cartItemsOrderData),
                })
                    .then((res) => {
                        callback()
                    })
                    .catch((err) => {
                        Alert.alert('Thông báo', 'Có lỗi xảy ra')
                        return []
                    })
            })
        } else {
            if (isPreparePayment) {
                getPickCartDetail(cart.id, true).then((res) => {
                    const {cartItemsOrder, cartItems} = res.response
                    const categoryId = cartItems[0].categoryId
                    const cartItemsOrderArr =
                        JSON.parse(cartItemsOrder)?.cartCategoriesOrder || []
                    // .filter((value) => {
                    //     return value.categoryId == categoryId
                    // })
                    cartItemsOrderArr.map((item) => {
                        if (
                            item.cartItemOrderList &&
                            Array.isArray(item.cartItemOrderList)
                        ) {
                            item.cartItemOrderList.forEach((cartItemOrder) => {
                                const cartItemOrderData = cartItems.find(
                                    (value) =>
                                        value.postId == cartItemOrder.postId,
                                )
                                if (cartItemOrderData) {
                                    cartItemOrder.cartItemId =
                                        cartItemOrderData.cartItemId
                                }
                            })
                        }
                    })
                    const cartItemsOrderData = {
                        cartCategoriesOrder: cartItemsOrderArr,
                        cartId: cart.id,
                    }
                    //mapping list này vào redux
                    syncListItemToReduxCart(res.response, true)
                    updateOrderCart(cart.id, {
                        cartItemsOrder: JSON.stringify(cartItemsOrderData),
                    })
                        .then((res) => {
                            callback()
                        })
                        .catch((err) => {
                            Alert.alert('Thông báo', 'Có lỗi xảy ra')
                            return []
                        })
                })
            } else {
                callback()
            }
        }
    }
    //sắp xếp lại list trước khi render
    const orderListItem = (cartItems, cartItemsOrder) => {
        let newcartItems = []
        try {
            const cartItemsOrderArr =
                JSON.parse(cartItemsOrder)?.cartCategoriesOrder
            if (
                cartItemsOrderArr.reduce(
                    (acc, item) => acc + item.cartItemOrderList.length,
                    0,
                ) !== cartItems.length ||
                cartItemsOrderArr.reduce(
                    (acc, item) => acc + item.cartItemOrderList.length,
                    0,
                ) == 0
            ) {
                return cartItems.map((i) => {
                    return {...i, ...{key: `${i.cartItemId}`}}
                })
            }
            cartItemsOrderArr.forEach((catergory) => {
                const cartItemOrderList = catergory?.cartItemOrderList || []
                cartItemOrderList.forEach((cartItem) => {
                    const data =
                        cartItems.find(
                            (value) => value.postId == cartItem.postId,
                        ) || null
                    let subCartItems = []
                    const subItemIdsArr = cartItem.subCartItemsOrder.map(
                        (element) => {
                            return element.postId
                        },
                    )
                    if (data) {
                        subItemIdsArr.forEach((element) => {
                            const subCartItem =
                                data.subCartItems.find(
                                    (value) => value.postId == element,
                                ) || null
                            if (subCartItem) {
                                subCartItems.push(subCartItem)
                            }
                        })
                        newcartItems.push({...data, subCartItems: subCartItems})
                    }
                })
            })
        } catch (error) {
            return cartItems.map((i) => {
                return {...i, ...{key: `${i.cartItemId}`}}
            })
        }
        return newcartItems.map((i) => {
            return {...i, ...{key: `${i.cartItemId}`}}
        })
    }

    //reload lại
    const loadCartDetail = () => {
        getDefaultCategoryData(cart.id)
            .then(({response}) => {
                if (response.length > 0) {
                    const dataDefault = response
                    getPickCartDetail(cart.id, true)
                        .then(async ({response}) => {
                            const {cartItems, customer, cartItemsOrder} =
                                response || {}
                            const newList = orderListItem(
                                cartItems,
                                cartItemsOrder,
                            )
                            syncListItemToReduxCart(response)
                            const uniqueCategoryIds =
                                getUniqueCategoryIds(cartItems)
                            uniqueCategoryIds.forEach((id) => {
                                updateSaleAdminWarehouse(id, dataDefault)
                            })
                            setCartItems(newList)
                            setCustomer(customer)
                            setBilling(response.billing)

                            dispatch(
                                saleDraftOrderActions.updateCustomer({
                                    name: customer.name,
                                    customerId: customer.id,
                                    deliveryAddress: response.deliveryAddress,
                                    deliveryPhoneNumber:
                                        response.deliveryPhoneNumber,
                                    phoneNumber:
                                        customer.phoneNumber1 ||
                                        customer.phoneNumber2,
                                    address: customer.address,
                                }),
                            )
                            dispatch(
                                saleDraftOrderActions.updatePaymentData({
                                    paymentMethod: response.paymentMethod,
                                }),
                            )
                            setCartData(response)
                            if (isPreparePayment) {
                                dispatch(
                                    saleDraftOrderActions.updateCartId(
                                        response.id,
                                    ),
                                )
                            }
                            // if (!flagCompleted) {
                            //     reUpdateBillingMethod(response)
                            // }
                        })
                        .catch(() => {
                            // setLoading(false)
                        })
                }
            })
            .catch(() => {})
    }

    const addAllNote = () => {
        addNote(cartData.id, {
            cartNoteType: 'WAREHOUSE',
            note: paymentData.note1,
        })
        addNote(cartData.id, {
            cartNoteType: 'ACCOUNTING',
            note: paymentData.note2,
        })
        addNote(cartData.id, {
            cartNoteType: 'INTERNAL',
            note: paymentData.note3,
        })
    }

    const updateCartBilling = (billing: boolean) => {
        cartUpdateBilling(cartData.id, billing)
    }

    const addNoteWithTimout = (id, data, timeout) => {
        return new Promise((resolve) => setTimeout(resolve, timeout)).then(
            () => {
                addNote(id, data)
            },
        )
    }

    const sendToCustomer = async () => {
        try {
            if (paymentData.note1) {
                await addNote(cartData.id, {
                    cartNoteType: 'WAREHOUSE',
                    note: paymentData.note1,
                })
            }

            if (paymentData.note2) {
                await addNote(cartData.id, {
                    cartNoteType: 'ACCOUNTING',
                    note: paymentData.note2,
                })
            }

            if (paymentData.note3) {
                await addNote(cartData.id, {
                    cartNoteType: 'INTERNAL',
                    note: paymentData.note3,
                })
            }

            // Gọi sau khi tất cả addNote đều đã chạy tuần tự xong
            await handleSendToCustomer()
        } catch (error) {
            console.error('Lỗi khi thêm ghi chú:', error)
            // Bạn có thể xử lý lỗi khác ở đây nếu cần
        }
    }
    const handleSendToCustomer = () => {
        cartSendToCustomer(cartData.id)
            .then((response) => {
                Alert.alert(
                    'Thông báo',
                    'Bạn có muốn xác nhận hộ khách hàng?',
                    [
                        {
                            text: 'Hủy',
                            onPress: () => {
                                // dispatch(saleDraftOrderActions.resetCart())
                                startFeature({
                                    feature: 'SalePaymentSuccess',
                                    params: {
                                        order: cartData,
                                        response: response,
                                    },
                                })
                            },
                        },
                        {
                            text: 'Đồng ý',
                            onPress: () => {
                                setFlagCompleted(true)
                                cartConfirmSendToCustomer(cartData.id, {
                                    billing: billing,
                                    buyerName: customer.name,
                                    buyerPhoneNumber:
                                        cartData.deliveryPhoneNumber,
                                    deliveryAddress: cartData.deliveryAddress,
                                })
                                // dispatch(saleDraftOrderActions.resetCart())
                                startFeature({
                                    feature: 'SalePaymentSuccess',
                                    params: {
                                        order: cartData,
                                        response: response,
                                    },
                                })
                            },
                        },
                    ],
                )
            })
            .catch((error) => {
                const STRING_NOT_ENOUGH1 = 'Số lượng tồn kho'
                const STRING_NOT_ENOUGH2 = 'không đủ, vui lòng kiểm tra lại'
                showToast({
                    duration: 10000,
                    description: error.error_message || 'Có lỗi xảy ra',
                    status: 'error',
                })
                if (
                    error.error_message.includes(STRING_NOT_ENOUGH1) &&
                    error.error_message.includes(STRING_NOT_ENOUGH2)
                ) {
                    Alert.alert('Thông báo', 'Bạn có muốn ghi nhận nhu cầu?', [
                        {
                            text: 'Hủy',
                            style: 'cancel',
                            onPress: () => {},
                        },
                        {
                            text: 'Đồng ý',
                            onPress: () => {
                                reUpdateBillingMethod(cartData)
                                recordSaleRequest(cartData.id)
                                    .then((response) => {
                                        showToast({
                                            description:
                                                'Ghi nhận nhu cầu thành công',
                                            status: 'success',
                                        })
                                        rootNavigation.current?.dispatch?.(
                                            StackActions.popToTop?.(),
                                        )
                                    })
                                    .catch(() => {
                                        showToast({
                                            duration: 10000,
                                            description:
                                                error.error_message ||
                                                'Có lỗi xảy ra',
                                            status: 'error',
                                        })
                                    })
                            },
                        },
                    ])
                }
            })
            .finally(() => {
                analytic.logEvent('click_purchase_order')
            })
    }

    useEffect(() => {
        orderListData(() => {
            loadCartDetail()
        })
    }, [cart])

    const [showSelectPaymentMethod, setShowSelectPaymentMethod] =
        useState(false)

    const changePaymentMethod = (method) => {
        if (method?.id !== cartData?.paymentMethod?.id) {
            cartUpdateCustomer(cartData.id, {
                productType: ProductTypeCode.HAS_UNIT_PRICE,
                paymentMethodId: method.id,
                customerId: customer.id,
                deliveryAddress: cartData.deliveryAddress,
                deliveryPhoneNumber: cartData.deliveryPhoneNumber,
            })
                .then(() => {
                    // loadCartDetail()
                    setCartData({
                        ...cartData,
                        paymentMethod: method,
                    })
                    dispatch(
                        saleDraftOrderActions.updatePaymentData({
                            paymentMethod: method,
                        }),
                    )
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
            <View style={{marginTop: 8}}>
                <View style={styles.footerContainer}>
                    <Text style={[styles.summaryText, {fontWeight: '500'}]}>
                        Phương thức thanh toán
                    </Text>
                    <BaseTouchable
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 4,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: 12,
                            backgroundColor:
                                isCanEdit && isEnablePaymentChange
                                    ? Colors.white
                                    : Colors.border2,
                        }}
                        disabled={!isCanEdit || !isEnablePaymentChange}
                        onPress={() => setShowSelectPaymentMethod(true)}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            {paymentData.paymentMethod.name || ''}
                        </Text>
                        <BaseIcon size={12} source={ic_arrow_down} />
                    </BaseTouchable>
                    <Text
                        style={[
                            styles.summaryText,
                            {fontWeight: '500', marginTop: 24},
                        ]}
                    >
                        Ghi chú
                    </Text>
                    <TextInput
                        ref={note1}
                        defaultValue={paymentData.note1}
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 4,
                            padding: 12,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            backgroundColor: Colors.white,
                        }}
                        key={2}
                        placeholder="Ghi chú cho nội bộ"
                        placeholderTextColor={Colors.text5}
                        onChangeText={(t) =>
                            dispatch(
                                saleDraftOrderActions.updatePaymentData({
                                    note1: t,
                                }),
                            )
                        }
                        onSubmitEditing={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'WAREHOUSE',
                                note: currentText,
                            })
                        }}
                        onBlur={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'WAREHOUSE',
                                note: currentText,
                            })
                        }}
                    />
                    <TextInput
                        ref={note2}
                        defaultValue={paymentData.note2}
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 12,
                            padding: 12,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            backgroundColor: Colors.white,
                        }}
                        key={1}
                        placeholder="Ghi chú cho kế toán"
                        placeholderTextColor={Colors.text5}
                        onChangeText={(t) =>
                            dispatch(
                                saleDraftOrderActions.updatePaymentData({
                                    note2: t,
                                }),
                            )
                        }
                        onSubmitEditing={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'ACCOUNTING',
                                note: currentText,
                            })
                        }}
                        onBlur={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'ACCOUNTING',
                                note: currentText,
                            })
                        }}
                    />
                    <TextInput
                        ref={note3}
                        defaultValue={paymentData.note3}
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 12,
                            padding: 12,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            backgroundColor: Colors.white,
                        }}
                        key={3}
                        placeholder="Ghi chú cho khách hàng"
                        placeholderTextColor={Colors.text5}
                        onChangeText={(t) =>
                            dispatch(
                                saleDraftOrderActions.updatePaymentData({
                                    note3: t,
                                }),
                            )
                        }
                        onSubmitEditing={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'INTERNAL',
                                note: currentText,
                            })
                        }}
                        onBlur={(e) => {
                            const currentText = e.nativeEvent.text
                            addNote(cartData.id, {
                                cartNoteType: 'INTERNAL',
                                note: currentText,
                            })
                        }}
                    />
                </View>
                <View
                    style={{
                        backgroundColor: isCanEdit ? '#FFFFFF' : Colors.border2,
                        marginHorizontal: 12,
                        padding: 16,
                        borderRadius: 16,
                    }}
                >
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text
                            style={{
                                fontWeight: '500',
                                fontSize: 14,
                                color: Colors.text3,
                            }}
                        >
                            Lấy hóa đơn <Text style={{color: 'red'}}>*</Text>
                        </Text>
                        <BaseTouchable
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 8,
                                paddingHorizontal: 12,
                                borderRadius: 10,
                            }}
                            onPress={() => {
                                setBilling(true)
                                updateCartBilling(true)
                                setShowNoteAlert(false)
                            }}
                            disabled={!isCanEdit}
                        >
                            <View
                                style={{
                                    height: 16,
                                    width: 16,
                                    borderRadius: 8,
                                    overflow: 'hidden',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor:
                                        billing !== true
                                            ? Colors.border2
                                            : 'transparent',
                                }}
                            >
                                <BaseIcon
                                    size={20}
                                    source={
                                        billing === true
                                            ? ic_checkbox
                                            : ic_un_checkbox
                                    }
                                />
                            </View>
                            <Text
                                style={{
                                    fontWeight: '400',
                                    fontSize: 14,
                                    color: Colors.text3,
                                }}
                            >
                                Có
                            </Text>
                        </BaseTouchable>
                        <BaseTouchable
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 8,
                                paddingHorizontal: 12,
                            }}
                            onPress={() => {
                                setBilling(false)
                                updateCartBilling(false)
                                setShowNoteAlert(false)
                            }}
                            disabled={!isCanEdit}
                        >
                            <View
                                style={{
                                    height: 16,
                                    width: 16,
                                    borderRadius: 8,
                                    overflow: 'hidden',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor:
                                        billing !== false
                                            ? Colors.border2
                                            : 'transparent',
                                }}
                            >
                                <BaseIcon
                                    size={20}
                                    source={
                                        billing === false
                                            ? ic_checkbox
                                            : ic_un_checkbox
                                    }
                                />
                            </View>
                            <Text
                                style={{
                                    fontWeight: '400',
                                    fontSize: 14,
                                    color: Colors.text3,
                                }}
                            >
                                Không
                            </Text>
                        </BaseTouchable>
                    </View>

                    {showNoteAlert && (
                        <Text
                            style={{
                                color: 'red',
                                fontWeight: '400',
                                fontSize: 10,
                                marginTop: 8,
                            }}
                        >
                            Lấy hoá đơn không được để trống
                        </Text>
                    )}
                </View>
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
                <View style={{height: 24}} />
            </View>
        )
    }

    const renderStatus = (status: string) => {
        const statusConfig = {
            CHO_GUI_KH: {
                text: 'Nháp',
                backgroundColor: '#FAFAFB', // Neutral/50
                borderColor: '#d9d9d9',
                textColor: '#262626', // Gray/gray-9
            },
            CHO_KH_XAC_NHAN: {
                text: 'Chờ KH xác nhận',
                backgroundColor: '#FFDF7E', // Yellow/200
                borderColor: '#d9d9d9',
                textColor: '#262626',
            },
            KH_XAC_NHAN: {
                text: 'KH đồng ý',
                backgroundColor: '#87C1A6', // Green/200
                borderColor: '#d9d9d9',
                textColor: '#262626',
            },
            KH_KHONG_XAC_NHAN: {
                text: 'KH từ chối',
                backgroundColor: '#ED969E', // Red/200
                borderColor: '#d9d9d9',
                textColor: '#262626',
            },
            HET_HAN: {
                text: 'Hết hạn',
                backgroundColor: '#EAEAEA', // Neutral/200
                borderColor: '#d9d9d9',
                textColor: '#262626',
            },
            TAT_CA: {
                text: 'Tất cả',
                backgroundColor: '#FAFAFB',
                borderColor: '#d9d9d9',
                textColor: '#262626',
            },
        }

        const config = statusConfig[status] || statusConfig['CHO_GUI_KH']

        return (
            <View
                style={{
                    backgroundColor: config.backgroundColor,
                    borderWidth: 1,
                    borderColor: config.borderColor,
                    borderRadius: 4,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    alignSelf: 'flex-start',
                }}
            >
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: config.textColor,
                        lineHeight: 20,
                    }}
                >
                    {config.text}
                </Text>
            </View>
        )
    }

    const renderHeader = () => {
        console.log('cartData', cartData)
        return (
            <>
                {isGotoOrderSaleTab && (
                    <View
                        style={{
                            padding: 12,
                            backgroundColor: Colors.white,
                            margin: 12,
                            marginTop: 8,
                            marginBottom: 0,
                            borderRadius: 12,
                            gap: 8,
                        }}
                    >
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontWeight: '600',
                                    color: Colors.text3,
                                }}
                            >
                                Trạng thái
                            </Text>
                            {renderStatus(
                                cartData.pickCartStatus || 'CHO_GUI_KH',
                            )}
                        </View>
                    </View>
                )}
                <View
                    style={{
                        padding: 12,
                        backgroundColor: Colors.white,
                        margin: 12,
                        marginTop: 8,
                        marginBottom: 0,
                        borderRadius: 12,
                        gap: 8,
                    }}
                >
                    <HStack style={{justifyContent: 'space-between'}}>
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '600',
                                color: Colors.text3,
                                flex: 1,
                            }}
                            numberOfLines={1}
                        >
                            {customer.name}
                        </Text>
                        {isCanEdit && (
                            <BaseTouchable
                                onPress={() => {
                                    startFeature({
                                        feature: 'SaleDraftOrder',
                                        params: {
                                            isEditMode: true,
                                            cartId: cart.id,
                                            title: 'Thay đổi khách hàng',
                                            callback: () => {
                                                loadCartDetail()
                                            },
                                        },
                                    })
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '500',
                                        color: Colors.orange,
                                    }}
                                >
                                    Thay đổi
                                </Text>
                            </BaseTouchable>
                        )}
                    </HStack>
                    <HStack>
                        <BaseIcon source={icPhoneBlack} size={20} />
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                                marginLeft: 8,
                            }}
                        >
                            {cartData?.deliveryPhoneNumber ||
                                customerRedux.phoneNumber}
                        </Text>
                    </HStack>
                    <HStack alignItems={'flex-start'}>
                        <BaseIcon source={icMapPointBlack} size={20} />
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                                marginLeft: 8,
                                flexShrink: 1,
                                flexWrap: 'wrap',
                            }}
                            numberOfLines={2}
                        >
                            {cartData?.deliveryAddress || 'Đang cập nhật'}
                        </Text>
                    </HStack>
                </View>
                <View style={styles.footerContainernew}>
                    <Text style={[styles.footerTitlenew]}>
                        Thông tin khách hàng
                    </Text>
                    <View style={styles.summaryRownew}>
                        <Text style={styles.summaryTextnew}>Người mua</Text>
                        <Text style={styles.summaryPricenew}>
                            {cartData?.customer?.name || 'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.summaryRownew}>
                        <Text style={styles.summaryTextnew}>Số điện thoại</Text>
                        <Text style={styles.summaryPricenew}>
                            {cartData?.customer?.phoneNumber1 ||
                                cartData?.customer?.phoneNumber2 ||
                                'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.summaryRownew}>
                        <Text style={styles.summaryTextnew}>Địa chỉ</Text>
                        <Text style={[styles.summaryPricenew]}>
                            {cartData?.customer?.address || 'Đang cập nhật'}
                        </Text>
                    </View>
                </View>
            </>
        )
    }
    const onGoback = () => {
        if (isPreparePayment) {
            if (isGotoOrderSaleTab) {
                rootNavigation.current.dispatch(StackActions.pop(1))
            } else {
                Alert.alert('Thông báo', 'Bạn có muốn xóa đơn hàng này?', [
                    {
                        text: 'Không',
                        onPress: () => {},
                    },
                    {
                        text: 'Có',
                        style: 'destructive',
                        onPress: () => {
                            rootNavigation.current.dispatch(StackActions.pop(1))
                        },
                    },
                ])
            }
        } else {
            const ids = cartItems.map((item) => item.cartItemId).join(',')
            if (ids.length > 0) {
                deleteAllItemInCart(ids)
                rootNavigation.current.dispatch(StackActions.pop(1))
            } else {
                rootNavigation.current.dispatch(StackActions.pop(1))
            }
        }
    }

    const deleteAllCart = () => {
        const idDelete = cartItems.map((item) => {
            return item.cartItemId
        })
        if (idDelete.length > 0) {
            deleteAllItemInCart(idDelete.join(','))
                .then((response) => {
                    startFeature({
                        feature: 'SaleSelectProduct',
                        params: {
                            cartId: cartData.id,
                            isGotoFromPayment: true,
                        },
                    })
                })
                .catch((error) => {
                    showToast({
                        duration: 10000,
                        description: error.error_message || 'Có lỗi xảy ra',
                        status: 'error',
                    })
                })
        } else {
            startFeature({
                feature: 'SaleSelectProduct',
                params: {
                    cartId: cartData.id,
                    isGotoFromPayment: true,
                },
            })
        }
    }

    function removeCartItem(array, cartItemId) {
        // Tạo bản sao của mảng để không thay đổi mảng gốc
        const result = []
        for (const category of array) {
            // Lọc ra các cart items không trùng với cartItemId cần xóa
            const filteredCartItems = category.cartItemOrderList.filter(
                (item) => item.cartItemId !== cartItemId,
            )
            const CartItem = []
            for (const item of filteredCartItems) {
                const itemFiltered = item.subCartItemsOrder.filter(
                    (subItem) => subItem.cartItemId !== cartItemId,
                )
                const newItem = {
                    ...item,
                    subCartItemsOrder: itemFiltered,
                }
                CartItem.push(newItem)
            }
            // Chỉ giữ lại category nếu cartItemOrderList không rỗng sau khi lọc
            if (CartItem.length > 0) {
                result.push({
                    ...category,
                    cartItemOrderList: filteredCartItems,
                })
            }
        }

        return result
    }

    //handle xoá item
    const handleDeleteCartItem = (item: any) => {
        const {cartItemId, postId} = item
        deleteCartItem(cartItemId).then(async () => {
            const newCartCategoriesOrder = removeCartItem(
                cartCategoriesOrder,
                cartItemId,
            )
            const cartItemsOrderData = {
                cartCategoriesOrder: newCartCategoriesOrder,
                cartId: cart.id,
            }
            updateOrderCart(cart.id, {
                cartItemsOrder: JSON.stringify(cartItemsOrderData),
            })
                .then()
                .catch((err) => {
                    Alert.alert('Thông báo', 'Có lỗi xảy ra')
                })
                .finally(() => {
                    dispatch(saleDraftOrderActions.removeFromCart(postId))
                    setCartCategoriesOrder(newCartCategoriesOrder)
                    loadCartDetail()
                })
        })
    }

    const handleBuy = () => {
        if (agreed) {
            if (billing !== false && billing !== true) {
                showToast({
                    description: 'Vui lòng chọn ghi chú lấy hóa đơn',
                    status: 'error',
                })
                setShowNoteAlert(true)
            } else {
                sendToCustomer()
            }
        } else {
            alert('Vui lòng đồng ý với chính sách của Việt Đăng')
        }
    }

    const handleAcceptOrder = () => {
        cartConfirmSendToCustomerAdminAccept(cartData.id, {
            billing: billing,
            buyerName: customer.name,
            buyerPhoneNumber: cartData.deliveryPhoneNumber,
            deliveryAddress: cartData.deliveryAddress,
        })
            .then(() => {})
            .catch((err) => {
                Alert.alert('Thông báo', 'Có lỗi xảy ra')
            })
            .finally(() => {
                loadCartDetail()
            })
    }

    const renderButtonBottom = () => {
        switch (cartData.pickCartStatus) {
            case 'CHO_GUI_KH':
                return (
                    <>
                        <View style={{gap: 8, flexDirection: 'row'}}>
                            {isPreparePayment && (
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
                                        deleteAllCart()
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.confirmTextBottom,
                                            {fontSize: 14},
                                        ]}
                                    >
                                        {isGotoOrderSaleTab
                                            ? 'Thêm sản phẩm'
                                            : 'Chọn thêm sản phẩm'}
                                    </Text>
                                </BaseTouchable>
                            )}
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
                                    handleBuy()
                                }}
                            >
                                <Text
                                    style={[
                                        styles.confirmTextBottom,
                                        {fontSize: isPreparePayment ? 14 : 16},
                                    ]}
                                >
                                    {isGotoOrderSaleTab
                                        ? 'Mua hàng'
                                        : `Mua hàng ${formatCurrency(
                                              cartData.finalTotalPrice || 0,
                                              'đ',
                                              (cartData.totalDiscount || 0) > 0,
                                          )}`}
                                </Text>
                            </BaseTouchable>

                            <BaseTouchable
                                style={[
                                    styles.buttonBottom,
                                    {
                                        backgroundColor: Colors.orange,
                                        borderRadius: 12,
                                        width: 40,
                                    },
                                ]}
                                onPress={() => setIsShowOptionSheet(true)}
                            >
                                <Text
                                    style={{
                                        fontSize: 24,
                                        marginBottom: 12,
                                        color: '#FFFFFF',
                                    }}
                                >
                                    ...
                                </Text>
                            </BaseTouchable>
                        </View>
                    </>
                )
            case 'CHO_KH_XAC_NHAN':
                return (
                    <>
                        <View style={{gap: 8, flexDirection: 'row'}}>
                            {isPreparePayment && (
                                <BaseTouchable
                                    style={[
                                        styles.buttonBottom,
                                        {
                                            backgroundColor: 'red',
                                            borderRadius: 12,
                                            flex: 1,
                                        },
                                    ]}
                                    onPress={() => {
                                        setShowConfirmActionForRefuse(true)
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.confirmTextBottom,
                                            {fontSize: 14},
                                        ]}
                                    >
                                        Từ chối hộ KH
                                    </Text>
                                </BaseTouchable>
                            )}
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
                                    setShowConfirmActionForAccept(true)
                                }}
                            >
                                <Text
                                    style={[
                                        styles.confirmTextBottom,
                                        {fontSize: isPreparePayment ? 14 : 16},
                                    ]}
                                >
                                    Đồng ý hộ KH
                                </Text>
                            </BaseTouchable>
                            <BaseTouchable
                                style={[
                                    styles.buttonBottom,
                                    {
                                        backgroundColor: Colors.orange,
                                        borderRadius: 12,
                                        width: 40,
                                    },
                                ]}
                                onPress={() => setIsShowOptionSheet(true)}
                            >
                                <Text
                                    style={{
                                        fontSize: 24,
                                        marginBottom: 12,
                                        color: '#FFFFFF',
                                    }}
                                >
                                    ...
                                </Text>
                            </BaseTouchable>
                        </View>
                    </>
                )
            default:
                return (
                    <BaseTouchable
                        style={[
                            styles.buttonBottom,
                            {
                                backgroundColor: Colors.orange,
                                borderRadius: 12,
                                marginTop: 8,
                            },
                        ]}
                        onPress={() => {
                            setIsShowOptionSheet(false)
                            setShowConfirmAction(true)
                        }}
                    >
                        <Text
                            style={[
                                styles.confirmTextBottom,
                                {fontSize: isPreparePayment ? 14 : 16},
                            ]}
                        >
                            Đặt lại
                        </Text>
                    </BaseTouchable>
                )
        }
    }

    const renderConfirmActionSheet = () => {
        return (
            <Actionsheet
                isOpen={showConfirmAction}
                onClose={() => setShowConfirmAction(false)}
            >
                <ConfirmActionSheet
                    onClose={() => setShowConfirmAction(false)}
                    selectedItem={'REWRITE_ORDER'}
                    onConfirm={() => {
                        setShowConfirmAction(false)
                        handleRewriteOrder()
                    }}
                />
            </Actionsheet>
        )
    }

    const renderConfirmActionForRefuseSheet = () => {
        return (
            <Actionsheet
                isOpen={showConfirmActionForRefuse}
                onClose={() => setShowConfirmActionForRefuse(false)}
            >
                <ConfirmActionSheet
                    onClose={() => setShowConfirmActionForRefuse(false)}
                    selectedItem={'REFUSE_ORDER'}
                    onConfirm={() => {
                        setShowConfirmActionForRefuse(false)
                        handleRefuseOrder()
                    }}
                />
            </Actionsheet>
        )
    }

    const renderConfirmActionForAcceptSheet = () => {
        return (
            <Actionsheet
                isOpen={showConfirmActionForAccept}
                onClose={() => setShowConfirmActionForAccept(false)}
            >
                <ConfirmActionSheet
                    onClose={() => setShowConfirmActionForAccept(false)}
                    selectedItem={'ACCEPT_ORDER'}
                    onConfirm={() => {
                        setShowConfirmActionForAccept(false)
                        handleAcceptOrder()
                    }}
                />
            </Actionsheet>
        )
    }

    const handleRefuseOrder = () => {
        const id = cartData.id
        refuseOrder(id)
            .then(({response}) => {
                loadCartDetail()
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleRewriteOrder = () => {
        const id = cartData.id
        cloneOrder(id)
            .then(({response}) => {
                if (response) {
                    dispatch(saleDraftOrderActions.resetCart())
                    backToTop()
                    startFeature({
                        feature: 'SalePayment',
                        params: {
                            cart: {
                                id: response,
                                customer: {
                                    name: '',
                                    phone: '',
                                    address: '',
                                },
                            },
                            isGotoSelectProduct: true,
                            isPreparePayment: true,
                        },
                    })
                } else {
                    Alert.alert('Lỗi', 'Soạn hộ lại đơn thất bại')
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const renderOptionSheet = () => {
        return (
            <Actionsheet
                isOpen={isShowOptionSheet}
                onClose={() => setIsShowOptionSheet(false)}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={[styles.sheetWrapper, {gap: 10}]}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Chọn hành động
                            </Text>
                            <BaseTouchable
                                onPress={() => {
                                    setIsShowOptionSheet(false)
                                }}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <BaseTouchable
                            customStyle={[
                                styles.buttonContainer,
                                {
                                    borderColor: '#F5F5F5',
                                },
                            ]}
                            onPress={() => {
                                setIsShowOptionSheet(false)
                                setShowConfirmAction(true)
                            }}
                        >
                            <Text style={styles.txtTitle}>Sao chép</Text>
                        </BaseTouchable>
                        <View style={{height: 30}} />
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    return (
        <View style={styles.container}>
            <Header
                title="Thanh toán"
                onPressGoBack={async () => {
                    onGoback()
                }}
            />
            <FlatList
                contentContainerStyle={{
                    paddingBottom: safeAreaInset.bottom + 12,
                }}
                data={cartItems}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={useMemo(
                    () => renderFooter(),
                    [cartData, showSelectPaymentMethod, billing, showNoteAlert],
                )}
                style={styles.productListContainer}
                renderItem={useCallback(
                    ({item, index}) => {
                        const prevItem = cartItems[index - 1] || null
                        return (
                            <View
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
                                        {item.categoryName}
                                    </Text>
                                )}
                                <Swipeable
                                    enabled={isCanEdit}
                                    renderRightActions={(progress, dragX) => (
                                        <BaseTouchable
                                            style={{
                                                backgroundColor: 'red',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                width: 32,
                                                marginTop: 16,
                                            }}
                                            onPress={() => {
                                                handleDeleteCartItem(item)
                                            }}
                                        >
                                            <BaseIcon
                                                size={20}
                                                source={icTrash}
                                                tintColor={Colors.white}
                                            />
                                        </BaseTouchable>
                                    )}
                                >
                                    <OrderProductItemCard
                                        handleDeleteCartItem={
                                            handleDeleteCartItem
                                        }
                                        isDisable={!isCanEdit}
                                        isPayment={true}
                                        item={item}
                                        onPressAddition={() => {}}
                                        gotoPromotion={() => {
                                            startFeature({
                                                feature: 'SelectPromotion',
                                                params: {
                                                    dataItemCart: item,
                                                    allCart: cartData,
                                                    cartId: isCanEdit
                                                        ? cart.id
                                                        : undefined,
                                                    disableEdit: !isCanEdit,
                                                },
                                            })
                                        }}
                                        reload={loadCartDetail}
                                    />
                                </Swipeable>
                            </View>
                        )
                    },
                    [cartItems],
                )}
            />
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
                        {`Tổng tiền hàng (${cartData.totalCartItem}) sản phẩm`}
                    </Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(
                            cartData.totalPrice || 0,
                            'đ',
                            (cartData.totalDiscount || 0) > 0,
                        )}
                    </Text>
                </View>
                {/* <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phí giao hàng</Text>
                    <Text style={styles.summaryPrice}>{formatCurrency(0)}</Text>
                </View> */}
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phiếu giảm giá</Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(
                            cartData.totalDiscount || 0,
                            'đ',
                            false,
                        )}
                    </Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Tổng thanh toán</Text>
                    <Text style={styles.summaryPrice}>
                        {formatCurrency(
                            cartData.finalTotalPrice || 0,
                            'đ',
                            (cartData.totalDiscount || 0) > 0,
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
                {renderButtonBottom()}
            </VStack>
            {renderSelectPaymentMethod()}
            {renderConfirmActionSheet()}
            {renderOptionSheet()}
            {renderConfirmActionForRefuseSheet()}
            {renderConfirmActionForAcceptSheet()}
        </View>
    )
}

const styles = StyleSheet.create({
    txtTitle: {
        color: '#121212',
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
    },
    buttonContainer: {
        height: 45,
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        paddingLeft: 12,
        borderColor: '#F5F5F5',
        backgroundColor: '#F5F5F5',
    },
    closeButton: {
        padding: 8,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 0,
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
        borderRadius: 12, // Optional, to add some spacing between buttons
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

export default memo(PaymentScreenForListedCart)
