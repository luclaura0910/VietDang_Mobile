import {HStack, Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import ButtonSelected from '../ButtonSelected'
import {debounce} from 'lodash'
import {IFilterComp} from '../../types'
import Promotion from './Promotion'
import {PostTypeCode, useTranslation} from '@/core'
import {StyleSheet} from 'react-native'
import {Spacing} from '@/common'

interface Props extends IFilterComp {
    haveTitle?: boolean
}

const PostType: FC<Props> = ({haveTitle = false, setFilter, filterValue}) => {
    const [selectedValue, setSelectedValue] = useState<String[]>(
        filterValue?.postType?.split?.(',') || [],
    )

    const {t} = useTranslation()

    const DATA = useMemo(
        () =>
            Object.keys(PostTypeCode)
                .filter((item) => item !== PostTypeCode.SUB_OPTION)
                .map((key) => ({label: key, value: key})),
        [],
    )

    useEffect(() => {
        setSelectedValue(filterValue?.postType?.split?.(',') || [])
    }, [filterValue?.postType])

    const debounceSetFilter = useCallback(debounce(setFilter, 200), [])

    useEffect(() => {
        debounceSetFilter({postType: selectedValue?.join(','), isReset: true})
    }, [selectedValue.length])

    const onSelected = (value) => (isSelected) => {
        setSelectedValue((prev) => {
            if (isSelected) return [...prev, value]
            else return prev.filter((item) => item != value)
        })
    }

    const renderPostTypeItem = useCallback(
        (item) => {
            const {value, label} = item || {}
            return (
                <ButtonSelected
                    key={value}
                    text={label}
                    isSelected={selectedValue?.includes(value.toString())}
                    onChangeValue={onSelected(value)}
                />
            )
        },
        [selectedValue.length],
    )

    return (
        <>
            {haveTitle && <Text style={styles.title}>{t('type')}</Text>}
            <HStack flexWrap={'wrap'}>
                <Promotion setFilter={setFilter} filterValue={filterValue} />
                {DATA?.map?.(renderPostTypeItem)}
            </HStack>
        </>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        fontWeight: '500',
        margin: Spacing[1],
        marginBottom: Spacing[2],
    },
})

export default memo(PostType)
