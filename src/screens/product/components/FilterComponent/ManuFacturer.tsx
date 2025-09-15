import {Spacing} from '@/common'
import {BottomSelectionList} from '@/components'
import {ManuFacturerRealm, getRealm, useTranslation} from '@/core'
import {Text} from 'native-base'
import React, {FC, memo, useEffect, useState} from 'react'
import {StyleSheet} from 'react-native'
import {IFilterComp} from '../../types'

interface Props extends IFilterComp {}

const ManuFacturer: FC<Props> = ({setFilter}) => {
    const [data, setData] = useState<any[]>([])
    const [selectedValue, setSelectedValue] = useState<number[]>([])

    const {t} = useTranslation()

    useEffect(() => {
        getRealm(ManuFacturerRealm.TAG).then((realm) => {
            setData(
                realm
                    ?.map?.((item) => ({
                        ...item,
                        label: item?.name,
                        value: item?.id,
                    }))
                    .filter((item) => item?.value !== 1)
                    .sort((a, b) => a?.label?.localeCompare(b?.label)),
            )
        })
    }, [])

    const onSelected = (values: number[]) => {
        setSelectedValue(values)
        setFilter({manufacturer: values?.join?.(',')})
    }

    return (
        <>
            <Text style={styles.title}>{t('manufacture')}</Text>
            <BottomSelectionList
                data={data}
                isMulti
                selectedValue={selectedValue}
                placeholder={t('product.choosePostType')}
                onSelected={onSelected}
            />
        </>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: '500',
        margin: Spacing[1],
    },
})

export default memo(ManuFacturer)
