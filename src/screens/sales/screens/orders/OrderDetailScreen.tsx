import {INavigatorProps} from '@/types'
import {FC, memo, useCallback, useEffect, useState} from 'react'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import {
    ScrollView,
    StyleSheet,
    View,
    Text,
    FlatList,
    TextInput,
} from 'react-native'
import Header from '../../../setting/components/Header'
import {
    backToTop,
    Colors,
    formatCurrency,
    formatDate,
    rootNavigation,
    showToast,
    Spacing,
    startFeature,
} from '@/common'
import {Actionsheet, ArrowDownIcon, Checkbox} from 'native-base'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    arrow_right_edit_info,
    icHeart,
    icHeartActive,
    ic_account,
    ic_arrow_down,
    ic_arrow_right,
    ic_close_modal,
    ic_map,
    ic_mastercard,
    ic_ticket_sale,
} from '@/assets'
import {BaseImage} from '@/components'
import {useTranslation} from 'react-i18next'
import PaymentProductItemCard from '../../components/PaymentProductItemCard'
import OrderStatusSheet from '../../components/OrderStatusSheet'
import OrderNoteSheet from '../../components/OrderNoteSheet'
import CustomerReceivedActionSheet from '../../components/CustomerReceivedActionSheet'
import SelectTimeSheet from '../../components/SelectTimeSheet'
import CancelOrderSheet from '../../components/CancelOrderSheet'
import {
    cancelDocument,
    getDocumentInfo,
    getDocumentNote,
    getDocumentProducts,
} from './helpers'
import {StackActions, useFocusEffect} from '@react-navigation/native'
import OrderProductItemCard from './components/OrderProductItemCard'
import {getPickCartDetail} from '../cart/helpers'
import {
    formatPickCartStatus,
    pickCartStatusColor,
} from '@/common/utils/CartTypeUtil'
import {SalePickCartStatusCode} from '@/core'
import {useSelector} from 'react-redux'

const OrderDetailScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {t} = useTranslation()
    const safeAreaInset = useSafeAreaInsets()

    const {idDocument, idOrder} = params || {}
    const shouldBackToRoot = params.shouldBackToRoot || false

    const [isFavorite, setFavorite] = useState(false)
    const [showStatus, setShowStatus] = useState(false)
    const [showNote, setShowNote] = useState(false)
    const [showCustomerReceived, setShowCustomerReceived] = useState(false)
    const [showSelectTime, setShowSelectTime] = useState(false)
    const [showCancelOrder, setShowCancelOrder] = useState(false)

    const [orderData, setOrderData] = useState<any>(null)
    const [orderNotes, setOrderNotes] = useState<[] | null>([])
    const [orderProducts, setOrderProducts] = useState<any>(null)
    const [showReorderButtons, setShowReorderButtons] = useState(false)

    const flagReload = useSelector(
        (state: RootState) => state.saleDraftOrder.flagReload,
    )

    useEffect(() => {
        reloadData()
    }, [])

    useEffect(() => {
        reloadData()
    }, [flagReload])

    const reloadData = () => {
        Promise.allSettled([getPickCartDetail(idOrder, true)])
            .then(onSuccess)
            .catch(() => {})
    }

    useEffect(() => {
        const status = orderData?.orderStatus || 'BugCanXuLy'
        if (status === 'Cancel') {
            setShowReorderButtons(true)
        } else {
            setShowReorderButtons(false)
        }
    }, [orderData])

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
                const {cartItems} = response || {}
                setOrderData(response)
                setOrderProducts(cartItems)
            } else if (index === 1) {
                // setOrderProducts(response)
            } else if (index === 2) {
                // setOrderNotes(response)
            }
        })
    }

    const renderStatusSheet = () => {
        return (
            <Actionsheet
                isOpen={showStatus}
                onClose={() => {
                    setShowStatus(false)
                }}
            >
                <OrderStatusSheet
                    statusData={orderData?.orderHistory || []}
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
                <OrderNoteSheet
                    notesData={orderNotes}
                    onPressClose={() => setShowNote(false)}
                />
            </Actionsheet>
        )
    }

    const renderCustomerReceivedSheet = () => {
        return (
            <Actionsheet
                isOpen={showCustomerReceived}
                onClose={() => {
                    setShowCustomerReceived(false)
                }}
            >
                <CustomerReceivedActionSheet />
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
        orderNotes?.forEach((item) => {
            const countAll = Object.keys(item).length - 2
            if (item.type === 'ACCOUNTING') {
                accounting = item[`${countAll}`]?.value
            } else if (item.type === 'INTERNAL') {
                internal = item[`${countAll}`]?.value
            } else {
                customer = item[`${countAll}`]?.value
            }
        })
        if (internal) {
            note++
        }
        if (accounting) {
            note++
        }
        if (customer) {
            note++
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

    const renderHeader = ({showStatusSheet, showNoteSheet}) => {
        return (
            <View style={{paddingHorizontal: 12}}>
                <View style={styles.containerHeader}>
                    <Text style={styles.txtTitle}>
                        <Text style={{color: Colors.text2}}>Mã đơn:</Text>
                        <Text style={{color: '#121212'}}>{` #${
                            orderData?.id || ''
                        }`}</Text>
                    </Text>
                    <Text style={styles.txtTitle}>
                        <Text style={{color: Colors.text2}}>Ngày đặt:</Text>
                        <Text style={{color: '#121212'}}>{` ${
                            orderData?.createOrderDate
                                ? formatDate(orderData.createOrderDate)
                                : 'N/A'
                        }`}</Text>
                    </Text>
                </View>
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
                                {
                                    color: pickCartStatusColor(
                                        orderData?.pickCartStatus ||
                                            SalePickCartStatusCode.CHO_GUI_KH,
                                    ),
                                    borderColor: pickCartStatusColor(
                                        orderData?.pickCartStatus ||
                                            SalePickCartStatusCode.CHO_GUI_KH,
                                    ),
                                },
                            ]}
                        >
                            {formatPickCartStatus(orderData?.pickCartStatus) ||
                                'N/A'}
                        </Text>
                    </View>
                    {/* <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={[styles.txtTitle, {color: Colors.orange}]}>
                            Xem chi tiết
                        </Text>
                        <BaseIcon source={ic_arrow_right} size={16} />
                    </View> */}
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
                            {formatCurrency(orderData?.totalDiscount ?? 0)}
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
                            {orderData?.customer?.name ?? ''}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Số điện thoại</Text>
                        <Text style={styles.summaryPrice}>
                            {orderData?.customer?.phoneNumber1 ??
                                orderData?.customer?.phoneNumber2 ??
                                'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Địa chỉ</Text>
                        <Text style={[styles.summaryPrice]}>
                            {orderData?.customer?.address ?? 'Đang cập nhật'}
                        </Text>
                    </View>
                    <View style={styles.line2} />
                    <Text style={[styles.footerTitle, {marginTop: 12}]}>
                        Thông tin giao hàng
                    </Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Số điện thoại</Text>
                        <Text style={styles.summaryPrice}>
                            {orderData?.deliveryPhoneNumber ?? ''}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>
                            Địa chỉ Giao hàng
                        </Text>
                        <Text style={styles.summaryPrice}>
                            {orderData?.deliveryAddress ?? ''}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryText}>Lấy hoá đơn</Text>
                        <Text style={[styles.summaryPrice]}>
                            {orderData?.billing === true ? 'Có' : 'Không'}
                        </Text>
                    </View>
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
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            {orderData?.paymentMethod?.name || ''}
                        </Text>
                        {/* <BaseIcon size={12} source={ic_arrow_down} /> */}
                    </BaseTouchable>
                </View>
                <View style={{height: 100}} />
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
                icRight={isFavorite ? icHeartActive : icHeart}
                onPressRight={() => {
                    setFavorite(!isFavorite)
                }}
            />
            <FlatList
                data={orderProducts || []}
                ListHeaderComponent={() =>
                    renderHeader({
                        showStatusSheet: () => setShowStatus(true),
                        showNoteSheet: () => setShowNote(true),
                    })
                }
                ListFooterComponent={() => renderFooter()}
                style={styles.productListContainer}
                renderItem={(item) => (
                    <View style={{paddingHorizontal: 12, marginTop: 12}}>
                        <OrderProductItemCard
                            item={item.item}
                            onPressAddition={() => {}}
                            gotoPromotion={() => {
                                startFeature({
                                    feature: 'SelectPromotion',
                                    params: {
                                        dataItemCart: item.item,
                                        allCart: orderData,
                                    },
                                })
                            }}
                        />
                    </View>
                )}
            />
            <View
                style={[
                    styles.addToCart,
                    {paddingBottom: 12 + safeAreaInset.bottom},
                ]}
            >
                {showReorderButtons ? (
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
                )}
                <BaseTouchable
                    style={styles.button}
                    // onPress={() => setShowCustomerReceived(true)}
                    onPress={() => alert('Tính năng đang phát triển')}
                >
                    <Text style={styles.confirmText}>KH đã nhận hàng</Text>
                </BaseTouchable>
            </View>
            {renderStatusSheet()}
            {renderNoteSheet()}
            {renderCustomerReceivedSheet()}
            {renderSelectTimeSheet()}
            {renderCancelOrderSheet()}
        </View>
    )
}

const styles = StyleSheet.create({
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
    containerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 0,
        gap: 12,
        width: '100%',
        height: 21,
        marginTop: 12,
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
})

export default memo(OrderDetailScreen)
