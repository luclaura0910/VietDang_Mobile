import {Colors, Spacing} from '@/common'
import {FlashList} from '@shopify/flash-list'
import {HStack} from 'native-base'
import React, {memo, useCallback} from 'react'
import {StyleSheet, View} from 'react-native'
import {ReportItemCompareDebt} from './components'
import {useCompareDebt} from './hooks'
import {DatePickerInput} from '@/components'
import {useTranslation} from '@/core'

const CompareDebt = () => {
    const {data, fromDate, toDate, setFromDate, setToDate} = useCompareDebt()

    const {t} = useTranslation()

    const onChange = (typeDate: string) => (dateSelected) => {
        if (typeDate === 'fromDate') setFromDate(dateSelected)
        else setToDate(dateSelected)
    }

    const keyExtractor = useCallback(
        (item) => `item_${item.fromDate}_${item.toDate}`,
        [],
    )

    const renderItem = ({item}) => {
        return <ReportItemCompareDebt info={item} />
    }

    return (
        <View style={styles.container}>
            <FlashList
                contentContainerStyle={styles.listView}
                data={data}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                estimatedItemSize={20}
            />
            <HStack style={styles.viewBottom}>
                <DatePickerInput
                    title={t('report.fromDate')}
                    defaultDate={fromDate}
                    maxDate={toDate}
                    onSelected={onChange('fromDate')}
                />
                <DatePickerInput
                    title={t('report.toDate')}
                    defaultDate={toDate}
                    minDate={fromDate}
                    onSelected={onChange('toDate')}
                />
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listView: {
        paddingHorizontal: Spacing[6],
    },
    viewBottom: {
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingTop: Spacing[3],
        paddingBottom: Spacing[8],
    },
})

export default memo<any>(CompareDebt)
