import {Spacing} from '@/common'
import React, {memo} from 'react'
import {StyleSheet, View} from 'react-native'
import {useHistoryTab} from '../hooks'
import {Step} from '@/components'

const QuotationHistoryTab = ({priceQuoteLog}) => {
    const {listDate, listDescription, listTitle} = useHistoryTab(priceQuoteLog)

    return (
        <View style={styles.container}>
            <Step
                currentStep={listTitle?.length}
                isVertical
                titles={listTitle}
                date={listDate}
                items={listDescription}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: Spacing[4],
    },
})

export default memo(QuotationHistoryTab)
