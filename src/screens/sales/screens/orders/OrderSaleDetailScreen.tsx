import {
    ic_arrow_right,
    icHeart,
    icHeartActive,
    ic_edit_profile,
    ic_checkbox,
    ic_un_checkbox,
    ic_arrow_down,
    icPhoneBlack,
    icMapPointBlack,
} from '@/assets'
import {
    backToTop,
    Colors,
    formatCurrency,
    rootNavigation,
    showToast,
    startFeature,
} from '@/common'
import {pickCartStatusColorSale} from '@/common/utils/CartTypeUtil'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Authentication} from '@/core'
import {useAnalytic} from '@/core/analytic'
import {INavigatorProps} from '@/types'
import {StackActions} from '@react-navigation/native'
import {Actionsheet} from 'native-base'
import SelectPaymentMethodSheet from '../../components/SelectPaymentMethodSheet'
import React, {FC, memo, useEffect, useRef, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    Keyboard,
    TouchableOpacity,
    KeyboardAvoidingView,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useSelector} from 'react-redux'
import Header from '../../../setting/components/Header'
import CancelOrderSheet from '../../components/CancelOrderSheet'
import CustomerReceivedActionSheet from '../../components/CustomerReceivedActionSheet'
import OrderInfoSheet from '../../components/OrderInfoSheet'
import OrderNoteSheet from '../../components/OrderNoteSheet'
import OrderStatusSheet from '../../components/OrderStatusSheet'
import SelectTimeSheet from '../../components/SelectTimeSheet'
import {
    getDocumentProductDetail,
    getDocumentProductDetailCustomer,
    updateDocumentDeliveryInfo,
    updatePaymentMethod,
} from '../cart/helpers'
import OrderProductItemCard from './components/OrderProductItemCard'
import {
    cancelDocument,
    getConfigPaymentMethod,
    getDocumentInfo,
    getDocumentNote,
    getHistoryInfo,
    getHistoryLogs,
} from './helpers'
import {getDocumentOrder, getNote} from '@/screens/managerSetting/helpers'
import SelectShippingAddressSheet from '../../components/SelectShippingAddressSheet'

const OrderSaleDetailScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {t} = useTranslation()
    const safeAreaInset = useSafeAreaInsets()

    const {idDocument, idOrder} = params || {}
    const shouldBackToRoot = params.shouldBackToRoot || false

    const [isFavorite, setFavorite] = useState(false)
    const [showStatus, setShowStatus] = useState(false)
    const [showNote, setShowNote] = useState(false)
    const [showInfo, setShowInfo] = useState(false)
    const [showCustomerReceived, setShowCustomerReceived] = useState(false)
    const [showSelectTime, setShowSelectTime] = useState(false)
    const [showCancelOrder, setShowCancelOrder] = useState(false)

    const [orderData, setOrderData] = useState<any>(null)
    const [orderNotes, setOrderNotes] = useState<any[] | null>([])
    const [orderProducts, setOrderProducts] = useState<any>([])
    const [dataCart, setDataCart] = useState<any>(null)
    const [documentInfo, setDocumentInfo] = useState<any>(null)
    const [disableButton, setDisableButton] = useState(true)
    const [editMode, setEditMode] = useState(false)
    const [phoneNumber, setPhoneNumber] = useState('')
    const [phoneError, setPhoneError] = useState('')
    const [deliveryAddress, setDeliveryAddress] = useState('')
    const [billing, setBilling] = useState(false)
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
        documentInfo?.paymentMethod || null,
    )
    const [showAddressSheet, setShowAddressSheet] = useState(false)
    const [showPaymentMethodSheet, setShowPaymentMethodSheet] = useState(false)
    const [showNoteAlert, setShowNoteAlert] = useState(false)
    const analytic = useAnalytic()
    const scrollViewRef = useRef<ScrollView>(null)
    const [shippingAddressList, setShippingAddressList] = useState<any>([])
    const [isEnablePaymentChange, setIsEnablePaymentChange] = useState(false)
    // const flagReload = useSelector(
    //     (state: RootState) => state.saleDraftOrder.flagReload,
    // )

    useEffect(() => {
        getConfigPaymentMethodConfig()
    }, [])

    // useEffect(() => {
    //     reloadData()
    // }, [flagReload])

    useEffect(() => {
        if (idDocument) {
            reloadData()
        }
    }, [idDocument])

    useEffect(() => {
        if (documentInfo) {
            setPhoneNumber(documentInfo?.buyerPhoneNumber || '')
            setDeliveryAddress(documentInfo?.deliveryAddress || '')
            setBilling(documentInfo?.billing === true)
        }
    }, [documentInfo])

    const getConfigPaymentMethodConfig = async () => {
        // Try to get payment config, but continue if it fails
        let dataConfigPayment = null
        let enable = false
        try {
            const configResponse = await getConfigPaymentMethod()
            dataConfigPayment = configResponse?.response || configResponse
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

    const reloadData = () => {
        // Vào từ thông báo có document id
        if (Authentication.getAuthn().accountType !== 'CUSTOMER') {
            Promise.allSettled([
                getDocumentProductDetail(idDocument),
                getDocumentInfo(idDocument),
                getDocumentNote(idDocument, 'ACCOUNTING'),
                getDocumentNote(idDocument, 'WAREHOUSE'),
                getDocumentNote(idDocument, 'INTERNAL'),
            ])
                .then(onSuccess)
                .catch(() => {})
        } else {
            Promise.allSettled([
                getDocumentProductDetailCustomer(idOrder),
                getDocumentInfo(idDocument),
                getDocumentNote(idDocument, 'ACCOUNTING'),
                getDocumentNote(idDocument, 'WAREHOUSE'),
                getDocumentNote(idDocument, 'INTERNAL'),
            ])
                .then(onSuccess)
                .catch(() => {})
        }
    }

    const orderListItem = (response) => {
        if (!response) {
            return
        }
        const cartItems = response.cartResponse?.cartItems || []
        const cartItemsOrder = response.cartItemsOrder || null
        const categoryId = cartItems[0]?.categoryId || null
        let newcartItems = []
        const cartItemsOrderArr =
            JSON.parse(cartItemsOrder)?.cartCategoriesOrder || []
        const cartItemOrderListOfCategoryMain =
            cartItemsOrderArr.filter(
                (item) => item.categoryId === categoryId,
            )?.[0]?.cartItemOrderList || []
        if (
            cartItemsOrderArr.length === 0 ||
            cartItemOrderListOfCategoryMain.length !== cartItems.length
        ) {
            setOrderProducts(cartItems)
            return
        }

        try {
            cartItemsOrderArr.forEach((catergory) => {
                const cartItemOrderList = catergory?.cartItemOrderList || []
                console.log(
                    'LOG: cartItemOrderList',
                    JSON.stringify(cartItemOrderList),
                    JSON.stringify(cartItems),
                )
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
                        newcartItems.push({
                            ...data,
                            subCartItems: subCartItems,
                        })
                    }
                })
            })
            setOrderProducts(newcartItems)
        } catch (error) {
            setOrderProducts(cartItems)
        }
    }

    const onSuccess = (listResult: any[]) => {
        const response1 =
            Authentication.getAuthn().accountType !== 'CUSTOMER'
                ? listResult[0].value.response
                : listResult[0].value.response[0]
        const response2 = listResult[1].value.response
        const response3 = listResult[2].value.response
        const response4 = listResult[3].value.response
        const response5 = listResult[4].value.response

        if (response1?.orderStatus === 'DaDongBoS1SAP') {
            setDisableButton(false)
        }
        setDataCart(response1)
        setDocumentInfo(response2)
        setOrderData(response1)
        setDocumentInfo(response2)
        orderListItem(response1 || null)
        setSelectedPaymentMethod(response2?.paymentMethod || null)
        setShippingAddressList(response2?.customerShippingAddressList || [])
        setOrderNotes([
            {list: response3, type: 'ACCOUNTING'},
            {list: response4, type: 'WAREHOUSE'},
            {list: response5, type: 'INTERNAL'},
        ])
        // if (response2?.warehouse?.id) {
        //     getDataWithWarehouse(response2?.warehouse?.id)
        // }
    }

    // const getDataWithWarehouse = (idWarehouse: number) => {
    //     getInventoryByWarehouseId
    // }

    const renderStatusSheet = () => {
        const mainStatus =
            dataCart?.orderStatusNameCustomer ?? dataCart?.orderStatusName
        return (
            <Actionsheet
                isOpen={showStatus}
                onClose={() => {
                    setShowStatus(false)
                }}
            >
                <OrderStatusSheet
                    mainStatus={mainStatus}
                    statusData={documentInfo?.orderHistory || []}
                    onPressClose={() => setShowStatus(false)}
                />
            </Actionsheet>
        )
    }

    const renderNoteSheet = () => {
        return (
            <Actionsheet
                isOpen={showNote}
                onClose={() => {
                    setShowNote(false)
                }}
            >
                {Authentication.getAuthn().accountType === 'CUSTOMER' ? (
                    <OrderNoteSheet
                        type="customer"
                        notesData={orderNotes}
                        onPressClose={() => setShowNote(false)}
                        documentId={idDocument}
                        reload={() => reloadData()}
                    />
                ) : (
                    <OrderNoteSheet
                        type="sale"
                        notesData={orderNotes}
                        onPressClose={() => setShowNote(false)}
                        documentId={idDocument}
                        reload={() => reloadData()}
                    />
                )}
            </Actionsheet>
        )
    }

    const renderInfoSheet = () => {
        return (
            <Actionsheet
                isOpen={showInfo}
                onClose={() => {
                    setShowInfo(false)
                }}
            >
                <OrderInfoSheet
                    documentInfo={documentInfo}
                    onPressClose={() => setShowInfo(false)}
                />
            </Actionsheet>
        )
    }

    const renderCustomerReceivedSheet = () => {
        if (Authentication.getAuthn().accountType === 'CUSTOMER') return
        return (
            <Actionsheet
                isOpen={showCustomerReceived}
                onClose={() => {
                    setShowCustomerReceived(false)
                }}
            >
                <CustomerReceivedActionSheet
                    idDocument={documentInfo?.idDocument}
                    onClose={() => {
                        setShowCustomerReceived(false)
                    }}
                    onUpdated={() => {
                        reloadData()
                    }}
                    isDisabled={orderData?.orderStatus !== 'DaDongBoS1SAP'}
                    documentInfo={documentInfo}
                />
            </Actionsheet>
        )
    }

    const renderSelectTimeSheet = () => {
        return (
            <Actionsheet
                isOpen={showSelectTime}
                onClose={() => {
                    setShowSelectTime(false)
                }}
            >
                <SelectTimeSheet
                    onSelectDate={(date) => {
                        setShowSelectTime(false)
                    }}
                    onClose={() => {
                        setShowSelectTime(false)
                    }}
                />
            </Actionsheet>
        )
    }

    const cancelOrder = (reason: string) => {
        // alert(reason)
        cancelDocument(idDocument, reason, orderData.orderStatus)
            .then(({response}) => {
                setShowCancelOrder(false)
                showToast({title: 'Huỷ thành công', status: 'success'})
                rootNavigation.current?.canGoBack?.() &&
                    rootNavigation.current?.dispatch?.(
                        StackActions.popToTop?.(),
                    )
            })
            .catch(() => {
                showToast({title: 'Có lỗi xảy ra', status: 'error'})
            })
    }

    const renderCancelOrderSheet = () => {
        return (
            <Actionsheet
                isOpen={showCancelOrder}
                onClose={() => {
                    setShowCancelOrder(false)
                }}
            >
                <CancelOrderSheet
                    onPressClose={() => setShowCancelOrder(false)}
                    onSendCancel={(reason) => {
                        cancelOrder(reason)
                    }}
                />
            </Actionsheet>
        )
    }

    const renderOrderNoteText = (orderNotes: any) => {
        let internal = null
        let accounting = null
        let customer = null
        let note = 0

        // Cập nhật logic mới với customer
        if (Authentication.getAuthn().accountType === 'CUSTOMER') {
            orderNotes?.forEach((item) => {
                const countAll = Object.keys(item).length
                if (item.type === 'ACCOUNTING') {
                    accounting = item[`${countAll}`]?.value
                } else if (item.type === 'INTERNAL') {
                    internal = item[`${countAll}`]?.value
                } else {
                    customer = item[`${countAll}`]?.value
                }
            })
            const item = orderNotes.find((i) => i.type === 'INTERNAL')
            if (item && item.type === 'INTERNAL') {
                const latestNotePick =
                    item?.list?.find?.((i) => i.isCartNotes)?.cartNotes?.[0]
                        ?.value || ''

                const filterNoteCart = item?.list?.filter?.(
                    (i) => !i.isCartNotes,
                )
                const latestNoteCart =
                    filterNoteCart?.[filterNoteCart.length - 1]?.value

                if (latestNotePick) {
                    note++
                }
                if (latestNoteCart) {
                    note++
                }
            }
        } else {
            orderNotes?.forEach((item) => {
                const countAll = Object.keys(item).length - 1
                if (item.type === 'ACCOUNTING') {
                    accounting = item.list?.[`${countAll}`]?.value
                } else if (item.type === 'INTERNAL') {
                    internal = item.list?.[`${countAll}`]?.value
                } else {
                    customer = item.list?.[`${countAll}`]?.value
                }
            })
            // Giữ logic cũ với sale
            if (internal) {
                note++
            }
            if (accounting) {
                note++
            }
            if (customer) {
                note++
            }
        }

        return (
            <Text
                style={[
                    styles.txtTitle,
                    {
                        color: Colors.text3,
                        fontWeight: note > 0 ? '500' : '200',
                    },
                ]}
            >
                {note > 0 ? ` Có ${note} ghi chú` : ` Không có ghi chú`}
            </Text>
        )
    }

    const renderHeader = ({showStatusSheet, showNoteSheet, showInfoSheet}) => {
        return (
            <View style={{paddingHorizontal: 12}}>
                <BaseTouchable
                    style={styles.btnContainer}
                    onPress={showInfoSheet}
                >
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={[styles.txtTitle, {color: Colors.text3}]}>
                            Thông tin đơn hàng
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <BaseIcon source={ic_arrow_right} size={16} />
                    </View>
                </BaseTouchable>
                <BaseTouchable
                    style={styles.btnContainer}
                    onPress={showStatusSheet}
                >
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={[styles.txtTitle, {color: Colors.text2}]}>
                            Trạng thái:
                        </Text>
                        <Text
                            style={[
                                styles.txtOrderCartTypeMain,
                                styles.processingText,
                                orderData?.orderStatus ?? {
                                    color: pickCartStatusColorSale(
                                        orderData?.orderStatus,
                                    ),
                                    borderColor: pickCartStatusColorSale(
                                        orderData?.orderStatus,
                                    ),
                                },
                            ]}
                        >
                            {dataCart?.orderStatusNameCustomer ??
                                dataCart?.orderStatusName}
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <BaseIcon source={ic_arrow_right} size={16} />
                    </View>
                </BaseTouchable>
                <BaseTouchable
                    style={styles.btnContainer}
                    onPress={showNoteSheet}
                >
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={[styles.txtTitle, {color: Colors.text2}]}>
                            Ghi chú:
                        </Text>

                        {renderOrderNoteText(orderNotes)}
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={[styles.txtTitle, {color: Colors.orange}]}>
                            Xem chi tiết
                        </Text>
                        <BaseIcon source={ic_arrow_right} size={16} />
                    </View>
                </BaseTouchable>
            </View>
        )
    }

    const renderFooter = () => {
        return (
            <>
                <View style={styles.footerContainer}>
                    <Text style={styles.footerTitle}>Tóm tắt đơn hàng</Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>
                            {`Tổng tiền hàng (${
                                orderProducts?.cartResponse?.cartItems
                                    ?.length || '1'
                            } sản phẩm)`}
                        </Text>
                        <Text style={styles.summaryPrice}>
                            {formatCurrency(orderData?.totalPrice ?? 0)}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Phiếu giảm giá</Text>
                        <Text style={styles.summaryPrice}>
                            {formatCurrency(
                                (orderData?.finalTotalPrice ?? 0) -
                                    (orderData?.totalPrice ?? 0),
                            )}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text
                            style={[styles.summaryText, {color: Colors.text3}]}
                        >
                            Tổng thanh toán
                        </Text>
                        <Text
                            style={[
                                styles.summaryPrice,
                                {color: Colors.orange},
                            ]}
                        >
                            {formatCurrency(orderData?.finalTotalPrice ?? 0)}
                        </Text>
                    </View>
                    <View style={styles.line2} />
                    <Text style={[styles.footerTitle, {marginTop: 12}]}>
                        Thông tin khách hàng
                    </Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Người mua</Text>
                        <Text style={styles.summaryPrice}>
                            {documentInfo?.partner?.name || 'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Số điện thoại</Text>
                        <Text style={styles.summaryPrice}>
                            {documentInfo?.partner?.phoneNumber1 ||
                                documentInfo?.partner?.phoneNumber2 ||
                                'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Địa chỉ</Text>
                        <Text style={[styles.summaryPrice]}>
                            {documentInfo?.partner?.address || 'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.line2} />
                    <Text style={[styles.footerTitle, {marginTop: 12}]}>
                        Thông tin giao hàng
                    </Text>

                    {editMode ? (
                        <>
                            <View
                                style={{
                                    height: 46,
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: phoneError
                                        ? Colors.red
                                        : Colors.border2,
                                    backgroundColor: Colors.white,
                                    marginTop: 8,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    padding: 12,
                                }}
                            >
                                <BaseIcon size={24} source={icPhoneBlack} />
                                <TextInput
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '400',
                                        color: Colors.text3,
                                        marginLeft: 8,
                                        flex: 1,
                                        padding: 0, // Add padding 0 to fix text not showing on Android
                                    }}
                                    placeholderTextColor={Colors.text2}
                                    value={phoneNumber}
                                    onChangeText={(text) => {
                                        setPhoneNumber(text)
                                        setPhoneError('')
                                    }}
                                    keyboardType="numeric"
                                    placeholder="Nhập số điện thoại"
                                />
                            </View>
                            {phoneError ? (
                                <Text style={styles.errorText}>
                                    {phoneError}
                                </Text>
                            ) : null}

                            <TouchableOpacity
                                style={{
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: Colors.border2,
                                    backgroundColor: Colors.white,
                                    marginTop: 8,
                                    flexDirection: 'row',
                                    alignItems: 'flex-start',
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
                                        color: deliveryAddress
                                            ? Colors.text3
                                            : Colors.text2,
                                        marginLeft: 8,
                                        flex: 1,
                                    }}
                                    numberOfLines={3}
                                >
                                    {deliveryAddress || 'Nhập địa chỉ'}
                                </Text>
                            </TouchableOpacity>

                            {(orderData?.orderStatus === 'ChoDongBoS1SAP' ||
                                orderData?.orderStatus === 'BugCanXuLy') && (
                                <View
                                    style={{
                                        backgroundColor: '#FFFFFF',
                                        marginTop: 12,
                                        padding: 16,
                                        borderRadius: 16,
                                        borderWidth: 1,
                                        borderColor: Colors.border2,
                                    }}
                                >
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontWeight: '500',
                                                fontSize: 14,
                                                color: Colors.text3,
                                            }}
                                        >
                                            Lấy hóa đơn{' '}
                                            <Text style={{color: 'red'}}>
                                                *
                                            </Text>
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
                                                setShowNoteAlert(false)
                                            }}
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
                                                setShowNoteAlert(false)
                                            }}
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
                            )}
                        </>
                    ) : (
                        <>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryText}>
                                    Số điện thoại
                                </Text>
                                <Text style={styles.summaryPrice}>
                                    {documentInfo?.buyerPhoneNumber ||
                                        'Đang cập nhật'}
                                </Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryText}>
                                    Địa chỉ Giao hàng
                                </Text>
                                <Text style={styles.summaryPrice}>
                                    {documentInfo?.deliveryAddress ||
                                        'Đang cập nhật'}
                                </Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryText}>
                                    Lấy hoá đơn
                                </Text>
                                <Text style={[styles.summaryPrice]}>
                                    {documentInfo?.billing === true
                                        ? 'Có'
                                        : 'Không'}
                                </Text>
                            </View>
                        </>
                    )}
                    <View style={styles.line2} />
                    <Text
                        style={[
                            styles.summaryText,
                            {marginTop: 12, fontWeight: '500'},
                        ]}
                    >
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
                            backgroundColor: isEnablePaymentChange
                                ? Colors.white
                                : Colors.border2,
                        }}
                        disabled={!isEnablePaymentChange}
                        onPress={() =>
                            editMode && setShowPaymentMethodSheet(true)
                        }
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            {editMode
                                ? selectedPaymentMethod?.name ||
                                  'Chọn phương thức thanh toán'
                                : documentInfo?.paymentMethod?.name ||
                                  'Đang cập nhật'}
                        </Text>
                        {editMode && (
                            <BaseIcon size={12} source={ic_arrow_down} />
                        )}
                    </BaseTouchable>
                    <Actionsheet
                        isOpen={showAddressSheet}
                        onClose={() => setShowAddressSheet(false)}
                    >
                        <SelectShippingAddressSheet
                            isOpen={showAddressSheet}
                            addressList={shippingAddressList}
                            selectedAddress={deliveryAddress}
                            onClose={() => setShowAddressSheet(false)}
                            onPress={(item) => {
                                setDeliveryAddress(item.addressDetail)
                                setShowAddressSheet(false)
                            }}
                        />
                    </Actionsheet>
                </View>
            </>
        )
    }

    const onReorderPress = () => {
        // setShowCancelOrder(true)
        alert(1)
    }

    const onCancelPress = () => {
        setShowCancelOrder(true)
    }

    const handleCustomerReceived = () => {
        analytic.logEvent('click_order_received')
        setShowCustomerReceived(true)
    }

    return (
        <View style={styles.container}>
            <Header
                title="Chi tiết đơn hàng"
                onPressGoBack={() => {
                    if (shouldBackToRoot) {
                        backToTop()
                    } else {
                        rootNavigation.current?.goBack()
                    }
                }}
                // icRight={isFavorite ? icHeartActive : icHeart}
                icRight={
                    !editMode &&
                    Authentication.getAuthn().accountType !== 'CUSTOMER' &&
                    orderData?.orderStatus !== 'DaDongBoS1SAP' &&
                    orderData?.orderStatus !== 'Cancel'
                        ? ic_edit_profile
                        : null
                }
                onPressRight={() => {
                    // setFavorite(!isFavorite)
                    if (
                        !editMode &&
                        Authentication.getAuthn().accountType !== 'CUSTOMER'
                    ) {
                        setEditMode(true)
                        scrollViewRef.current?.scrollToEnd({animated: true})
                    }
                }}
            />
            <KeyboardAvoidingView behavior="padding" style={{flex: 1}}>
                <ScrollView
                    ref={scrollViewRef}
                    style={styles.productListContainer}
                >
                    {/* Header Component */}
                    {renderHeader({
                        showStatusSheet: () => setShowStatus(true),
                        showNoteSheet: () => setShowNote(true),
                        showInfoSheet: () => setShowInfo(true),
                    })}

                    {/* Product Items */}
                    {(orderProducts || []).map((item, index) => (
                        <View
                            key={`product-${index}`}
                            style={{paddingHorizontal: 12, marginTop: 12}}
                        >
                            <OrderProductItemCard
                                item={item}
                                onPressAddition={() => {}}
                                gotoPromotion={() => {
                                    startFeature({
                                        feature: 'SelectPromotion',
                                        params: {
                                            dataItemCart: item,
                                            allCart: orderData,
                                            disableEdit: true,
                                        },
                                    })
                                }}
                            />
                        </View>
                    ))}

                    {/* Footer Component */}
                    {renderFooter()}
                    <View style={{height: 150}} />
                </ScrollView>
            </KeyboardAvoidingView>
            {!disableButton && (
                <View style={[styles.addToCart]}>
                    {/* {showReorderButtons ? (
                    <BaseTouchable
                        style={[
                            styles.button,
                            {backgroundColor: Colors.orange},
                        ]}
                        // onPress={() => {
                        //     onReorderPress()
                        // }}
                        onPress={() => alert('Tính năng đang phát triển')}
                    >
                        <Text
                            style={[styles.cancelText, {color: Colors.white}]}
                        >
                            Đặt lại
                        </Text>
                    </BaseTouchable>
                ) : (
                    <BaseTouchable
                        style={styles.button}
                        onPress={() => {
                            onCancelPress()
                        }}
                    >
                        <Text style={styles.cancelText}>Hủy đơn</Text>
                    </BaseTouchable>
                )} */}
                    {Authentication.getAuthn().accountType === 'STAFF' && (
                        <BaseTouchable
                            style={[
                                styles.button,
                                {opacity: disableButton ? 0.5 : 1},
                            ]}
                            disabled={disableButton}
                            onPress={handleCustomerReceived}
                        >
                            <Text style={styles.confirmText}>
                                KH đã nhận hàng
                            </Text>
                        </BaseTouchable>
                    )}
                </View>
            )}
            {renderStatusSheet()}
            {renderNoteSheet()}
            {renderCustomerReceivedSheet()}
            {renderSelectTimeSheet()}
            {renderCancelOrderSheet()}
            {renderInfoSheet()}

            {/* Payment Method Selection Sheet */}
            <Actionsheet
                isOpen={showPaymentMethodSheet}
                onClose={() => setShowPaymentMethodSheet(false)}
            >
                <SelectPaymentMethodSheet
                    onPress={(item) => {
                        setShowPaymentMethodSheet(false)
                        setSelectedPaymentMethod(item)
                    }}
                    isOpen={showPaymentMethodSheet}
                    paymentMethod={selectedPaymentMethod || {}}
                    onClose={() => setShowPaymentMethodSheet(false)}
                />
            </Actionsheet>

            {/* Edit Mode Bottom Buttons */}
            {editMode && (
                <View
                    style={[
                        styles.editButtonsContainer,
                        {paddingBottom: 12 + safeAreaInset.bottom},
                    ]}
                >
                    <BaseTouchable
                        style={styles.cancelButton}
                        onPress={() => {
                            setEditMode(false)
                            // Reset form values to original
                            setPhoneNumber(documentInfo?.buyerPhoneNumber || '')
                            setDeliveryAddress(
                                documentInfo?.deliveryAddress || '',
                            )
                            setBilling(documentInfo?.billing === true)
                        }}
                    >
                        <Text style={styles.cancelButtonText}>Đóng</Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[styles.saveButton]}
                        onPress={async () => {
                            // Validate phone number first
                            const hasSpecialChars = /[^0-9]/.test(
                                phoneNumber.trim(),
                            )
                            if (!phoneNumber.trim()) {
                                setPhoneError('Vui lòng nhập số điện thoại')
                                return
                            } else if (
                                phoneNumber.trim().length < 4 ||
                                phoneNumber.trim().length > 13 ||
                                hasSpecialChars
                            ) {
                                setPhoneError(
                                    'Số điện thoại không đúng định dạng',
                                )
                                return
                            }

                            // Here you would call an API to update the order
                            // Update documentInfo with the edited values
                            if (documentInfo) {
                                await updateDocumentDeliveryInfo(idDocument, {
                                    buyerName:
                                        documentInfo?.partner?.name || '',
                                    buyerPhoneNumber: phoneNumber,
                                    deliveryAddress: deliveryAddress,
                                    billing: billing,
                                })
                                await updatePaymentMethod(
                                    idDocument,
                                    selectedPaymentMethod?.id,
                                )

                                documentInfo.buyerPhoneNumber = phoneNumber
                                documentInfo.deliveryAddress = deliveryAddress
                                documentInfo.billing = billing
                                documentInfo.paymentMethod =
                                    selectedPaymentMethod
                                await reloadData()
                            }

                            showToast({
                                title: 'Lưu thành công',
                                status: 'success',
                            })
                            setEditMode(false)
                        }}
                    >
                        <Text style={styles.saveButtonText}>Lưu</Text>
                    </BaseTouchable>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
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
    editButtonsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 12,
        gap: 12,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    cancelButton: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
    },
    saveButton: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.orange,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text3,
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
    inputField: {
        flex: 1,
        borderWidth: 1,
        borderColor: Colors.border2,
        borderRadius: 8,
        padding: 8,
        fontSize: 14,
        color: Colors.text3,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
        marginLeft: 4,
    },
    paymentMethodSheetHeader: {
        width: '100%',
        padding: 16,
        alignItems: 'center',
    },
    paymentMethodSheetTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text1,
    },
    paymentMethodList: {
        width: '100%',
        paddingHorizontal: 16,
    },
    paymentMethodItem: {
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border2,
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
    line2: {
        height: 1,
        flex: 1,
        marginTop: 12,
        backgroundColor: Colors.backgroundColor2,
    },
    productListContainer: {
        flex: 1,
        gap: 12,
        minHeight: 45,
        backgroundColor: 'transparent',
    },
    txtTitle: {
        fontWeight: '500',
        fontSize: 14,
        flexGrow: 0,
    },
    txtOrderCartTypeMain: {
        color: Colors.orange,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.orange,
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 5,
        paddingTop: 3,
        height: 20,
        textAlign: 'center',
        marginLeft: 4,
    },
    btnContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        height: 45,
        borderColor: '#CBCBCB',
        borderWidth: 0.5,
        borderRadius: 12,
        alignItems: 'center',
        padding: 12,
        marginTop: 12,
    },
    processingText: {
        color: '#0DCAF0',
        borderColor: '#0DCAF0',
    },
})

export default memo(OrderSaleDetailScreen)
