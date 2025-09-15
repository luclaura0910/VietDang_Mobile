import {
    Colors,
    Spacing,
    backToTop,
    formatCurrency,
    rootNavigation,
    showBottomPopup,
    showToast,
} from '@/common'
import {INavigatorProps, IRenderContentPopup} from '@/types'
import {Actionsheet, Button, Checkbox, HStack, Radio} from 'native-base'
import React, {
    FC,
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import {
    ScrollView,
    StyleSheet,
    View,
    Text,
    TextInput,
    Platform,
    Keyboard,
    KeyboardEvent,
    EmitterSubscription,
} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {
    PopupAgreeQuotation,
    PopupCancelQuotation,
    PopupNegotiateQuotation,
} from './components'
import GeneralInfo from './components/GeneralInfo'
import QuotationDetailTab from './components/QuotationDetailTab'
import QuotationHistoryTab from './components/QuotationHistoryTab'
import {
    CONFIRM_QUOTATION,
    confirmDocument,
    getDetailDocument,
    getDocumentInfo,
    getDocumentNote,
} from './helpers'
import {ORDER_STATUS} from './types'
import {useTranslation} from '@/core'
import {SampleTabBar} from '@/components'
import Header from '../setting/components/Header'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    ic_close_modal,
    ic_edit_profile,
    ic_no_data,
    icArrowLeft,
} from '@/assets'
import OrderProductItemCard from './components/OrderProductItemCard'

const INFO_TAB = 'INFO_TAB'
const PRODUCT_TAB = 'PRODUCT_TAB'
const HISTORY_TAB = 'HISTORY_TAB'

const routesPopup = {
    [CONFIRM_QUOTATION['agree-quote-price']]: PopupAgreeQuotation,
    [CONFIRM_QUOTATION['cancel-document']]: PopupCancelQuotation,
    [CONFIRM_QUOTATION['negotiate-document']]: PopupNegotiateQuotation,
}

const useKeyboardBottomInset = () => {
    const [bottom, setBottom] = React.useState(0)
    const subscriptions = React.useRef<EmitterSubscription[]>([])
    React.useEffect(() => {
        subscriptions.current = [
            Keyboard.addListener('keyboardDidHide', (e) => setBottom(0)),
            Keyboard.addListener('keyboardDidShow', (e: KeyboardEvent) => {
                if (Platform.OS === 'android') {
                    setBottom(e.endCoordinates.height)
                } else {
                    setBottom(
                        Math.max(
                            e.startCoordinates?.height || 0,
                            e.endCoordinates.height,
                        ),
                    )
                }
            }),
        ]

        return () => {
            subscriptions.current.forEach((subscription) => {
                subscription.remove()
            })
        }
    }, [setBottom, subscriptions])

    return bottom
}

const QuotationItemDetailScreen: FC<INavigatorProps> = ({
    navigator,
    params,
}) => {
    const {idDocument, orderStatus, callback} = params || {}

    const safeAreaInset = useSafeAreaInsets()
    const keyboardBottom = useKeyboardBottomInset()
    const [isOpenOrderCode, setIsOpenOrderCode] = useState(false)
    const [isOpenNotes, setIsOpenNotes] = useState(false)
    const [isOpenEditing, setIsOpenEditing] = useState(false)
    const [isOpenAccept, setIsOpenAccept] = useState(false)
    const [isOpenRefusing, setIsOpenRefusing] = useState(false)

    const inputRef = useRef<TextInput>(null)
    const [reasonText, setReasonText] = useState('')
    const [acceptingNote, setAcceptingNote] = useState('')
    const [refusingReason, setRefusingReason] = useState('')

    const [status, setOrderStatus] = useState(orderStatus)
    // const [quoteLog, setQuoteLog] = useState(priceQuoteLog)

    const [dataInfo, setDataInfo] = useState<any>({})
    const [listProduct, setListProduct] = useState([])
    const [noteData, setNoteData] = useState({title: '', list: []})
    const [cartData, setCartData] = useState<any>({})

    const [agreementCheck, setAgreementCheck] = useState(false)
    const onChangeAgreement = (isAgree) => {
        setAgreementCheck(isAgree)
    }

    const ListReason = useMemo(
        () => [
            {
                id: 0,
                text: 'Giá chưa hợp lý với thị trường',
            },
            {
                id: 1,
                text: 'Dịch vụ chăm sóc chưa tốt',
            },
            {
                id: 2,
                text: 'Sản phẩm không như cam kết',
            },
            {
                id: 3,
                text: 'Chế độ bảo hành không hấp dẫn',
            },
            {
                id: 4,
                text: 'Khác',
            },
        ],
        [],
    )

    const {t} = useTranslation()

    useEffect(() => {
        Promise.allSettled([
            getDetailDocument(idDocument),
            getDocumentInfo(idDocument),
            getDocumentNote(idDocument),
        ])
            .then(onSuccess)
            .catch(() => {})
    }, [])

    useEffect(() => {
        if (dataInfo) {
            setOrderStatus(dataInfo.orderStatus)
        }
    }, [dataInfo])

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
                // console.log('hungdq data product?', response)

                setCartData(response ?? null)
                setListProduct(
                    response ? response.cartResponse?.cartItems ?? [] : [],
                )
            } else if (index === 1) {
                // console.log('hungdq data info?', response)
                setDataInfo(response)
            } else if (index === 2) {
                // console.log('hungdq document notes?', response)
            }
            // if (index === 0) {
            //     setLog(response)
            // }
            // if (index === 1 && response?.length)
            //     setNoteData({
            //         title: response?.[0]?.value,
            //         list: response,
            //     })
            // if(index ===2){
            //     setDataInfo(response)
            // }
            // if(index === 3){
            //     setCartData(response ? (response[0]) : {})
            //     setListProduct(response ? (response[0].cartResponse?.cartItems ?? []) : [])
            // }
        })
    }

    // const renderHistoryTab = useCallback(() => {
    //     return <QuotationHistoryTab priceQuoteLog={quoteLog} />
    // }, [quoteLog])

    // const renderDetailTab = useCallback(() => {
    //     return (
    //         <QuotationDetailTab
    //             idDocument={idDocument}
    //             statusDocument={orderStatus}
    //             setOrderStatus={setOrderStatus}
    //             quoteLog={priceQuoteLog}
    //             setQuoteLog={setQuoteLog}
    //         />
    //     )
    // }, [])

    // const renderInfo = useCallback(() => {
    //     return <GeneralInfo documentId={idDocument} />
    // }, [])

    // const renderScene = SceneMap({
    //     [INFO_TAB]: renderInfo,
    //     [PRODUCT_TAB]: renderDetailTab,
    //     [HISTORY_TAB]: renderHistoryTab,
    // })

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
                    {dataInfo?.orderStatusName
                        ? dataInfo?.orderStatusName
                        : 'Đã xử lý'}
                </Text>
                <BaseTouchable
                    style={styles.rowItemDisclosure}
                    onPress={() => {
                        // TODO: order status sheet
                        // setIsOpenStatus(true)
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

    const renderNotes = () => {
        return (
            <View style={styles.rowItemContainer}>
                <Text style={styles.rowItemTitle}>{`Ghi chú: `}</Text>
                <Text
                    style={[
                        styles.rowItemValue,
                        {
                            fontWeight:
                                noteData.title?.length > 0 ? '500' : '200',
                        },
                    ]}
                >
                    {noteData.title?.length > 0
                        ? noteData.title
                        : 'chưa có ghi chú'}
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

    const renderOrderItemList = () => {
        return listProduct && listProduct.length > 0 ? (
            <View style={styles.productListContainer}>
                {listProduct.map((item) => {
                    return (
                        <OrderProductItemCard
                            item={item}
                            hidePrice={
                                !(orderStatus === ORDER_STATUS.SentBaoGia)
                            }
                            onPressAddition={() => {
                                // TODO: addition items sheet

                                if (item.postType.code === 'GROUP') {
                                }
                                // setAdditionProducts(item.subCartItems[0].subCartItems[0].subCartItems)
                                else if (item.postType.code === 'COMBO') {
                                }
                                // setAdditionProducts(item.subCartItems[0].subCartItems)
                                else {
                                    // setAdditionProducts([])
                                }
                                // setIsOpenAdditionProducts(true)
                            }}
                        />
                    )
                })}
            </View>
        ) : (
            <View style={{alignItems: 'center', justifyContent: 'center'}}>
                <BaseIcon source={ic_no_data} size={200} />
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
                        orderStatus === ORDER_STATUS.SentBaoGia
                            ? formatCurrency(cartData?.totalPrice || 0)
                            : 'Chờ báo giá',
                        styles.descRowTitle,
                        [
                            styles.descRowValue,
                            {
                                color:
                                    orderStatus === ORDER_STATUS.SentBaoGia
                                        ? Colors.text3
                                        : Colors.orange,
                            },
                        ],
                    )}
                    {renderDescriptionRow(
                        'Phiếu giảm giá',
                        orderStatus === ORDER_STATUS.SentBaoGia
                            ? `-${formatCurrency(cartData?.totalDiscount || 0)}`
                            : 'Chờ báo giá',
                        styles.descRowTitle,
                        [
                            styles.descRowValue,
                            {
                                color:
                                    orderStatus === ORDER_STATUS.SentBaoGia
                                        ? Colors.text3
                                        : Colors.orange,
                            },
                        ],
                    )}
                    {renderDescriptionRow(
                        'Tổng thanh toán',
                        orderStatus === ORDER_STATUS.SentBaoGia
                            ? formatCurrency(cartData?.finalTotalPrice || 0)
                            : 'Chờ báo giá',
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
                        dataInfo?.billing === true ? 'Có' : 'Không',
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
        console.log('SSSSSSSNOTE', dataInfo)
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
                            'Đang cập nhật',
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
                            'Đang cập nhật',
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

    const renderOrderNotesSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenNotes}
                onClose={() => {
                    setIsOpenNotes(false)
                }}
            >
                <Actionsheet.Content style={styles.sheetContent}>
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
                                : 'chưa có ghi chú'}
                        </Text>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderEditingSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenEditing}
                onClose={() => {
                    setIsOpenEditing(false)
                }}
            >
                <Actionsheet.Content
                    style={styles.sheetContent}
                    bottom={keyboardBottom}
                >
                    <View style={styles.sheetWrapper}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Yêu cầu điều chỉnh
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenEditing(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            Lý do
                        </Text>
                        <View
                            style={{
                                padding: 12,
                                borderRadius: 12,
                                borderColor: Colors.orange,
                                borderWidth: 1,
                            }}
                        >
                            <TextInput
                                ref={inputRef}
                                placeholder="Ví dụ: tăng số lượng lên..."
                                style={{height: 100, flexGrow: 1}}
                                multiline
                                onChangeText={(text) => setReasonText(text)}
                            />
                        </View>
                        <BaseTouchable
                            style={[
                                styles.bottomButton,
                                {backgroundColor: Colors.orange},
                            ]}
                            onPress={() => {
                                onSubmitEditReason(reasonText)
                            }}
                        >
                            <Text style={styles.bottomButtonText}>
                                Xác nhận
                            </Text>
                        </BaseTouchable>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderAcceptSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenAccept}
                onClose={() => {
                    setIsOpenAccept(false)
                }}
            >
                <Actionsheet.Content
                    style={styles.sheetContent}
                    bottom={keyboardBottom}
                >
                    <View style={styles.sheetWrapper}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Xác nhận đơn hàng
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenAccept(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            Ghi chú
                        </Text>
                        <View
                            style={{
                                padding: 12,
                                borderRadius: 12,
                                borderColor: Colors.backgroundColor2,
                                borderWidth: 1,
                            }}
                        >
                            <TextInput
                                placeholder="Nhập"
                                style={{height: 100, flexGrow: 1}}
                                multiline
                                onChangeText={(text) => setAcceptingNote(text)}
                            />
                        </View>
                        <View style={{flexDirection: 'row', gap: 12}}>
                            <Checkbox
                                defaultIsChecked={agreementCheck}
                                value=""
                                onChange={onChangeAgreement}
                            />
                            <View
                                style={{
                                    flexDirection: 'row',
                                    flexShrink: 1,
                                    flexWrap: 'wrap',
                                }}
                            >
                                <Text>{`Tôi đồng ý `}</Text>
                                <BaseTouchable>
                                    <Text
                                        style={{
                                            color: Colors.orange,
                                            textDecorationLine: 'underline',
                                        }}
                                    >{`Chính sách bảo hành`}</Text>
                                </BaseTouchable>
                                <Text>{` và `}</Text>
                                <BaseTouchable>
                                    <Text
                                        style={{
                                            color: Colors.orange,
                                            textDecorationLine: 'underline',
                                        }}
                                    >{`Chính sách trả hàng/hoàn tiền`}</Text>
                                </BaseTouchable>
                            </View>
                        </View>
                        <BaseTouchable
                            style={[
                                styles.bottomButton,
                                {
                                    backgroundColor: agreementCheck
                                        ? Colors.orange
                                        : Colors.backgroundColor2,
                                },
                            ]}
                            onPress={() => {
                                onSubmitAccept(acceptingNote)
                            }}
                        >
                            <Text style={styles.bottomButtonText}>
                                Xác nhận
                            </Text>
                        </BaseTouchable>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderRefuseReasonRadio = (item, index) => {
        return (
            <Radio
                style={{marginVertical: Spacing[1]}}
                key={`reason-${index}`}
                value={item.id}
            >
                <Text>{item.text}</Text>
            </Radio>
        )
    }

    const [radioSelected, setRadioSelected] = useState<number>(-1)

    const onChangeRadioValue = (value) => {
        setRadioSelected(value)
    }

    const renderRefuseSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenRefusing}
                onClose={() => {
                    setIsOpenRefusing(false)
                }}
            >
                <Actionsheet.Content
                    style={styles.sheetContent}
                    bottom={keyboardBottom}
                >
                    <ScrollView style={styles.sheetWrapper}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>
                                Từ chối và huỷ mua
                            </Text>
                            <BaseTouchable
                                onPress={() => setIsOpenRefusing(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <View style={{height: 12}} />

                        <Radio.Group name="" onChange={onChangeRadioValue}>
                            {ListReason.map(renderRefuseReasonRadio)}
                        </Radio.Group>

                        <View style={{height: 12}} />
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            Lý do (bắt buộc)
                        </Text>
                        <View style={{height: 12}} />
                        <View
                            style={{
                                padding: 12,
                                borderRadius: 12,
                                borderColor: Colors.backgroundColor2,
                                borderWidth: 1,
                            }}
                        >
                            <TextInput
                                placeholder="Nhập"
                                style={{height: 100, flexGrow: 1}}
                                multiline
                                onChangeText={(text) => setRefusingReason(text)}
                                editable={
                                    radioSelected === ListReason.length - 1
                                }
                            />
                        </View>
                        <View style={{height: 12}} />
                        <BaseTouchable
                            style={[
                                styles.bottomButton,
                                {backgroundColor: Colors.orange},
                            ]}
                            onPress={() => {
                                const indexOrder = 4
                                const isSelectedOrder =
                                    radioSelected === indexOrder
                                const message = isSelectedOrder
                                    ? refusingReason
                                    : ListReason[radioSelected].text
                                onSubmitRefusing(message)
                            }}
                        >
                            <Text style={styles.bottomButtonText}>
                                Xác nhận
                            </Text>
                        </BaseTouchable>
                    </ScrollView>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const onSubmitEditReason = (reason) => {
        confirmDocument(
            idDocument,
            CONFIRM_QUOTATION['negotiate-document'],
            reason,
        )
            .then(() => {
                setIsOpenEditing(false)
                setOrderStatus(ORDER_STATUS.NegotiateBaoGia)
                setReasonText('')

                showToast({
                    description: 'Yêu cầu điều chỉnh thành công',
                    status: 'success',
                })
                rootNavigation.current?.goBack?.()
            })
            .catch(() => showToast({description: t('fail'), status: 'error'}))
    }

    const onSubmitAccept = (note) => {
        confirmDocument(
            idDocument,
            CONFIRM_QUOTATION['agree-quote-price'],
            note,
        )
            .then(() => {
                setIsOpenAccept(false)
                setOrderStatus(ORDER_STATUS.ApproveBaoGia)
                setAcceptingNote('')

                showToast({
                    description: 'Xác nhận đơn hàng thành công',
                    status: 'success',
                })
                rootNavigation.current?.goBack?.()
            })
            .catch(() => showToast({description: t('fail'), status: 'error'}))
    }

    const onSubmitRefusing = (reason) => {
        confirmDocument(
            idDocument,
            CONFIRM_QUOTATION['cancel-document'],
            reason,
        )
            .then(() => {
                setIsOpenRefusing(false)
                setOrderStatus(ORDER_STATUS.CancelBaoGia)
                setRefusingReason('')

                showToast({
                    description: 'Huỷ đơn hàng thành công',
                    status: 'success',
                })
                rootNavigation.current?.goBack?.()
            })
            .catch(() => showToast({description: t('fail'), status: 'error'}))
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
                icRight={
                    orderStatus === ORDER_STATUS.SentBaoGia && ic_edit_profile
                }
                onPressRight={() => {
                    if (status !== ORDER_STATUS.SentBaoGia) return
                    setIsOpenEditing(true)
                }}
            />
            <ScrollView style={styles.scrollView}>
                {renderOrderCode()}
                {renderStatus()}
                {renderNotes()}
                {renderOrderItemList()}
                {renderOrderDescription()}
                {renderOrderCodeSheet()}
                {renderOrderNotesSheet()}
                {renderEditingSheet()}
                {renderAcceptSheet()}
                {renderRefuseSheet()}
            </ScrollView>
            {orderStatus === ORDER_STATUS.SentBaoGia && (
                <View
                    style={[
                        styles.bottomContainer,
                        {paddingBottom: safeAreaInset.bottom},
                    ]}
                >
                    <BaseTouchable
                        style={[
                            styles.bottomButton,
                            {backgroundColor: '#DC3545'},
                        ]}
                        onPress={() => setIsOpenRefusing(true)}
                    >
                        <Text style={styles.bottomButtonText}>
                            Từ chối và huỷ mua
                        </Text>
                    </BaseTouchable>

                    <BaseTouchable
                        style={[
                            styles.bottomButton,
                            {backgroundColor: Colors.orange},
                        ]}
                        onPress={() => setIsOpenAccept(true)}
                    >
                        <Text style={styles.bottomButtonText}>
                            Xác nhận đơn hàng
                        </Text>
                    </BaseTouchable>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    scrollView: {
        flex: 1,
        flexGrow: 1,
    },
    tabView: {
        flex: 1,
        backgroundColor: 'white',
    },
    bottomContainer: {
        borderTopColor: Colors.border2,
        borderTopWidth: 1,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        gap: 12,
        paddingHorizontal: 12,
    },
    bottomButton: {
        borderRadius: 12,
        height: 49,
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
    viewButton: {
        flex: 0.1,
        marginBottom: Spacing[2],
        paddingHorizontal: Spacing[2],
    },
    button: {
        flex: 1,
        marginHorizontal: Spacing[2],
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
    rowItemDisclosure: {
        flex: 1,
        flexGrow: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 4,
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
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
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

export default memo(QuotationItemDetailScreen)
