import {
    icGear,
    icHeart,
    icHeartActive,
    icShopping,
    imgSaleItemCart,
} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet, View, Dimensions} from 'react-native'
import {Colors, formatCurrency} from '@/common'
import {BaseImage} from '@/components'
import {PostTypeCode, useTranslation} from '@/core'

interface CustomCartListItemCardProps {
    key?: number
    title?: string
    price?: string
    customStyle?: any
    item?: any
    onPress?(): void
    sampleCart?: boolean
    onPressGear?(): void
}
const {width: screenWidth} = Dimensions.get('window')

const CustomCartListItemCard = (props: CustomCartListItemCardProps) => {
    const {
        title = 'Kính bảo hộ trong suốt chóng giọt bắn',
        price = '960,000',
        customStyle,
        item,
        onPress,
        sampleCart = false,
        onPressGear,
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
            </View>
            <Text style={styles.txtTitle} numberOfLines={2}>
                {item?.name || title}
            </Text>
            <View style={styles.price}>
                <Text style={styles.txtPrice}>
                    {item.finalTotalPrice != 0
                        ? formatCurrency(item.finalTotalPrice)
                        : 'Chờ báo giá'}
                </Text>
            </View>
            <View style={styles.amountAndIconGear}>
                <Text style={styles.txtAmount}>{`SL: ${
                    item.totalCartItem ?? 1
                } sản phẩm`}</Text>
                {sampleCart && (
                    <BaseTouchable onPress={onPressGear}>
                        <BaseIcon source={icGear} size={20} />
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
            height: 0,
        },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 1,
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
        marginTop: 8,
        fontSize: 14,
        lineHeight: 18,
        fontWeight: '500',
        minHeight: 36,
    },
    txtAmount: {
        marginTop: 4,
        fontSize: 14,
        lineHeight: 18,
        fontWeight: '400',
        minHeight: 20,
        color: Colors.text2,
    },
    price: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    txtPrice: {
        marginVertical: 4,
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
    amountAndIconGear: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
})
export default CustomCartListItemCard
