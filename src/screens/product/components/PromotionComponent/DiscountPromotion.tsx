import {StyleSheet, View} from 'react-native'
import React, {memo, useMemo} from 'react'
import {Colors, Spacing, formatCurrency} from '@/common'
import {HTMLContentModel, HTMLElementModel} from 'react-native-render-html'
import {useTranslation} from '@/core'
import {HTMLView} from '@/components'
import { customRound } from '@/core/analytic/helper'

const DiscountPromotion = ({
    quantity,
    unitPrice,
    postDiscount,
    postQuantityCondition,
}) => {
    const {t} = useTranslation()

    const amountDiscount = useMemo(() => {
        return customRound((unitPrice * (100 - postDiscount)) / 100)
    }, [postDiscount])

    const source = useMemo(() => {
        let html = t('product.discountDesc')
            .replace('{postDiscount}', postDiscount + '')
            .replace(
                '{amountDiscount}',
                formatCurrency(unitPrice - amountDiscount),
            )
            .replace('{postQuantityCondition}', postQuantityCondition + '')
        if (quantity >= postQuantityCondition) {
            const totalAmountDiscount =
                unitPrice * quantity - amountDiscount * quantity

            html = t('product.discountNumSelected').replace(
                '{number}',
                quantity + '',
            )
            html += t('product.unitPrice').replace(
                '{amount}',
                formatCurrency(unitPrice),
            )
            html += t('product.discount')
                .replace('{discount}', postDiscount + '%')
                .replace('{amount}', formatCurrency(totalAmountDiscount))
            html += t('product.intoMoney').replace(
                '{amount}',
                formatCurrency(amountDiscount * quantity),
            )
        }
        return {html}
    }, [quantity])

    return (
        <View style={styles.viewDiscount}>
            <HTMLView
                customHTMLElementModels={CustomTag}
                tagsStyles={TagsStyles}
                source={source}
            />
        </View>
    )
}

export default memo<any>(DiscountPromotion)

const TagsStyles = {
    p: {marginVertical: Spacing[1]},
}

const CustomTag = {
    amount: HTMLElementModel.fromCustomModel({
        tagName: 'amount',
        mixedUAStyles: {color: Colors.red[600]},
        contentModel: HTMLContentModel.textual,
    }),
}

const styles = StyleSheet.create({
    viewDiscount: {
        backgroundColor: Colors.white,
        marginVertical: Spacing[2],
        padding: Spacing[1],
    },
})
