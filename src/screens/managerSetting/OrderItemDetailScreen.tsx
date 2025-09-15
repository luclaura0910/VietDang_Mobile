import React, {FC, useEffect, useMemo, useState} from 'react'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import Header from '../setting/components/Header'
import {
    backToTop,
    Colors,
    DATE_FORMAT,
    formatCurrency,
    formatDate,
    formatDateNoti,
    rootNavigation,
    showToast,
} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import {StackActions} from '@react-navigation/native'
import {Actionsheet} from 'native-base'
import {useTranslation} from 'react-i18next'
import OrderNoteSheet from '../sales/components/OrderNoteSheet'
import CancelOrderSheet from './components/CancelOrderSheet'
import OrderProductItemCard from './components/OrderProductItemCard'
import {
    cancelDocument,
    getDocumentOrder,
    getHistoryInfo,
    getHistoryLogs,
    getNote,
} from './helpers'
// import OrderProductItemCard from '../sales/screens/orders/components/OrderProductItemCard'
import {Authentication} from '@/core'
import {ScrollView, StyleSheet, Text, View} from 'react-native'
import {
    ic_close_modal,
    ic_status_cart,
    ic_status_pick,
    ic_status_processing,
    ic_status_success,
    icArrowLeft,
} from '@/assets'

const DEFAULT_STATUS_LIST_MAIN = [
    {
        statusName: 'Yêu cầu đặt hàng thành công',
        createDate: '',
        icon: ic_status_cart,
        shortName: 'Đặt hàng thành công',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý (1/1 Hoàn thành)',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Hoàn thành đặt đơn hàng',
        createDate: '',
        icon: ic_status_success,
        shortName: 'Đã xử lý',
        isActive: false,
    },
]
const DEFAULT_STATUS_LIST_PICK = [
    {
        statusName: 'Soạn hộ',
        createDate: '',
        icon: ic_status_pick,
        shortName: 'Đã soạn hộ',
        isActive: false,
    },
    {
        statusName: 'Yêu cầu đặt hàng thành công',
        createDate: '',
        icon: ic_status_cart,
        shortName: 'Đặt hàng thành công',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý (1/1 Hoàn thành)',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Hoàn thành đặt đơn hàng',
        createDate: '',
        icon: ic_status_success,
        shortName: 'Đã xử lý',
        isActive: false,
    },
]

const DEFAULT_STATUS_LIST_PICK_ADMIN_ACCEPT = [
    {
        statusName: 'Soạn hộ',
        createDate: '',
        icon: ic_status_pick,
        shortName: 'Đã soạn hộ',
        isActive: false,
    },
    {
        statusName: 'Đồng ý hộ Khách hàng',
        createDate: '',
        icon: ic_status_cart,
        shortName: 'Đã đồng ý',
        isActive: false,
    },
    {
        statusName: 'Yêu cầu đặt hàng thành công',
        createDate: '',
        icon: ic_status_cart,
        shortName: 'Đặt hàng thành công',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Đang xử lý (1/1 Hoàn thành)',
        createDate: '',
        icon: ic_status_processing,
        shortName: 'Đang xử lý',
        isActive: false,
    },
    {
        statusName: 'Hoàn thành đặt đơn hàng',
        createDate: '',
        icon: ic_status_success,
        shortName: 'Đã xử lý',
        isActive: false,
    },
]
interface Props {
    orderId: number
    shouldBackToRoot?: boolean
}

const OrderItemDetailScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const safeAreaInset = useSafeAreaInsets()
    const [isOpenOrderCode, setIsOpenOrderCode] = useState(false)
    const [isOpenStatus, setIsOpenStatus] = useState(false)
    const [isOpenNotes, setIsOpenNotes] = useState(false)
    const [isOpenAdditionProducts, setIsOpenAdditionProducts] = useState(false)

    const [dataInfo, setDataInfo] = useState<any>({})
    const [priceQuoteLog, setLog] = useState([])
    const [listProduct, setListProduct] = useState([])
    const [noteData, setNoteData] = useState<{type: string; list: any[]}[]>([
        {type: '', list: []},
    ])
    const [listStatus, setListStatus] = useState<[]>([])
    const [latestStatus, setLatestStatus] = useState({})
    const [cartType, setCartType] = useState('MAIN')
    const [cartData, setCartData] = useState<any>({})
    const [showCancelOrder, setShowCancelOrder] = useState(false)

    const {t} = useTranslation()
    useEffect(() => {
        Promise.allSettled([
            getHistoryLogs(params?.orderId),
            getNote(params?.orderId),
            getHistoryInfo(params?.orderId),
            getDocumentOrder(params?.orderId),
        ])
            .then(onSuccess)
            .catch(() => {})
    }, [])

    useEffect(() => {
        setCartType(dataInfo.baseCartType)
        if (priceQuoteLog) {
            // thêm if, giữ logic phía dưới
            if (dataInfo.baseCartType === 'MAIN') {
                const mappedResult = DEFAULT_STATUS_LIST_MAIN.map(
                    (item, index) => {
                        if (index < priceQuoteLog.length) {
                            return {
                                statusName: priceQuoteLog[index].statusName,
                                createDate: priceQuoteLog[index].createDate,
                                icon: item.icon,
                                shortName: item.shortName,
                                isActive: true,
                            }
                        }
                        return item
                    },
                )
                setListStatus(mappedResult)
                setLatestStatus(mappedResult[priceQuoteLog?.length - 1])
            } else if (dataInfo.baseCartType === 'PICK') {
                let newDefault =
                    priceQuoteLog.length > DEFAULT_STATUS_LIST_PICK.length
                        ? DEFAULT_STATUS_LIST_PICK_ADMIN_ACCEPT
                        : DEFAULT_STATUS_LIST_PICK

                const mappedResult = newDefault.map((item, index) => {
                    if (index < priceQuoteLog.length) {
                        return {
                            statusName: priceQuoteLog[index].statusName,
                            createDate: priceQuoteLog[index].createDate,
                            icon: item.icon,
                            shortName: item.shortName,
                            isActive: true,
                        }
                    }
                    return item
                })
                setListStatus(mappedResult)
                setLatestStatus(mappedResult[priceQuoteLog.length - 1])
            }
        }
    }, [priceQuoteLog, dataInfo])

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
                setLog(response)
            }
            if (index === 1 && response?.length)
                setNoteData([
                    {
                        type: 'INTERNAL',
                        list: response,
                    },
                ])
            if (index === 2) {
                setDataInfo(response)
            }
            if (index === 3) {
                setCartData(response ? response[0] : {})
                setListProduct(
                    response ? response[0].cartResponse?.cartItems ?? [] : [],
                )
            }
        })
    }

    // const mockData = [
    //     {id: 1, type: 'single'},
    //     {id: 2, type: 'combo'},
    //     {id: 3, type: 'group'},
    // ]

    const renderOrderCode = () => {
        return (
            <View style={styles.rowItemContainer}>
                <Text style={styles.rowItemTitle}>{`Mã đơn: `}</Text>
                <Text style={styles.rowItemValue}>
                    {dataInfo?.orderId ? `#${dataInfo?.orderId}` : ''}
                </Text>
                <BaseTouchable
                    style={styles.rowItemDisclosure}
                    onPress={() => {
                        setIsOpenOrderCode(true)
                    }}
                >
                    <View style={styles.rowItemDisclosure}>
                        <Text style={styles.rowItemDisclosureText}>
                            Xem chi tiết
                        </Text>
                        <BaseIcon source={icArrowLeft} size={16} />
                    </View>
                </BaseTouchable>
            </View>
        )
    }

    const renderStatus = () => {
        return (
            <View style={styles.rowItemContainer}>
                <Text style={styles.rowItemTitle}>{`Trạng thái: `}</Text>
                {/* <Text style={styles.rowStatusText}>{priceQuoteLog[priceQuoteLog.length - 1]?.statusName || ''}</Text> */}
                <Text style={styles.rowStatusText}>
                    {latestStatus?.shortName ?? 'Đã xử lý'}
                </Text>
                <BaseTouchable
                    style={styles.rowItemDisclosure}
                    onPress={() => {
                        setIsOpenStatus(true)
                    }}
                >
                    <View style={styles.rowItemDisclosure}>
                        <Text style={styles.rowItemDisclosureText}>
                            Xem chi tiết
                        </Text>
                        <BaseIcon source={icArrowLeft} size={16} />
                    </View>
                </BaseTouchable>
            </View>
        )
    }

    const countedNote = useMemo(() => {
        let result = 0
        const latestNotePick =
            noteData?.[0]?.list?.find?.((i: any) => i.isCartNotes)
                ?.cartNotes?.[0]?.value || ''

        const filterNoteCart = noteData?.[0]?.list?.filter?.(
            (i: any) => !i.isCartNotes,
        )
        const latestNoteCart =
            filterNoteCart?.[filterNoteCart.length - 1]?.value

        if (latestNotePick) {
            result++
        }
        if (latestNoteCart) {
            result++
        }
        return result
    }, [noteData])

    const renderNotes = () => {
        return (
            <View style={styles.rowItemContainer}>
                <Text style={styles.rowItemTitle}>{`Ghi chú: `}</Text>
                <Text
                    style={[
                        styles.rowItemValue,
                        {
                            fontWeight: noteData?.length > 0 ? '500' : '200',
                        },
                    ]}
                >
                    {countedNote
                        ? ` Có ${countedNote} ghi chú`
                        : 'không có ghi chú'}
                </Text>
                <BaseTouchable
                    style={styles.rowItemDisclosure}
                    onPress={() => {
                        setIsOpenNotes(true)
                    }}
                >
                    <View style={styles.rowItemDisclosure}>
                        <Text style={styles.rowItemDisclosureText}>
                            Xem chi tiết
                        </Text>
                        <BaseIcon source={icArrowLeft} size={16} />
                    </View>
                </BaseTouchable>
            </View>
        )
    }

    const [additionProducts, setAdditionProducts] = useState([])

    const renderOrderItemList = () => {
        return (
            <View style={styles.productListContainer}>
                {listProduct.map((item: any) => {
                    // Any any :((((
                    return (
                        <OrderProductItemCard
                            key={item.id}
                            item={item}
                            onPressAddition={() => {
                                if (item.postType.code === 'GROUP')
                                    setAdditionProducts(
                                        item.subCartItems[0].subCartItems[0]
                                            .subCartItems,
                                    )
                                else if (item.postType.code === 'COMBO')
                                    setAdditionProducts(
                                        item.subCartItems[0].subCartItems,
                                    )
                                else {
                                    setAdditionProducts([])
                                }
                                setIsOpenAdditionProducts(true)
                            }}
                        />
                    )
                })}
            </View>
        )
    }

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
            <View
                style={[
                    styles.descriptionContainer,
                    {marginBottom: safeAreaInset.bottom + 12},
                ]}
            >
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Tóm tắt đơn hàng
                    </Text>
                    {renderDescriptionRow(
                        'Tổng tiền hàng',
                        formatCurrency(cartData?.totalPrice || 0),
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Phí giao hàng',
                        'Đang cập nhật',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Phiếu giảm giá',
                        formatCurrency(
                            (cartData?.finalTotalPrice || 0) -
                                (cartData?.totalPrice || 0),
                        ),
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Tổng thanh toán',
                        formatCurrency(cartData?.finalTotalPrice || 0),
                        styles.descRowValue,
                        [styles.descRowValue, {color: Colors.orange}],
                    )}
                </View>
                <View style={styles.line}></View>
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Thông tin nhận hàng
                    </Text>
                    {renderDescriptionRow(
                        'Người mua',
                        dataInfo?.buyerName || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Số điện thoại',
                        dataInfo?.buyerPhoneNumber || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Địa chỉ giao hàng',
                        dataInfo?.deliveryAddress || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Lấy hoá đơn',
                        'Đang cập nhật',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                </View>
                <View style={styles.line}></View>
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Thông tin thanh toán
                    </Text>
                    {renderDescriptionRow(
                        'Hình thức thanh toán',
                        dataInfo?.paymentMethodName || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Mã số thuế',
                        'Đạng cập nhật',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Tỉ giá',
                        dataInfo?.exchangeRate?.rate || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Đơn vị thanh toán',
                        dataInfo?.exchangeRateCode || '',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                </View>
            </View>
        )
    }

    const renderOrderCodeSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenOrderCode}
                onClose={() => {
                    setIsOpenOrderCode(false)
                }}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={styles.sheetWrapper}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Thông tin đơn hàng
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenOrderCode(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        {renderDescriptionRow(
                            'Mã đơn',
                            dataInfo?.orderId ? `#${dataInfo?.orderId}` : '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Sale phụ trách',
                            dataInfo?.nameStaff || '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'ID sale',
                            dataInfo?.staffId || '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Ngày tạo đơn',
                            dataInfo?.createOrderDate
                                ? formatDate(
                                      dataInfo?.createOrderDate,
                                      DATE_FORMAT.long,
                                  )
                                : '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Mã nhóm đơn',
                            dataInfo?.orderGroupCode
                                ? `#${dataInfo?.orderGroupCode}`
                                : '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Mã chứng từ S1',
                            'Đang cập nhật',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Mã chứng từ ở app',
                            dataInfo?.idDocument || '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                        {renderDescriptionRow(
                            'Kho',
                            dataInfo?.warehouse?.name || '',
                            styles.descRowTitle,
                            styles.descRowValue,
                        )}
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderStatusItem = ({icon, itemQuoteLog, index}) => {
        return (
            <>
                <View style={styles.statusContainer}>
                    <BaseImage source={icon} style={styles.statusIcon} />
                    <View
                        style={{
                            flex: 1,
                        }}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                itemQuoteLog.isActive
                                    ? styles.activeText
                                    : styles.deactiveText,
                            ]}
                        >
                            {itemQuoteLog?.statusName || ''}
                        </Text>
                        {itemQuoteLog?.createDate !== '' && (
                            <Text style={styles.timestampText}>
                                {formatDateNoti(itemQuoteLog?.createDate)}
                            </Text>
                        )}
                    </View>
                </View>
                {/* {listStatus?.length - 1 > index && (
                    <View style={[styles.verticalDashLine]} />
                )} */}
                {index < priceQuoteLog.length - 1 ? (
                    <View style={[styles.verticalDashLine]} />
                ) : (
                    index < listStatus?.length - 1 && (
                        <View
                            style={[
                                styles.verticalDashLine,
                                {borderColor: Colors.gray[300]},
                            ]}
                        />
                    )
                )}
            </>
        )
    }

    const renderOrderStatusSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenStatus}
                onClose={() => {
                    setIsOpenStatus(false)
                }}
            >
                <Actionsheet.Content
                    style={[styles.sheetContent, {minHeight: 300}]}
                >
                    <View style={[styles.sheetWrapper, {gap: 0}]}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Chi tiết trạng thái
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenStatus(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <Text
                            style={[
                                styles.rowStatusText,
                                {alignSelf: 'center'},
                            ]}
                        >
                            {/* {dataInfo?.orderStatusName} */}
                            {latestStatus?.shortName}
                        </Text>
                        <View style={{height: 12}}></View>
                        {listStatus?.map((itemQuoteLog: any, index: number) => {
                            return renderStatusItem({
                                icon: itemQuoteLog.icon,
                                itemQuoteLog: itemQuoteLog,
                                index: index,
                            })
                        })}
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderOrderNotesSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenNotes}
                onClose={() => {
                    setIsOpenNotes(false)
                }}
            >
                <OrderNoteSheet
                    type="customer"
                    notesData={noteData || []}
                    onPressClose={() => setIsOpenNotes(false)}
                    documentId={dataInfo?.idDocument}
                />
                {/* <Actionsheet.Content style={styles.sheetContent}>
                    <View style={[styles.sheetWrapper, {gap: 2}]}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>Ghi chú</Text>
                            <BaseTouchable
                                onPress={() => setIsOpenNotes(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>

                        <ScrollView>
                            {cartType === 'MAIN' && (
                                <Text
                                    style={[
                                        styles.descRowValue,
                                        {
                                            textAlign: 'left',
                                            fontWeight:
                                                noteData.title?.length > 0
                                                    ? '500'
                                                    : '200',
                                        },
                                    ]}
                                >
                                    {noteData.title?.length > 0
                                        ? noteData.title
                                        : 'không có ghi chú'}
                                </Text>
                            )}
                            {cartType === 'MAIN' && (
                                <>
                                    <Text style={styles.descRowTitle}>
                                        Ghi chú soạn hộ
                                    </Text>
                                    <Text
                                        style={[
                                            styles.descRowValue,
                                            {
                                                textAlign: 'left',
                                                fontWeight:
                                                    noteData.title?.length > 0
                                                        ? '500'
                                                        : '200',
                                            },
                                        ]}
                                    >
                                        {noteData.title?.length > 0
                                            ? noteData.title
                                            : 'không có ghi chú'}
                                    </Text>
                                    <View style={{height: 8}}></View>
                                    <Text style={styles.descRowTitle}>
                                        Ghi chú đơn hàng
                                    </Text>
                                    <Text
                                        style={[
                                            styles.descRowValue,
                                            {
                                                textAlign: 'left',
                                                fontWeight:
                                                    noteData.title?.length > 0
                                                        ? '500'
                                                        : '200',
                                            },
                                        ]}
                                    >
                                        {noteData.title?.length > 0
                                            ? noteData.title
                                            : 'không có ghi chú'}
                                    </Text>
                                </>
                            )}
                        </ScrollView>
                    </View>
                </Actionsheet.Content> */}
            </Actionsheet>
        )
    }

    const renderOrderAdditionProductsSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenAdditionProducts}
                onClose={() => {
                    setIsOpenAdditionProducts(false)
                }}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={[styles.sheetWrapper, {gap: 2}]}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Sản phẩm mua kèm
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenAdditionProducts(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        {additionProducts.map((item, index) => {
                            return (
                                <View
                                    key={index}
                                    style={{
                                        flexDirection: 'row',
                                        height: 60,
                                        justifyContent: 'flex-start',
                                        alignItems: 'center',
                                    }}
                                >
                                    <BaseIcon
                                        source={{
                                            uri: item.postAvatarImage?.url,
                                        }}
                                        size={50}
                                        resizeMode="cover"
                                        customStyle={{borderRadius: 4}}
                                    />
                                    <View
                                        style={{
                                            flexGrow: 1,
                                            flexShrink: 1,
                                            alignSelf: 'stretch',
                                            justifyContent: 'center',
                                            alignItems: 'flex-start',
                                            gap: 2,
                                            marginHorizontal: 12,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '500',
                                                color: Colors.text3,
                                            }}
                                            numberOfLines={1}
                                        >
                                            {item.name ?? ''}
                                        </Text>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '500',
                                                color: Colors.text2,
                                            }}
                                        >{`${formatCurrency(
                                            item.finalPrice ?? 0,
                                        )} • Số lượng: ${
                                            item.postQuantity ?? 1
                                        }`}</Text>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const onCancelPress = () => {
        setShowCancelOrder(true)
    }

    const cancelOrder = (reason: string) => {
        // alert(reason)
        cancelDocument(dataInfo?.idDocument, {message: reason})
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

    return (
        <View style={styles.container}>
            <Header
                title="Chi tiết đơn hàng"
                onPressGoBack={() => {
                    if (params.shouldBackToRoot) {
                        backToTop()
                    } else {
                        rootNavigation.current?.goBack?.()
                    }
                }}
            />
            <ScrollView style={styles.scrollView}>
                {renderOrderCode()}
                {renderStatus()}
                {renderNotes()}
                {renderOrderItemList()}
                {renderOrderDescription()}
                {renderOrderCodeSheet()}
                {renderOrderStatusSheet()}
                {renderOrderNotesSheet()}
                {renderOrderAdditionProductsSheet()}
            </ScrollView>
            {(latestStatus?.shortName == 'Chờ báo giá' ||
                dataInfo.eOrderStatus == 'SentBaoGia') && (
                <View
                    style={[
                        styles.addToCart,
                        {paddingBottom: 12 + safeAreaInset.bottom},
                    ]}
                >
                    <BaseTouchable
                        style={styles.button}
                        onPress={() => {
                            onCancelPress()
                        }}
                    >
                        <Text style={styles.cancelText}>Hủy</Text>
                    </BaseTouchable>
                </View>
            )}

            {renderCancelOrderSheet()}
        </View>
    )
}

const styles = StyleSheet.create({
    addToCart: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 12,
        gap: 12,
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
        color: '#F68B1E', // Red color for cancel
    },
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    scrollView: {
        flex: 1,
        flexGrow: 1,
    },
    rowItemContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: 45,
        backgroundColor: 'transparent',
        borderColor: Colors.border2,
        borderWidth: 0.5,
        borderRadius: 12,
        marginTop: 12,
        marginHorizontal: 12,
        paddingHorizontal: 12,
    },
    productListContainer: {
        flex: 1,
        flexDirection: 'column',
        gap: 12,
        alignItems: 'center',
        minHeight: 45,
        backgroundColor: 'transparent',
        marginTop: 12,
        marginHorizontal: 12,
    },
    rowItemDisclosure: {
        flex: 1,
        flexGrow: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 4,
    },
    rowItemTitle: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text2,
    },
    rowItemValue: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
    },
    rowItemDisclosureText: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 21,
        color: Colors.orange,
    },
    rowStatusText: {
        color: Colors.success,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.success,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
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
        marginHorizontal: 12,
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
    line: {
        width: '100%',
        backgroundColor: Colors.backgroundColor2,
        height: 1,
    },
    verticalDashLine: {
        height: 22,
        width: 1,
        marginLeft: 21,
        borderColor: '#1BA97F',
        borderWidth: 1,
        borderStyle: 'dashed',
    },
    productItemContainer: {
        alignSelf: 'stretch',
        flex: 1,
        backgroundColor: Colors.white,
        borderRadius: 12,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.02,
        height: 55,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 34,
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
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusIcon: {
        width: 44,
        height: 44,
        marginRight: 12,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
    },
    activeText: {
        color: Colors.text3,
    },
    deactiveText: {
        color: Colors.gray[300],
    },
    timestampText: {
        fontSize: 12,
        color: Colors.text2,
    },
})

export default OrderItemDetailScreen
