import {formatCurrency} from '@/common'
import {PostTypeCode, useTranslation} from '@/core'
import {useCallback, useEffect, useState} from 'react'
import {getDetailDocument} from '../helpers'
import {ORDER_STATUS} from '../types'
import {get} from 'lodash'

const useDetailTab = ({idDocument, statusDocument, quoteLog}) => {
    const [data, setData] = useState({
        orderStatus: statusDocument,
        priceQuoteLogs: quoteLog,
        isQuotation: false,
        listData: [],
        dataSummary: {
            total: '',
            discount: '',
            totalQuote: '',
        },
    })

    const {t} = useTranslation()

    const sumTotalHaveQuantity = useCallback((list, key, keyQuantity) => {
        return list.reduce(
            (sum, item) => sum + get(item, key, 0) * get(item, keyQuantity, 0),
            0,
        )
    }, [])

    const mapData = (subLevel) => (item) => {
        item.subCartItems = item.subCartItems?.map(mapData(++subLevel))

        if (subLevel === 2 && item.postType?.code === PostTypeCode.SUB_OPTION) {
            item.unitPrice = sumTotalHaveQuantity(
                item.subCartItems,
                'unitPrice',
                'postQuantity',
            )
            item.quotePrice = sumTotalHaveQuantity(
                item.subCartItems,
                'quotePrice',
                'quantityPriceQuote',
            )
            item.quantityPriceQuote = item.postQuantity
        }

        return item
    }

    useEffect(() => {
        getDetailDocument(idDocument).then(({response}: any) => {
            const {
                cartResponse,
                orderStatus,
                priceQuoteLogs,
                totalDiscount,
                totalPrice,
                finalTotalPrice,
            } = response || {}
            if (!cartResponse?.cartItems?.length) return
            const isQuotation = orderStatus === ORDER_STATUS.ChoBaoGia
            const listData = cartResponse?.cartItems.map?.(mapData(0))
            setData({
                orderStatus,
                isQuotation,
                priceQuoteLogs,
                listData,
                dataSummary: {
                    total: isQuotation ? '' : formatCurrency(finalTotalPrice),
                    discount: isQuotation ? '' : formatCurrency(totalDiscount),
                    totalQuote: isQuotation
                        ? t('managerSetting.waitPrice')
                        : formatCurrency(totalPrice),
                },
            })
        })
    }, [])

    return {...data}
}

export default useDetailTab
