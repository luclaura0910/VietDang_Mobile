import {icHeart, icHeartActive, icShopping, imgSaleItemCart} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet, View, Dimensions} from 'react-native'
import {Colors, formatCurrency} from '@/common'
import {BaseImage} from '@/components'
import {PostTypeCode, useTranslation} from '@/core'

interface SearchSimilarItemCardProps {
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
}
const {width: screenWidth} = Dimensions.get('window')

const SearchSimilarItemCard = (props: SearchSimilarItemCardProps) => {
    const {
        like = false,
        onPressLike,
        onPressAddToCart,
        title = 'Kính bảo hộ trong suốt chóng giọt bắn',
        price = '960,000',
        customStyle,
        item,
        onPress,
    } = props
    const {t} = useTranslation()

    let textAmount
    let isPromotion = false
    if (item?.postType?.code === PostTypeCode.GROUP) {
        textAmount =
            item?.minUnitPrice !== 0
                ? `${formatCurrency(item?.minUnitPrice, '')} - ${formatCurrency(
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
    return (
        <BaseTouchable
            style={[styles.container, customStyle]}
            key={props?.key}
            onPress={onPress}
        >
            <View style={styles.imgProduct}>
                <BaseImage
                    source={item?.avatarImage?.url}
                    style={styles.imgProduct}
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
            <View style={styles.price}>
                <Text style={styles.txtPrice}>{item ? textAmount : price}</Text>
                {item?.postType?.code === 'GROUP' ||
                item?.postType?.code === 'COMBO' ||
                (item?.postType?.code === 'SINGLE' &&
                    item?.postSubPosts?.length > 0) ? (
                    <View />
                ) : (
                    <BaseTouchable
                        customStyle={styles.btnAddToCart}
                        onPress={onPressAddToCart}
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
    },
    btnHeart: {
        position: 'absolute',
        top: 0,
        right: 0,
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
    txtPrice: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
        flexShrink: 1,
    },
    btnAddToCart: {
        marginLeft: 20,
        alignSelf: 'flex-start',
    },
})
export default SearchSimilarItemCard
