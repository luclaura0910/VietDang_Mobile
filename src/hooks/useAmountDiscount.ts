import {formatCurrency} from '@/common'
import {useMemo} from 'react'

export const useAmountDiscount = ({validPromotions, amount}) => {
    const {amountDiscount, discountPost} = useMemo(() => {
        const find = validPromotions.find(
            (promotion) => !!promotion?.postDiscount,
        )
        let amountDiscount = 0
        let discountPost = 0
        if (find) {
            discountPost = find.postDiscount
            amountDiscount = (amount * (100 - discountPost)) / 100
        }
        return {amountDiscount, discountPost}
    }, [validPromotions, amount])

    const textDiscount = useMemo(
        () => (amountDiscount ? formatCurrency(amountDiscount) : ''),
        [amountDiscount],
    )

    return {amountDiscount, textDiscount, discountPost}
}
