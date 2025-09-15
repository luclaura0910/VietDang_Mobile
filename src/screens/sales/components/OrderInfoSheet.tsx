import {
    dotLine,
    icCart,
    icProgress,
    ic_calendar_new,
    ic_close_modal,
} from '@/assets'
import {Colors, formatDate, showToast, WidthScreen} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList, Alert} from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'

interface Props {
    documentInfo: any
    onPressClose?(): void
}

const OrderInfoSheet: FC<Props> = (props) => {
    const {documentInfo, onPressClose} = props

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Thông tin đơn hàng</Text>
                    <BaseTouchable
                        onPress={() => {
                            onPressClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <View>
                    <OrderInfoContent
                        title1="Mã đơn"
                        title2="Mã nhóm đơn"
                        value1={
                            documentInfo?.orderId
                                ? `#${documentInfo?.orderId}`
                                : 'Đang cập nhật'
                        }
                        value2={
                            documentInfo?.orderGroupId
                                ? `#G${documentInfo?.orderGroupId}`
                                : 'Đang cập nhật'
                        }
                        onPress1={() => {
                            if (documentInfo?.orderId) {
                                try {
                                    Clipboard.setString(
                                        `#${documentInfo.orderId}`,
                                    )
                                    Alert.alert(
                                        'Thông báo',
                                        'Đã sao chép mã đơn',
                                    )
                                } catch (error) {
                                    Alert.alert(
                                        'Thông báo',
                                        `Đã có lỗi xảy ra: ${JSON.stringify(
                                            error,
                                        )}`,
                                    )
                                }
                            }
                        }}
                        onPress2={() => {
                            if (documentInfo?.orderGroupId) {
                                try {
                                    Clipboard.setString(
                                        `#G${documentInfo?.orderGroupId}`,
                                    )
                                    Alert.alert(
                                        'Thông báo',
                                        'Đã sao chép mã nhóm đơn',
                                    )
                                } catch (error) {
                                    Alert.alert(
                                        'Thông báo',
                                        `Đã có lỗi xảy ra: ${JSON.stringify(
                                            error,
                                        )}`,
                                    )
                                }
                            }
                        }}
                    />
                    <View style={{height: 16}} />
                    <OrderInfoContent
                        title1="Mã chứng từ S1"
                        title2="Mã chứng từ ở app"
                        value1={documentInfo?.documentCode ?? 'Đang cập nhật'}
                        value2={
                            documentInfo?.idDocument
                                ? `#${documentInfo?.idDocument}`
                                : 'Đang cập nhật'
                        }
                        onPress1={() => {
                            if (documentInfo?.documentCode) {
                                try {
                                    Clipboard.setString(
                                        String(documentInfo.documentCode),
                                    )
                                    Alert.alert(
                                        'Thông báo',
                                        'Đã sao chép mã chứng từ S1',
                                    )
                                } catch (error) {
                                    Alert.alert(
                                        'Thông báo',
                                        `Đã có lỗi xảy ra: ${JSON.stringify(
                                            error,
                                        )}`,
                                    )
                                }
                            }
                        }}
                        onPress2={() => {
                            if (documentInfo?.idDocument) {
                                try {
                                    Clipboard.setString(
                                        String(documentInfo.idDocument),
                                    )
                                    Alert.alert(
                                        'Thông báo',
                                        'Đã sao chép mã chứng từ ở app',
                                    )
                                } catch (error) {
                                    Alert.alert(
                                        'Thông báo',
                                        `Đã có lỗi xảy ra: ${JSON.stringify(
                                            error,
                                        )}`,
                                    )
                                }
                            }
                        }}
                    />
                    <View style={{height: 16}} />
                    <OrderInfoContent
                        title1="Nhân viên sale"
                        title2="Nhân viên sale-admin"
                        value1={documentInfo?.nameStaff ?? 'Đang cập nhật'}
                        value1Line2={
                            documentInfo?.staffId
                                ? `(ID: #${documentInfo?.s1Id})`
                                : 'Đang cập nhật'
                        }
                        value2={documentInfo?.nameSaleAdmin ?? 'Đang cập nhật'}
                        value2Line2={
                            documentInfo?.saleAdminId
                                ? `(ID: #${documentInfo?.saleAdminId})`
                                : 'Đang cập nhật'
                        }
                        onPress1={() => {}}
                        onPress2={() => {}}
                    />
                    <View style={{height: 16}} />
                    <OrderInfoContent
                        title1="Ngày đặt"
                        title2="Kho"
                        value1={
                            documentInfo?.createOrderDate
                                ? formatDate(documentInfo?.createOrderDate)
                                : 'Đang cập nhật'
                        }
                        value2={
                            documentInfo?.warehouse?.name ?? 'Đang cập nhật'
                        }
                        onPress1={() => {}}
                        onPress2={() => {}}
                    />
                </View>
            </View>
        </Actionsheet.Content>
    )
}

const OrderInfoContent = (params: {
    title1: string
    title2: string
    value1: string
    value2: string
    value1Line2?: string
    value2Line2?: string
    onPress1?: () => void
    onPress2?: () => void
}) => {
    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 8,
            }}
        >
            <BaseTouchable
                style={{
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    gap: 8,
                }}
                onPress={params.onPress1}
            >
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                    }}
                >
                    {params.title1}
                </Text>
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '500',
                        color: Colors.text3,
                    }}
                >
                    {params.value1}
                </Text>
                {params.value1Line2 && (
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text2,
                        }}
                    >
                        {params.value1Line2}
                    </Text>
                )}
            </BaseTouchable>
            <BaseTouchable
                style={{
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    gap: 6,
                }}
                onPress={params.onPress2}
            >
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                        textAlign: 'right',
                    }}
                >
                    {params.title2}
                </Text>
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '500',
                        color: Colors.text3,
                        textAlign: 'right',
                    }}
                >
                    {params.value2}
                </Text>
                {params.value2Line2 && (
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text2,
                            textAlign: 'right',
                        }}
                    >
                        {params.value2Line2}
                    </Text>
                )}
            </BaseTouchable>
        </View>
    )
}

const styles = StyleSheet.create({
    summaryColumn: {
        flexDirection: 'column',
        marginTop: 12,
        paddingHorizontal: 8,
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
        marginTop: 4,
    },
    container: {
        flex: 1,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 20,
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
        marginLeft: 8,
    },
    closeButton: {
        padding: 8,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(OrderInfoSheet)
