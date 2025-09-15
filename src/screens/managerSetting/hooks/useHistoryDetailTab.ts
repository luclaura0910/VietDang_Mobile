import {get} from 'lodash'
import {useCallback, useEffect, useState} from 'react'
import {getDocumentOrder} from './../helpers'
import {PostTypeCode} from '@/core'

const LIST_CODE_GROUP = [PostTypeCode.COMBO, PostTypeCode.GROUP]

export const useHistoryDetailTab = (orderId) => {
    const [listData, setListData] = useState([])

    const sumTotal = useCallback((list, key) => {
        return list.reduce((sum, item) => sum + get(item, key, 0), 0)
    }, [])

    const sumTotalHaveQuantity = useCallback((list, key, keyQuantity) => {
        return list.reduce((sum, item) => {
            const {postType, subCartItems = []} = item
            if (postType?.code !== PostTypeCode.SUB_OPTION) {
                return sum + get(item, key, 0) * get(item, keyQuantity, 0)
            }
            return sum + sumTotalHaveQuantity(subCartItems, key, keyQuantity)
        }, 0)
    }, [])

    const mapData = useCallback((item) => {
        if (!LIST_CODE_GROUP.includes(item.postType.code)) {
            return {
                ...item,
                totalPrice: item.unitPrice * item.postQuantity,
                totalPriceQuote: item.quotePrice * item.quantityPriceQuote,
            }
        }
        const {subCartItems = []} = item
        const totalPrice = sumTotalHaveQuantity(
            subCartItems,
            'unitPrice',
            'postQuantity',
        )
        const totalPriceQuote = sumTotalHaveQuantity(
            subCartItems,
            'quotePrice',
            'quantityPriceQuote',
        )

        return {
            ...item,
            unitPrice: totalPrice,
            quotePrice: totalPriceQuote,
            totalPrice,
            totalPriceQuote,
            quantityPriceQuote: sumTotal(subCartItems, 'quantityPriceQuote'),
        }
    }, [])

    useEffect(() => {
        getDocumentOrder(orderId).then(({response}) => {
            const {cartResponse} = response?.[0] || {}
            if (!cartResponse?.cartItems?.length) return
            const mapOrder = cartResponse?.cartItems?.map?.(mapData)
            setListData(mapOrder)
        })
    }, [])

    return {listData}
}

export default useHistoryDetailTab
