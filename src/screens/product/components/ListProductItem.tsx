import {
    Colors,
    FontSizes,
    Radius,
    Spacing,
    WidthScreen,
    randomNumber,
    formatCurrency,
    getImageSource,
} from '@/common'
import {PostTypeCode, ProductTypeCode, useTranslation} from '@/core'
import {format} from 'date-fns'
import {Text, View} from 'native-base'
import React, {FC, memo, useMemo} from 'react'
import {ImageBackground, StyleSheet, TouchableOpacity} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {Post_Type_Config} from './TextPostType'

interface Props {
    id?: number
    namePost?: string
    country?: string
    manufacturer?: string
    expirationDate?: string
    postType?: string
    productType?: string
    unitPrice?: number
    minUnitPrice?: number
    maxUnitPrice?: number
    totalUnitPrice?: number
    maxDiscount?: number
    discountText?: string
    image?: any
    unitPricePromotion?: number
    onPressGoToDetail?: any
}

const ListProductItem: FC<Props> = (props) => {
    const {
        namePost,
        country,
        manufacturer,
        expirationDate,
        postType,
        productType,
        unitPrice,
        minUnitPrice,
        maxUnitPrice,
        totalUnitPrice,
        maxDiscount,
        discountText,
        image,
        unitPricePromotion,
        onPressGoToDetail,
    } = props || {}

    const {t} = useTranslation()

    const renderInfoSale = () => {
        const isGroup = ['GROUP', 'COMBO'].includes(postType || '')

        const Comp = isGroup ? Post_Type_Config[postType || ''] : null

        const priceSave = Number(unitPrice) - Number(unitPricePromotion)

        const isPromotion = priceSave > 0

        return (
            <View alignSelf={'flex-start'}>
                {Comp ? <Comp>{postType}</Comp> : null}
                {isPromotion && (
                    <Text style={styles.textInfoSale}>
                        {t('product.saveAmount').replace(
                            '{amount}',
                            formatCurrency(priceSave),
                        )}
                    </Text>
                )}
            </View>
        )
    }

    const renderQuantity = () => {
        const quantity = randomNumber(0, 100)

        return quantity % 2 === 0 ? (
            <Text fontSize={'2xs'}>
                {t('product.numberProduct').replace(
                    '{quantity}',
                    quantity + '',
                )}
            </Text>
        ) : null
    }

    const renderExpire = () => {
        return expirationDate ? (
            <Text fontSize={'2xs'}>
                {t('product.expirationDate').replace(
                    '{expirationDate}',
                    format(new Date(expirationDate), 'dd/MM/yyyy'),
                )}
            </Text>
        ) : null
    }

    const renderBrand = () => {
        return manufacturer ? (
            <Text fontSize={'2xs'}>
                {t('product.manufacture').replace(
                    '{manufacture}',
                    manufacturer,
                )}
            </Text>
        ) : null
    }

    const renderOrigin = () => {
        return country ? (
            <Text fontSize={'2xs'}>
                {t('product.origin').replace('origin', country)}
            </Text>
        ) : null
    }

    const renderButtonReportPrice = () => {
        return (
            <View style={[styles.viewFooter, styles.viewReportPrice]}>
                <Text bold color={Colors.white} fontSize={FontSizes['2xs']}>
                    {t('product.reportPice')}
                </Text>
            </View>
        )
    }

    const renderAmount = () => {
        let textAmount
        let isPromotion = false
        if (postType === PostTypeCode.GROUP) {
            textAmount = `${formatCurrency(
                minUnitPrice,
                '',
            )} - ${formatCurrency(maxUnitPrice)}`
        } else if (postType === PostTypeCode.COMBO) {
            textAmount = formatCurrency(totalUnitPrice)
        } else {
            textAmount = formatCurrency(unitPrice)
            isPromotion = unitPricePromotion ? true : false
        }

        return (
            <View style={styles.viewFooter}>
                <Text
                    strikeThrough={isPromotion}
                    color={isPromotion ? Colors.gray[400] : Colors.red[600]}
                >
                    {textAmount}
                </Text>
                {unitPricePromotion && (
                    <Text color={Colors.red[600]}>
                        {formatCurrency(unitPricePromotion)}
                    </Text>
                )}
            </View>
        )
    }

    const renderFooter = useMemo(
        () =>
            productType === ProductTypeCode.HAS_UNIT_PRICE
                ? renderAmount()
                : renderButtonReportPrice(),
        [productType, postType],
    )

    const renderPromotionDiscount = () => {
        if (!maxDiscount) return null
        return (
            <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                colors={[Colors.red[300], Colors.red[700]]}
                style={styles.viewPromotionPercent}
            >
                <Text style={styles.textPromotionPercent}>
                    {`-${Math.round(maxDiscount)}%`}
                </Text>
            </LinearGradient>
        )
    }

    const renderPromotionText = () => {
        if (!discountText) return null
        return (
            <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                colors={[Colors.red[300], Colors.red[700]]}
                style={styles.viewPromotionPercent}
            >
                <Text style={styles.textPromotionPercent}>{discountText}</Text>
            </LinearGradient>
        )
    }

    const renderPromotion = () => {
        return (
            <>
                {!!maxDiscount && renderPromotionDiscount()}
                {!!discountText && renderPromotionText()}
            </>
        )
    }

    const onPressProductItem = () => {
        onPressGoToDetail(props)
    }

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPressProductItem}
            style={styles.viewItem}
        >
            <ImageBackground
                style={styles.imageCategory}
                source={getImageSource(image)}
            >
                {renderPromotion()}
            </ImageBackground>
            {renderInfoSale()}
            <Text fontSize={'xs'} numberOfLines={3} bold>
                {namePost}
            </Text>
            {renderQuantity()}
            {renderExpire()}
            {renderBrand()}
            {renderOrigin()}
            {renderFooter}
            {/* {renderTest()} */}
        </TouchableOpacity>
    )
}

export default memo(ListProductItem)

const styles = StyleSheet.create({
    viewItem: {
        width: WidthScreen / 2 - Spacing[3] * 2,
        overflow: 'hidden',
        backgroundColor: Colors.white,
        margin: Spacing[3],
        padding: Spacing[3],
        minHeight: 270,
    },
    imageCategory: {
        width: '100%',
        height: 100,
    },
    viewFooter: {
        marginTop: 'auto',
        paddingVertical: Spacing[2],
    },
    viewReportPrice: {
        backgroundColor: Colors.blue[400],
        borderRadius: Radius['3xl'],
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewPromotionPercent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        borderTopRightRadius: Radius.md,
    },
    textPromotionPercent: {
        paddingHorizontal: Spacing[2],
        fontSize: FontSizes['2xs'],
        color: Colors.white,
        fontWeight: 'bold',
    },
    textInfoSale: {
        marginVertical: Spacing[1],
        backgroundColor: Colors.primary[600],
        fontSize: FontSizes['2xs'],
        padding: Spacing[1],
        borderRadius: Radius.md,
        overflow: 'hidden',
        color: Colors.white,
        alignSelf: 'flex-start',
    },
})
