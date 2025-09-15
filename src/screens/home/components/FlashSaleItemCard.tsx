import {
    icHeart,
    icHeartActive,
    icShopping,
    imgSaleItemCart,
} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet, View} from 'react-native'
import {Colors} from '@/common'
import {BaseImage} from '@/components'

interface FlashSaleItemCardProps {
    key?: number
    onPressLike?(): void
    like?: boolean
    imageProduct?: string
    onPressAddToCart?(): void
    title?: string
    price?: string
    percent?: string
    customStyle?: any
}

const FlashSaleItemCard = (props: FlashSaleItemCardProps) => {
    const {
        like = false,
        onPressLike,
        onPressAddToCart,
        title = 'Kính bảo hộ trong suốt chóng giọt bắn',
        price = '960,000',
        customStyle
    } = props
    return (
        <View style={[styles.container, customStyle]} key={props?.key}>
            <BaseImage source={imgSaleItemCart} style={styles.imgProduct} />
            <Text style={styles.txtTitle} numberOfLines={2}>
                {title}
            </Text>
            <View style={styles.price}>
                <Text style={styles.txtPrice}>{price} ₫</Text>
                <BaseTouchable
                    customStyle={styles.btnAddToCart}
                    onPress={onPressAddToCart}
                >
                    <BaseIcon size={24} source={icShopping} />
                </BaseTouchable>
            </View>
            <View style={styles.bestSelling}>
                <View style={styles.percent}></View>
                <Text style={styles.txtBestSelling}>Bán chạy</Text>
            </View>
            <BaseTouchable customStyle={styles.btnHeart} onPress={onPressLike}>
                <BaseIcon size={20} source={like ? icHeartActive : icHeart} />
            </BaseTouchable>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        width: 160,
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
    },
    btnHeart: {
        position: 'absolute',
        top: 12,
        right: 12,
    },
    imgProduct: {
        width: 135,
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
    },
    btnAddToCart: {
        marginLeft: 20,
    },
    bestSelling: {
        height: 14,
        width: '100%',
        backgroundColor: Colors.gray2,
        borderRadius: 10,
        marginTop: 4,
    },
    percent: {
        height: 14,
        width: '70%',
        backgroundColor: Colors.gray3,
        borderRadius: 10,
        position: 'absolute',
    },
    txtBestSelling: {
        fontSize: 12,
        fontWeight: '500',
        textAlign: 'center',
        color: Colors.orange,
    },
})
export default FlashSaleItemCard
