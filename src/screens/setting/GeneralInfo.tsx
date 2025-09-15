import {ScrollView} from 'native-base'
import React, {memo, useEffect, useState} from 'react'
import {getDataInfoUser} from '../cart/helper'
import InfoItem from './components/InfoItem'
import {useTranslation} from '@/core'

const GeneralInfo = () => {
    const [data, setData] = useState<any>({})

    const {t} = useTranslation()

    useEffect(() => {
        getDataInfoUser('')
            .then((dataUser) => setData(dataUser))
            .catch(() => {})
    }, [])

    const {
        name,
        phoneNumber1,
        taxCode,
        address,
        paymentMethod,
        exchangeRate,
        warehouse,
    } = data || {}

    return (
        <ScrollView bounces={false}>
            <InfoItem title={t('payment.nameBuyer')} value={name} />
            <InfoItem title={t('payment.phone')} value={phoneNumber1} />
            <InfoItem title={t('payment.MST')} value={taxCode} />
            <InfoItem title={t('payment.addressContract')} value={address} />
            <InfoItem title={t('payment.addressDelivery')} value={address} />
            <InfoItem
                title={t('payment.paymentMethod')}
                value={paymentMethod?.name}
            />
            <InfoItem
                title={t('payment.paymentUnit')}
                value={exchangeRate?.code}
            />
            <InfoItem
                title={t('payment.exchangeRate')}
                value={exchangeRate?.rate}
            />
            <InfoItem title={t('payment.warehouse')} value={warehouse?.name} />
        </ScrollView>
    )
}

export default memo(GeneralInfo)
