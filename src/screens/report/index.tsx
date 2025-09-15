import {Spacing} from '@/common'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import React, {FC, memo, useCallback} from 'react'
import {StyleSheet, View} from 'react-native'
import CompareDebt from './CompareDebt'
import {useReport} from './hooks'
import {SelectionItem} from '@/components'

const Report: FC<INavigatorProps> = ({navigator}) => {
    const {listReportType} = useReport()

    const onPress = (item) => () => {
        navigator?.push?.({
            screen: CompareDebt,
            options: {title: item.title},
            params: {idReport: item.id},
        })
    }

    const keyExtractor = useCallback((_, index) => `report_${index}`, [])

    const renderItem = ({item}) => {
        return (
            <SelectionItem
                title={item.title}
                onPress={onPress(item)}
                style={styles.sectionView}
            />
        )
    }

    return (
        <View style={styles.container}>
            <FlashList
                data={listReportType}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                estimatedItemSize={20}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: Spacing[3],
    },
    sectionView: {
        backgroundColor: 'white',
    },
})

export default memo<any>(Report)
