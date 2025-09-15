import React from 'react'
import {ic_arrow_right, icSearchBottom, line1, line2} from '@/assets'
import {Colors, formatCurrency, startFeature} from '@/common'
import { BaseImage } from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FC, memo} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface OrderProductItemCardProps {
    item: any
    hidePrice?: boolean
    onPressAddition?(): void
}

const OrderProductItemCard = (props: OrderProductItemCardProps) => {
    // const navigateToDetail = () => {
    //     startFeature({
    //         feature: 'OrderDetail',
    //         params: {screen: 'OrderItemDetailScreen', item: props?.item},
    //     })
    // }

    const getPriceFromItems = (item) => {
        if (item.postType.code === 'GROUP') {
            const itemList = item.subCartItems ?? []
            const sum = itemList.reduce((i, a) => {
                return i + (a.unitPrice * a.postQuantity)
            }, 0)
            return sum
        }
        return 0
    }

    const totalPrice = getPriceFromItems(props?.item) || 0

    const renderTypeBadge = (type) => {
        switch (type) {
            case 'SINGLE':
                return <></>
            case 'COMBO':
                return (
                    <View style={[styles.badgeContainer, {backgroundColor: Colors.blue2}]}>
                        <Text style={styles.txtBadge}>COMBO</Text>
                    </View>
                )
            case 'GROUP':
                return (
                    <View style={[styles.badgeContainer, {backgroundColor: Colors.orange}]}>
                        <Text style={styles.txtBadge}>GROUP</Text>
                    </View>
                )
            default:
                return <></>
        }
    }

    const renderSingleItem = () => {
        return (
            <View style={styles.bodyContainer}>
                <View style={styles.imageContainer}>
                    <BaseIcon
                        source={{
                            uri: props.item.postAvatarImage?.url,
                        }}
                        size={64}
                        resizeMode='cover'
                    />
                    {renderTypeBadge(props.item.postType?.code ?? '')}
                </View>
                <View style={styles.descContainer}>
                    <Text style={styles.txtItemTitle} numberOfLines={1}>
                        {
                            props.item.productName
                        }
                    </Text>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={styles.txtAmount}>Số lượng: </Text>
                        <Text style={styles.txtAmount}>
                            {
                                props.item.postQuantity
                            }
                        </Text>
                    </View>
                    {props.hidePrice || <View style={{flexGrow: 1, justifyContent: 'flex-end'}}>
                        <Text style={styles.txtPrice}>
                            {formatCurrency(
                                props.item.unitPrice ?? 0
                            )}
                        </Text>
                    </View>}
                </View>
            </View>
        )
    }

    const renderGroupItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <BaseIcon
                            source={{
                                uri: props.item.postAvatarImage?.url,
                            }}
                            size={64}
                            resizeMode='cover'
                        />
                        {renderTypeBadge(props.item.postType?.code ?? '')}
                    </View>
                    <View style={styles.descContainer}>
                        <Text style={styles.txtItemTitle} numberOfLines={1}>
                            {
                                props.item.productName
                            }
                        </Text>
                        <View style={{flexGrow: 1, justifyContent: 'flex-end'}}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    totalPrice
                                )}
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {props?.item.subCartItems?.map((i, index) => {
                        return (
                            <View key={i.id} style={{height: 64, flexDirection: 'row'}}>
                                <View style={{width: 64, height: 64, paddingLeft: 32}}>
                                    <BaseImage source={line1} style={{width: 34, height: 40}} />
                                </View>
                                <View style={{flexDirection: 'column', flexShrink: 1, justifyContent: 'center', gap: 4, paddingHorizontal: 8, paddingTop: 8}}>
                                    <Text style={{fontSize: 12, fontWeight: '600', color: Colors.text3}} numberOfLines={1}>{i.name}</Text>
                                    <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}>Số lượng: {i.postQuantity}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
                {(props?.item.subCartItems[0]?.subCartItems && props?.item.subCartItems[0]?.subCartItems.length > 0) && 
                    <BaseTouchable hitSlop={{top: 5, bottom: 5}} onPress={props?.onPressAddition}>
                        <View style={{flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={{fontSize: 12, fontWeight: '400', color: Colors.orange}}>
                                {`Có sản phẩm mua kèm và sản phẩm tặng kèm`}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={14}/>
                        </View>
                    </BaseTouchable>
                }
            </View>
        )
    }

    const renderComboItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <BaseIcon
                            source={{
                                uri: props.item.postAvatarImage?.url,
                            }}
                            size={64}
                            resizeMode='cover'
                        />
                        {renderTypeBadge(props.item.postType?.code ?? '')}
                    </View>
                    <View style={styles.descContainer}>
                        <Text style={styles.txtItemTitle} numberOfLines={1}>
                            {
                                props.item?.productName
                            }
                        </Text>
                        <Text style={styles.txtAmount} numberOfLines={1}>
                            {
                                `Số lượng: ${props.item?.postQuantity ?? 0}`
                            }
                        </Text>
                        <View style={{flexGrow: 1, justifyContent: 'flex-end'}}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    props?.item?.finalPrice
                                )}
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {props?.item.subCartItems?.map((i, index) => {
                        const newArr = [...(props?.item.subCartItems || [])]
                        var isLast = false
                        if (newArr?.length === 0) return
                        if (newArr?.length === 1 || newArr?.length - 1 === index) {
                            // return <BaseImage source={line1} style={{width: 34, height: 40}} />
                            isLast = true
                        }
                
                        return (
                            <View style={{height: 64, flexDirection: 'row'}}>
                                <View style={{width: 64, height: 64, paddingLeft: 32}}>
                                    {
                                        isLast ?
                                        <BaseImage source={line1} style={{width: 34, height: 40, marginLeft: 2}} resizeMode='cover'/>
                                        : <BaseImage source={line2} style={{width: 34, height: 65, marginRight: 0}} resizeMode='cover'/>
                                    }
                                    
                                </View>
                                <View style={{flexDirection: 'column', flexShrink: 1, justifyContent: 'center', gap: 4, paddingHorizontal: 8, paddingTop: 8}}>
                                    <Text style={{fontSize: 12, fontWeight: '600', color: Colors.text3}} numberOfLines={1}>{i.name}</Text>
                                    <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}>Số lượng: {i.postQuantity}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
                {(props?.item.subCartItems[0]?.subCartItems && props?.item.subCartItems[0]?.subCartItems.length > 0) && 
                    <BaseTouchable hitSlop={{top: 5, bottom: 5}} onPress={props?.onPressAddition}>
                        <View style={{flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={{fontSize: 12, fontWeight: '400', color: Colors.orange}}>
                                {`Có sản phẩm mua kèm và sản phẩm tặng kèm`}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={14}/>
                        </View>
                    </BaseTouchable>
                }
            </View>
        )
    }

    const renderPostItem = () => {
        switch (props?.item.postType.code) {
            case 'COMBO':
                return renderComboItem()
            case 'GROUP':
                return renderGroupItem()
            default: 
                return renderSingleItem()    
        }
    }

    return (
        <BaseTouchable style={{alignSelf: 'stretch'}} activeOpacity={1}>
            <View style={styles.container}>
                {renderPostItem()}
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
        // marginTop: 20,
        // backgroundColor: 'red'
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

export default OrderProductItemCard
