import {Colors, Spacing} from '@/common'
import {useTranslation} from '@/core'
import {WithDrawerProps} from '@/hocs'
import {Button, HStack, ScrollView} from 'native-base'
import React, {FC, useCallback, useEffect, useState} from 'react'
import {StyleSheet} from 'react-native'
import {INIT_FILTER, LIST_FILTER_DRAWER} from '../constants'
import {IFilterComp} from '../types'
import * as Filter from './FilterComponent'

interface Props extends IFilterComp {
    maxPrice?: number
    defaultFilter?: any
    onResetFilter?: any
}

const DrawerFilter: FC<Props & WithDrawerProps> = ({
    filterValue,
    defaultFilter = {},
    setFilter,
    maxPrice,
    closeDrawer,
    onResetFilter,
}) => {
    const [valueLocal, setValueLocal] = useState(filterValue)

    const {t} = useTranslation()

    useEffect(() => {
        setValueLocal(filterValue)
    }, [filterValue])

    const setFilterLocal = useCallback((value) => {
        setValueLocal((prev) => {
            return {
                ...prev,
                ...value,
                isReset: true,
            }
        })
    }, [])

    const onClearFilter = () => {
        setFilter({...INIT_FILTER, ...defaultFilter, isReset: true})
        onResetFilter?.()
        closeDrawer?.()
    }

    const onApplyFilter = () => {
        if (JSON.stringify(valueLocal) === JSON.stringify(filterValue)) return
        setFilter(valueLocal)
        closeDrawer?.()
    }

    const renderFilterItem = (item) => {
        const Comp = Filter[item]
        return Comp ? (
            <Comp
                key={item}
                haveTitle
                setFilter={setFilterLocal}
                filterValue={valueLocal}
                maxPrice={maxPrice}
            />
        ) : null
    }

    return (
        <>
            <ScrollView keyboardDismissMode="on-drag" style={styles.container}>
                {LIST_FILTER_DRAWER?.map?.(renderFilterItem)}
            </ScrollView>
            <HStack style={{marginBottom: Spacing[5]}}>
                <Button
                    style={styles.button}
                    variant={'outline'}
                    onPress={onClearFilter}
                >
                    {t('settingAgain')}
                </Button>
                <Button style={styles.button} onPress={onApplyFilter}>
                    {t('apply')}
                </Button>
            </HStack>
        </>
    )
}

const styles = StyleSheet.create({
    button: {
        flex: 1,
        borderColor: Colors.primary[400],
    },
    container: {flex: 1, padding: Spacing[2]},
})

export default DrawerFilter
