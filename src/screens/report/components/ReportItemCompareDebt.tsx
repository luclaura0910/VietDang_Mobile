import {Colors, Radius, Shadows, Spacing, formatCurrency} from '@/common'
import {identity, pick, pickBy} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useMemo} from 'react'
import {useTranslation} from '@/core'
import {StyleSheet, View} from 'react-native'

const ReportItemCompareDebt: FC<any> = ({info}) => {
    const {t} = useTranslation()

    const CONFIG = useMemo(
        () => ({
            fromDate: {label: t('report.fromDate'), type: 'string'},
            toDate: {label: t('report.toDate'), type: 'string'},
            BeginBalance: {
                label: t('report.debtBegin'),
                type: 'money',
            },
            Issue: {
                label: t('report.purchasesInPeriod'),
                type: 'money',
            },
            Incomming: {
                label: t('report.payInPeriod'),
                type: 'money',
            },
            Receipt: {
                label: t('report.importInPeriod'),
                type: 'money',
            },
            Outgoing: {label: t('report.pay'), type: 'money'},
            Other: {label: t('report.others'), type: 'money'},
            EndBalance: {label: t('report.debtEnd'), type: 'money'},
        }),
        [],
    )

    const data = useMemo(
        () => pick(pickBy(info, identity), Object.keys(CONFIG)),
        [info?.fromDate, info?.toDate],
    )

    const renderItem = (item, index) => {
        const {label, type} = CONFIG[item]
        let value = data[item]
        if (type === 'money') value = formatCurrency(value)
        const backgroundColor = index % 2 ? Colors.white : Colors.yellow[50]
        return (
            <HStack
                key={`desc_${index}`}
                style={[styles.viewItem, {backgroundColor}]}
            >
                <Text>{label}</Text>
                <Text bold>{value}</Text>
            </HStack>
        )
    }

    return (
        <View style={styles.container}>
            {Object.keys(data).map(renderItem)}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: Spacing[4],
        backgroundColor: Colors.white,
        borderRadius: Radius.md,
        ...Shadows[4],
    },
    viewItem: {
        paddingVertical: Spacing[2],
        paddingHorizontal: Spacing[4],
        justifyContent: 'space-between',
    },
})

const isEqual = (prevProps, nextProps) => {
    return (
        prevProps.info?.fromDate === nextProps.info?.fromDate &&
        prevProps.info?.toDate === nextProps.info?.toDate
    )
}

export default memo(ReportItemCompareDebt, isEqual)
