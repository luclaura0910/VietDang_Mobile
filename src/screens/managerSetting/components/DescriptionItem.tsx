import {Colors, Spacing, formatCurrency} from '@/common'
import {get, set} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {memo, useEffect, useMemo, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import {ORDER_STATUS} from '../types'
import {LIST_DESC_QUOTATION, LIST_DESC_WAIT_PRICE} from '../helpers'
import {useTranslation} from '@/core'

const DescriptionItem = ({item}) => {
    const [dataDesc, setDataDesc] = useState<any>([])

    const {t} = useTranslation()

    const LIST_DESC = useMemo(() => {
        if (item?.eOrderStatus === ORDER_STATUS.ChoBaoGia) {
            return LIST_DESC_WAIT_PRICE
        }
        return LIST_DESC_QUOTATION
    }, [item.eOrderStatus])

    useEffect(() => {
        set(item, 'totalPrice', item.unitPrice * item.postQuantity)
        set(item, 'totalFinalPrice', item.quotePrice * item.quantityPriceQuote)
        const data = LIST_DESC.map((itemDesc) => {
            const {key, type} = itemDesc
            const isQuotation = item?.eOrderStatus === ORDER_STATUS.ChoBaoGia
            let value = get(item, key, type === 'string' ? '' : 0)
            if (type === 'money') value = formatCurrency(value)
            if (type === 'moneyQuote') {
                value = isQuotation
                    ? t('managerSetting.waitPrice')
                    : formatCurrency(value)
            }
            if (type === 'quantityQuote') {
                value = isQuotation ? t('managerSetting.waitPrice') : value
            }
            return {
                ...itemDesc,
                value,
            }
        }).filter((item) => item.value !== '')
        setDataDesc(data)
    }, [])

    const renderItem = (item, index) => {
        const {title, value} = item || {}
        const backgroundColor = index % 2 ? Colors.white : Colors.yellow[50]
        return (
            <HStack
                key={`description_${index}`}
                style={[styles.container, {backgroundColor}]}
            >
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.value}>{value}</Text>
            </HStack>
        )
    }

    return <View style={styles.flex1}>{dataDesc.map(renderItem)}</View>
}

const styles = StyleSheet.create({
    flex1: {flex: 1},
    container: {
        flex: 1,
        padding: Spacing[2],
    },
    title: {flex: 0.4, color: Colors.gray[400]},
    value: {flex: 0.6},
})

export default memo<any>(DescriptionItem)
