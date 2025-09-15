import {icSearchBottom, icThreeDot} from '@/assets'
import {Colors, formatCurrency, formatDate, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FC, memo} from 'react'
import {StyleSheet} from 'react-native'
import {Text, View, Image} from 'native-base'
import {
    colorCartType,
    formatCartType,
    formatPickCartStatus,
    formatPickCartStatusSale,
    pickCartStatusColor,
    pickCartStatusColorSale,
} from '@/common/utils/CartTypeUtil'

interface OrderItemCardProps {
    item: any
    onSelectAction?: (item: any) => void
}

const OrderItemCard = (props: OrderItemCardProps) => {
    const {item, onSelectAction} = props

    const navigateToDetail = () => {
        startFeature({
            feature: 'SaleOrderSaleDetail',
            params: {
                // idDocument: item.idDocument,
                idOrder: item.orderId,
                idDocument: item.idDocument,
            },
        })
    }

    return (
        <BaseTouchable activeOpacity={1} onPress={navigateToDetail}>
            <View style={styles.container}>
                <Image
                    style={styles.avatar}
                    source={{
                        uri:
                            item.buyerAvatar ||
                            'https://api.dentgo.vn/vietdang/UwmqHwR1Bt.png_2025-05-15T07:26:39.615Z',
                    }}
                />
                <View style={styles.containerRight}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            gap: 8,
                        }}
                    >
                        <Text
                            style={[styles.txtTitle, {flex: 1}]}
                            numberOfLines={2}
                            flexShrink={1}
                        >
                            {item?.buyerName || 'N/A'}
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Text
                                style={[
                                    styles.txtOrderCartTypeMain,
                                    {
                                        color: pickCartStatusColorSale(
                                            item.eOrderStatus,
                                        ),
                                        borderColor: pickCartStatusColorSale(
                                            item.eOrderStatus,
                                        ),
                                    },
                                ]}
                            >
                                {item.orderStatusName}
                            </Text>
                            <BaseTouchable
                                style={{
                                    height: 24,
                                    width: 24,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginLeft: 8,
                                }}
                                onPress={() => {
                                    onSelectAction?.(item)
                                }}
                            >
                                <BaseIcon source={icThreeDot} size={20} />
                            </BaseTouchable>
                        </View>
                    </View>
                    <View
                        style={{
                            marginTop: 4,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                        }}
                    >
                        <View style={{flexDirection: 'row'}}>
                            {renderDescriptionRow(
                                'Mã đơn',
                                `#${item?.orderId}`,
                                styles.descRowTitle,
                                styles.desColumnValue,
                            )}
                            <View style={{width: 12}} />
                            {renderDescriptionRow(
                                'Ngày đặt',
                                item?.createOrderDate
                                    ? formatDate(item.createOrderDate)
                                    : 'N/A',
                                styles.descRowTitle,
                                styles.desColumnValue,
                            )}
                        </View>
                        <Text style={styles.txtPriceProduct} numberOfLines={1}>
                            {item?.finalTotalPrice
                                ? formatCurrency(item.finalTotalPrice)
                                : '0đ'}
                        </Text>
                    </View>
                </View>
                <View
                    style={{
                        height: 15,
                        paddingHorizontal: 4,
                        paddingLeft: 8,
                        backgroundColor: colorCartType(item?.baseCartType),
                        position: 'absolute',
                        bottom: 0,
                        borderTopRightRadius: 4,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 10,
                            fontWeight: '500',
                            lineHeight: 15,
                            color: Colors.white,
                        }}
                    >
                        {formatCartType(item?.baseCartType)}
                    </Text>
                </View>
            </View>
        </BaseTouchable>
    )
}

const renderDescriptionRow = (title, value, titleStyle, valueStyle) => {
    return (
        <View style={styles.desColumnValue}>
            <Text style={titleStyle}>{title}</Text>
            <Text style={valueStyle}>{value}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    descRowTitle: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: Colors.text2,
    },
    desColumnValue: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: Colors.text3,
        flexWrap: 'wrap',
        flexShrink: 1,
        textAlign: 'left',
    },
    descRowItem: {
        // flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    txtPriceProduct: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '500',
        color: Colors.orange,
        flex: 1,
        textAlign: 'right',
        justifyContent: 'flex-end',
    },
    containerRight: {
        marginLeft: 8,
        flex: 1,
    },
    avatar: {
        height: 40,
        width: 40,
        borderRadius: 20,
        backgroundColor: 'gray',
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white,
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 12,
        borderRadius: 8,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1,
        paddingBottom: 20,
        overflow: 'hidden',
    },
    titleContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        marginTop: 20,
    },
    imageContainer: {
        width: 64,
        height: 64,
        maxWidth: 64,
        maxHeight: 64,
        borderRadius: 4,
        overflow: 'hidden',
    },
    badgeContainer: {
        position: 'absolute',
        top: 0,
        right: 0,
        paddingVertical: 2,
        paddingHorizontal: 4,
        borderBottomLeftRadius: 4,
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'flex-start',
    },
    txtTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '500',
    },
    txtOrderCartTypeMain: {
        color: Colors.orange,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.orange,
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 5,
        height: 24,
        textAlign: 'center',
    },
    txtOrderCartTypePick: {
        color: Colors.blue2,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.blue2,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    txtStatus: {
        color: Colors.success,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.success,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    txtBadge: {
        fontSize: 10,
        fontWeight: '500',
        color: Colors.white2,
        overflow: 'hidden',
    },
    txtItemTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '600',
    },
    txtAmount: {
        color: Colors.text2,
        fontSize: 12,
        fontWeight: '400',
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
    },
})

export default OrderItemCard
