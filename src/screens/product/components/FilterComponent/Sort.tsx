/* eslint-disable no-unused-vars */
import {Colors, Spacing} from '@/common'
import {IconVector} from '@/components'
import {useTranslation} from '@/core'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useEffect, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {IFilterComp} from '../../types'

const enum SortType {
    ASC = 'sortUnitPrice,asc',
    DESC = 'sortUnitPrice,desc',
    NONE = '',
}

interface Props extends IFilterComp {}

const Sort: FC<Props> = ({setFilter, filterValue}) => {
    const [selectedValue, setSelectedValue] = useState<string>(SortType.NONE)

    const {t} = useTranslation()

    useEffect(() => {
        setSelectedValue(filterValue?.sort ? filterValue?.sort : SortType.NONE)
    }, [filterValue?.sort])

    useEffect(() => {
        setFilter({sort: selectedValue, isReset: true})
    }, [selectedValue])

    const onChangeType = () => {
        if (selectedValue === SortType.NONE) {
            setSelectedValue(SortType.ASC)
        } else if (selectedValue === SortType.ASC) {
            setSelectedValue(SortType.DESC)
        } else {
            setSelectedValue(SortType.NONE)
        }
    }

    return (
        <TouchableOpacity style={styles.container} onPress={onChangeType}>
            <HStack>
                <Text>{t('price')}</Text>
                <IconVector
                    name={'arrow-up-thin'}
                    size={15}
                    style={styles.width10}
                    color={
                        selectedValue === SortType.ASC
                            ? Colors.primary[400]
                            : Colors.black
                    }
                />
                <IconVector
                    name={'arrow-down-thin'}
                    size={15}
                    style={styles.width10}
                    color={
                        selectedValue === SortType.DESC
                            ? Colors.primary[400]
                            : Colors.black
                    }
                />
            </HStack>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {alignSelf: 'flex-end', marginRight: Spacing[3]},
    width10: {width: 10},
})

export default memo(Sort)
