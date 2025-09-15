import {debounce} from 'lodash'
import {HStack} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import ButtonSelected from '../ButtonSelected'
import {IFilterComp} from '../../types'
import {useTranslation} from '@/core'

interface Props extends IFilterComp {}

const ProductType: FC<Props> = ({setFilter, filterValue}) => {
    const [selectedValue, setSelectedValue] = useState<string[]>(
        filterValue?.productTypeIds?.split?.(',').filter?.((item) => !!item) ||
            [],
    )

    const {t} = useTranslation()

    const debounceSetFilter = useCallback(debounce(setFilter, 200), [])

    useEffect(() => {
        setSelectedValue(
            filterValue?.productTypeIds
                ?.split?.(',')
                .filter?.((item) => !!item) || [],
        )
    }, [filterValue?.productTypeIds])

    const DATA = useMemo(
        () => [
            {label: t('unitPrice'), value: '1'},
            {label: t('quotePrice'), value: '2'},
        ],
        [],
    )

    useEffect(() => {
        debounceSetFilter({
            productTypeIds: selectedValue?.join(','),
            isReset: true,
        })
    }, [selectedValue.length])

    const onSelected = (value) => (isSelected) => {
        setSelectedValue((prev) => {
            if (isSelected) return [...prev, value]
            else return prev.filter((item) => item !== value)
        })
    }

    const renderPostTypeItem = useCallback(
        (item) => {
            const {value, label} = item || {}
            return (
                <ButtonSelected
                    key={value}
                    text={label}
                    isSelected={selectedValue.includes(value)}
                    onChangeValue={onSelected(value)}
                />
            )
        },
        [selectedValue.length],
    )

    return <HStack>{DATA?.map?.(renderPostTypeItem)}</HStack>
}

export default memo(ProductType)
