import React from 'react'
import {icSearchBottom} from '@/assets'
import {Colors, formatCurrency, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FC, memo} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface OrderItemCardProps {
    item: any
}

const OrderItemCard = (props: OrderItemCardProps) => {
    const navigateToDetail = () => {
        startFeature({
            feature: 'OrderDetail',
            params: {
                screen: 'OrderItemDetailScreen',
                idOrder: props?.item.orderId,
                idDocument: props?.item.documentId,
            },
        })
    }

    const renderTypeBadge = (type) => {
        switch (type) {
            case 'SINGLE':
                return <></>
            case 'COMBO':
                return (
                    <View
                        style={[
                            styles.badgeContainer,
                            {backgroundColor: Colors.blue2},
                        ]}
                    >
                        <Text style={styles.txtBadge}>COMBO</Text>
                    </View>
                )
            case 'GROUP':
                return (
                    <View
                        style={[
                            styles.badgeContainer,
                            {backgroundColor: Colors.orange},
                        ]}
                    >
                        <Text style={styles.txtBadge}>GROUP</Text>
                    </View>
                )
            default:
                return <></>
        }
    }

    const renderPostItem = (postItem) => {
        // console.log('postItemdsdasdsadsa', postItem)
        let total = postItem.finalPrice
        if (postItem.postType.code === 'GROUP') {
            const totalPriceGroup = postItem.subCartItems.reduce(
                (total, item) => {
                    return (total += item.totalPrice)
                },
                0,
            )
            total = totalPriceGroup
        }
        return (
            <View style={styles.bodyContainer}>
                <View style={styles.imageContainer}>
                    <BaseIcon
                        source={{
                            uri: postItem.postAvatarImage?.url,
                        }}
                        size={64}
                        resizeMode="cover"
                    />
                    {renderTypeBadge(postItem.postType?.code ?? '')}
                </View>
                <View style={styles.descContainer}>
                    <Text style={styles.txtItemTitle} numberOfLines={1}>
                        {postItem.productName}
                    </Text>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={styles.txtAmount}>Số lượng: </Text>
                        <Text style={styles.txtAmount}>
                            {postItem.postQuantity}
                        </Text>
                    </View>
                    <View style={{flexGrow: 1, justifyContent: 'flex-end'}}>
                        <Text style={styles.txtPrice}>
                            {formatCurrency(total ?? 0)}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <BaseTouchable activeOpacity={1} onPress={navigateToDetail}>
            <View style={styles.container}>
                <View style={styles.titleContainer}>
                    <Text style={styles.txtTitle}>
                        {props?.item?.category?.name}
                    </Text>
                    {props?.item.baseCartType === 'MAIN' ? (
                        <Text style={styles.txtOrderCartTypeMain}>
                            {`Đơn hàng chính`}
                        </Text>
                    ) : (
                        <Text style={styles.txtOrderCartTypePick}>
                            {`Đơn hàng soạn hộ`}
                        </Text>
                    )}
                    <View style={{flexGrow: 1, alignItems: 'flex-end'}}>
                        <Text style={styles.txtStatus}>
                            {props?.item?.percentStatus ?? 0}%
                        </Text>
                    </View>
                </View>
                {props?.item?.orderPost?.cartResponse?.cartItems?.map(
                    (item) => {
                        return renderPostItem(item)
                    },
                )}
            </View>
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white,
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 12,
        borderRadius: 12,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1,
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
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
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
