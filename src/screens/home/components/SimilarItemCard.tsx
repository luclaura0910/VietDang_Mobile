import {ic_cart_detail, icShopping, icShoppingOutline} from '@/assets'
import {Colors, formatCurrency, getImageSource} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FastStore, keyFastStore, PostTypeCode, useTranslation} from '@/core'
import {transformCartData} from '@/screens/product/helper'
import React from 'react'
import {Dimensions, StyleSheet, Text, View} from 'react-native'

interface SimilarItemCardProps {
    key?: number
    onPressLike?(): void
    like?: boolean
    imageProduct?: string
    onPressAddToCart?(): void
    title?: string
    price?: string
    percent?: string
    customStyle?: any
    item?: any
    onPress?(): void
    setProductItem?: any
    setParamCart?: any
    onOpen?: any
}
const {width: screenWidth} = Dimensions.get('window')

const SimilarItemCard = (props: SimilarItemCardProps) => {
    const {
        like = false,
        onPressLike,
        onPressAddToCart,
        title = 'Kính bảo hộ trong suốt chóng giọt bắn',
        price = '960,000',
        customStyle,
        item,
        onPress,
        setProductItem,
        setParamCart,
        onOpen,
    } = props
    const defaultImage = FastStore.getCacheItem(keyFastStore.defaultImage)
    const defaultImageUrl = defaultImage?.find(
        (item) => item.type === 'POST',
    )?.url

    const {postGift, unitPrice, postType} = item || {}
    const {maxDiscount, unitPricePromotion} = postGift || {}

    // !Remove call API detail in list
    const paramsCart = transformCartData(item)

    const {t} = useTranslation()

    let textAmount
    let isPromotion = false
    if (item?.postType?.code === PostTypeCode.GROUP) {
        textAmount =
            item?.minUnitPrice !== 0
                ? `${formatCurrency(item?.minUnitPrice, '')}- ${formatCurrency(
                      item?.maxUnitPrice,
                  )}`
                : 'Tư vấn báo giá'
    } else if (item?.postType?.code === PostTypeCode.COMBO) {
        textAmount = formatCurrency(item?.totalUnitPrice)
    } else {
        textAmount = item?.unitPrice
            ? formatCurrency(item?.unitPrice)
            : t('product.reportPice')
        isPromotion = item?.postGift?.unitPricePromotion ? true : false
    }

    const renderMoney = () => {
        if (unitPricePromotion) {
            return (
                <View style={styles.price}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.txtPrice} numberOfLines={1}>
                            {formatCurrency(unitPricePromotion)}
                        </Text>
                        <Text style={[styles.txtPriceRaw]} numberOfLines={1}>
                            {formatCurrency(unitPrice)}
                        </Text>
                    </View>
                </View>
            )
        }
        return (
            <View style={styles.price}>
                {/* <Text style={styles.txtPrice}>{formatCurrency(unitPrice)}</Text> */}
                <Text style={styles.txtPrice}>{textAmount}</Text>
            </View>
        )
    }

    const renderPostType = () => {
        if (postType.code !== 'SINGLE') {
            return (
                <View style={styles.postTypeWrapper}>
                    <Text style={styles.postType}>{postType.code}</Text>
                </View>
            )
        }
        return <View />
    }

    const onAddToCart = async () => {
        await new Promise((resolve) => {
            setProductItem(item)
            setTimeout(resolve, 0) // Ensure state updates are processed
        })

        await new Promise((resolve) => {
            setParamCart(paramsCart)
            setTimeout(resolve, 0) // Ensure state updates are processed
        })

        await onOpen()
    }
    return (
        <BaseTouchable
            style={[styles.container, customStyle]}
            key={props?.key}
            onPress={onPress}
        >
            {maxDiscount && (
                <View style={styles.maxDiscount}>
                    <Text style={styles.maxDiscountText}>
                        {Math.round(maxDiscount * 100) / 100}%
                    </Text>
                </View>
            )}
            {renderPostType()}
            <View style={styles.imgProduct}>
                <BaseImage
                    source={getImageSource(
                        item?.avatarImage?.url,
                        defaultImageUrl,
                    )}
                    style={styles.imgProduct}
                    defaultImageUrl={defaultImageUrl}
                />
                {/* <BaseTouchable
                    customStyle={styles.btnHeart}
                    onPress={onPressLike}
                >
                    <BaseIcon
                        size={20}
                        source={like ? icHeartActive : icHeart}
                    />
                </BaseTouchable> */}
            </View>
            <Text style={styles.txtTitle} numberOfLines={2}>
                {item?.name || title}
            </Text>
            {/* Price */}
            {renderMoney()}
            {/* <View style={styles.price}>
                <Text style={styles.txtPrice}>{item ? textAmount : price}</Text>
            </View> */}
            <View style={styles.bottomWrapper}>
                <View style={styles.soldWrapper}>
                    <BaseIcon size={14} source={ic_cart_detail} />
                    <Text>{item.postSoldQuantity}</Text>
                </View>
                {item?.postType?.code === 'GROUP' ||
                item?.postType?.code === 'COMBO' ||
                (item?.postType?.code === 'SINGLE' &&
                    item?.postSubPosts?.length > 0) ? (
                    <View style={styles.size24} />
                ) : (
                    <BaseTouchable
                        customStyle={styles.btnAddToCart}
                        onPress={onAddToCart}
                    >
                        <BaseIcon size={24} source={icShopping} />
                    </BaseTouchable>
                )}
            </View>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        width: (screenWidth - 36) / 2,
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: 0.5,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
        paddingHorizontal: 12,
        paddingVertical: 12,
        backgroundColor: Colors.white,
        borderRadius: 12,
        marginRight: 12,
        marginBottom: 12,
        position: 'relative',
    },
    maxDiscount: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: Colors.backgroundColor7,
        paddingHorizontal: 10,
        paddingVertical: 2,
        zIndex: 10,
        borderBottomLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    maxDiscountText: {
        color: Colors.primary[500],
        fontWeight: 'bold',
    },
    imgProduct: {
        width: '100%',
        height: 144,
    },
    txtTitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        minHeight: 36,
    },
    price: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    priceContainer: {
        flexDirection: 'column',
        flex: 1,
    },
    txtPrice: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
        flexShrink: 1,
    },

    size24: {
        height: 24,
        width: 24,
    },

    txtPriceRaw: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '400',
        // color: Colors.orange,
        textDecorationLine: 'line-through',
        flexShrink: 1,
    },
    btnAddToCart: {
        marginLeft: 20,
        alignSelf: 'flex-start',
    },
    soldWrapper: {
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center',
    },
    bottomWrapper: {
        flexDirection: 'row',
        flex: 1,
        gap: 10,
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    postTypeWrapper: {
        position: 'absolute',
        top: 0,
        left: 0,
        borderBottomRightRadius: 12,
        borderTopLeftRadius: 12,
        backgroundColor: '#ffc107',
        paddingHorizontal: 10,
        paddingVertical: 2,
        zIndex: 10,
    },
    postType: {
        color: Colors.white,
        fontWeight: 'bold',
    },
})
export default SimilarItemCard
