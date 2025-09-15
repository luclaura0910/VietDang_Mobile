import {listPathValid} from '@/common'
import {get, identity, pick, pickBy} from 'lodash'
import {ScrollView} from 'native-base'
import React, {memo, useEffect, useMemo, useState} from 'react'
import {getHistoryInfo} from '../helpers'
import {InfoItem} from '@/components'
import {useTranslation} from '@/core'

const HistoryInfo = ({orderId}) => {
    const [data, setData] = useState<any>({})
    const {t} = useTranslation()

    const CONFIG = useMemo(
        () => ({
            orderStatusName: t('orderStatus.title'),
            orderId: t('orderStatus.itemOrderId'),
            nameStaff: t('managerSetting.saleName'),
            nameSaleAdmin: t('managerSetting.saleNameAdmin'),
        }),
        [],
    )

    useEffect(() => {
        getHistoryInfo(orderId).then(({response}: any) => {
            setData(response)
        })
    }, [])

    const {dataInfo, listPath} = useMemo(() => {
        const listKey = Object.keys(CONFIG)
        const dataInfo = pick(pickBy(data, identity), listKey)
        const listPath = listPathValid(listKey, dataInfo)
        return {dataInfo, listPath}
    }, [data])

    const renderItem = (path) => {
        return (
            <InfoItem
                key={`item_${path}`}
                title={CONFIG[path]}
                value={get(dataInfo, path)}
            />
        )
    }

    return (
        <ScrollView bounces={false}>{listPath?.map?.(renderItem)}</ScrollView>
    )
}

export default memo(HistoryInfo)
