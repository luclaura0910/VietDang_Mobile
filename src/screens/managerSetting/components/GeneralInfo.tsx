import {InfoItem} from '@/components'
import {getDocumentInfo} from '@/screens/cart/helper'
import {get} from 'lodash'
import {ScrollView} from 'native-base'
import React, {memo, useEffect, useMemo, useState} from 'react'
import {useTranslation} from '@/core'

const GeneralInfo = ({documentId}) => {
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
        getDocumentInfo(documentId)
            .then(({response}: any) => setData(response))
            .catch(() => {})
    }, [])

    // const {dataInfo, listPath} = useMemo(() => {
    //     const listKey = Object.keys(CONFIG);
    //     const dataInfo = pick(pickBy(data, identity), listKey);
    //     const listPath = listPathValid(listKey, dataInfo);
    //     return {dataInfo, listPath};
    // }, [data]);

    const renderItem = (path) => {
        return (
            <InfoItem
                key={`item_${path}`}
                title={CONFIG[path]}
                value={get(data, path)}
            />
        )
    }

    return (
        <ScrollView bounces={false}>
            {Object.keys(CONFIG)?.map?.(renderItem)}
        </ScrollView>
    )
}

export default memo(GeneralInfo)
