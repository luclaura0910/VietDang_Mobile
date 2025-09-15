import {Colors, formatCurrency} from '@/common'
import {get} from 'lodash'
import {useMemo} from 'react'
import {getTotalSubOptions} from '../helper'
import {ICartItem} from '../types'
import {PostTypeCode, ProductTypeCode} from '@/core'
import {useTranslation} from '@/core'
import {useAmountDiscount} from '@/hooks'

const BG_LEFT = {
    [PostTypeCode.GROUP]: '#648700',
    [PostTypeCode.COMBO]: Colors.blue[400],
    default: 'transparent',
}

export const useCartItem = (item?: ICartItem) => {
    const {
        postType,
        productTypeCode,
        unitPrice,
        unitPricePromotion,
        subCartItems,
        postAvatarImage,
    } = item || {}

    const {t} = useTranslation()

    const postTypeCode = useMemo(
        () => postType?.code || 'SINGLE',
        [postType?.code],
    )

    const imageURL = useMemo(
        () => postAvatarImage?.url || '',
        [postAvatarImage?.url],
    )

    const {
        isGroup,
        isCombo,
        bgColorLeft,
        amount,
        sumAmountSubPost,
        postQuantity,
        isPostQuanEditable,
        maxQuantity,
    } = useMemo(() => {
        const isGroup = postTypeCode === PostTypeCode.GROUP
        const isCombo = postTypeCode === PostTypeCode.COMBO
        const bgColorLeft = BG_LEFT[postTypeCode + ''] || BG_LEFT['default']
        let listSub = subCartItems?.filter?.(
            (item) => item?.postType?.code === PostTypeCode.SUB_OPTION,
        ) as any[]
        let amount = unitPricePromotion || unitPrice
        let postQuantity = item?.postQuantity || 0
        let maxQuantity = item?.maxQuantity || 9999
        let isPostQuanEditable = item?.isPostQuanEditable || false

        if (isGroup) {
            const realPost = get(subCartItems, '[0]', {}) as any
            listSub = realPost?.subCartItems?.filter?.(
                (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
            )
            amount = realPost?.unitPrice
            postQuantity = realPost?.postQuantity
            maxQuantity = realPost?.maxQuantity || 9999
            isPostQuanEditable = realPost?.isPostQuanEditable
        }
        const sumAmountSubPost = getTotalSubOptions(listSub)

        return {
            isGroup,
            isCombo,
            bgColorLeft,
            amount,
            sumAmountSubPost,
            postQuantity,
            maxQuantity,
            isPostQuanEditable,
        }
    }, [JSON.stringify(item)]) as any

    const isGroupOrCombo = useMemo(() => isGroup || isCombo, [isGroup, isCombo])

    const isHaveUnitPrice = useMemo(
        () => productTypeCode === ProductTypeCode.HAS_UNIT_PRICE,
        [productTypeCode],
    )

    const {textColor, textAmount} = useMemo(() => {
        const textColor = isHaveUnitPrice ? Colors.black_17 : Colors.blue[600]
        let textAmount = t('payment.waitPriceReport')
        if (isHaveUnitPrice) {
            textAmount = formatCurrency(amount)
            if (sumAmountSubPost > 0) {
                // textAmount += `\n${t('payment.totalSub').replace(
                //     '{amount}',
                //     formatCurrency(sumAmountSubPost),
                // )}`
                textAmount += ''
            }
        }

        return {
            textColor,
            textAmount,
        }
    }, [isHaveUnitPrice, amount, sumAmountSubPost])

    const subName = useMemo(
        () =>
            Array.isArray(subCartItems) && subCartItems.length > 0
                ? get(subCartItems as any, '[0].name')
                : '',
        [],
    )

    const validPromotions = useMemo(() => {
        if (postType?.code === PostTypeCode.GROUP) {
            return get(item, 'validPromotions', [])
        } else return get(item, 'validPromotions', [])
    }, [postType?.code, subCartItems])

    const {amountDiscount, textDiscount} = useAmountDiscount({
        validPromotions,
        amount,
    })

    return {
        ...item,
        isGroup,
        isCombo,
        isGroupOrCombo,
        textColor,
        textAmount,
        subName,
        bgColorLeft,
        imageURL,
        postTypeCode,
        amount,
        sumAmountSubPost,
        validPromotions,
        postQuantity,
        isPostQuanEditable,
        maxQuantity,
        amountDiscount,
        textDiscount,
    }
}
