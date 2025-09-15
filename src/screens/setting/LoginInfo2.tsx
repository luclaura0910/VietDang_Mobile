import {listPathValid} from '@/common'
import {useTranslation} from '@/core'
import {get, identity, pick, pickBy} from 'lodash'
import {Flex} from 'native-base'
import React, {memo, useEffect, useMemo, useState} from 'react'
import InfoItem from './components/InfoItem'
import {getDataLogin} from './helpers'

const LoginInfo = () => {
    const {t} = useTranslation()

    const CONFIG = useMemo(
        () => ({
            name: t('setting.namePartner'),
            code: t('setting.nameLogin'),
            address: t('setting.addressPartner'),
            'department.name': t('departmentName'),
            'store.name': t('payment.warehouse'),
        }),
        [],
    )

    const [data, setData] = useState<any>({})

    useEffect(() => {
        getDataLogin()
            .then((userProfile) => userProfile && setData(userProfile))
            .catch(() => {})
    }, [])

    const {dataInfo, listPath} = useMemo(() => {
        const listKey = Object.keys(CONFIG)
        const dataInfoTemp = pick(pickBy(data, identity), listKey)
        const listPathTemp = listPathValid(listKey, dataInfoTemp)
        return {dataInfo: dataInfoTemp, listPath: listPathTemp}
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

    return <Flex>{listPath?.map?.(renderItem)}</Flex>
}

export default memo(LoginInfo)
