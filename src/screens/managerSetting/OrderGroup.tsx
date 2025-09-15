import {
    Colors,
    DATE_FORMAT,
    Spacing,
    formatCurrency,
    formatDate,
} from '@/common'
import {FlashList} from '@shopify/flash-list'
import {HStack} from 'native-base'
import React, {FC, memo, useCallback, useMemo} from 'react'
import {StyleSheet, Text, View} from 'react-native'
import {useOrderGroup} from './hooks'
import {QUOTATION_STATUS_LIST} from './helpers'
import {INavigatorProps} from '@/types'
import {useTranslation} from '@/core'

const OrderGroup: FC<INavigatorProps> = ({
    navigator,
    params: {orderGroupId, idDocument},
}) => {
    const {data} = useOrderGroup(orderGroupId)
    const {createOrderDate, customer, orderCustomerResponse} = data || {}
    const {t} = useTranslation()

    const textCreateDate = useMemo(
        () => formatDate(createOrderDate, DATE_FORMAT.long),
        [createOrderDate],
    )

    const totalAmount = useMemo(() => {
        if (!Array.isArray(orderCustomerResponse)) return ''
        const total = orderCustomerResponse?.reduce?.((prev, cur) => {
            return prev + cur?.totalPriceOrder || 0
        }, 0)
        return formatCurrency(total, '')
    }, [orderCustomerResponse])

    const keyExtractor = useCallback((_, index: number) => `group_${index}`, [])

    const onPressReport = useCallback((props) => {
        const {orderId, priceQuoteLog, orderStatus, categoryName} = props
        const HistoryDetail = require('./HistoryDetail').default
        const QuotationDetail = require('./QuotationDetail').default
        const isQuotation = QUOTATION_STATUS_LIST.includes(orderStatus)
        const NextScreen = isQuotation ? QuotationDetail : HistoryDetail
        navigator?.push?.({
            screen: NextScreen,
            options: {title: categoryName},
            params: {priceQuoteLog, orderId, idDocument, orderStatus},
        })
    }, [])

    const renderRightHeader = useCallback(
        ({numberStatus, totalNumberStatus}) => {
            const percent = (numberStatus / totalNumberStatus) * 100
            return (
                <Text style={styles.textHeader}>
                    {t('managerSetting.titleStatus').replace(
                        '{percent}',
                        percent + '',
                    )}
                </Text>
            )
        },
        [],
    )

    const renderItem = ({item}) => {
        const ReportItem = require('./components/ReportItem').default
        return (
            <ReportItem
                orderId={item?.orderId}
                idDocument={idDocument}
                orderStatus={item?.eOrderStatus}
                categoryName={item?.category?.name}
                numberStatus={item?.numberStatus}
                totalNumberStatus={item?.totalNumberStatus}
                totalPriceOrder={item?.totalPriceOrder}
                renderRightHeader={renderRightHeader}
                onPressReport={onPressReport}
            />
        )
    }

    return (
        <View style={styles.container}>
            {!!createOrderDate && (
                <InfoItem
                    title={t('product.orderDate').replace('{orderDate}', '')}
                    value={textCreateDate}
                />
            )}
            {!!customer?.code && (
                <InfoItem
                    title={t('product.userOrder').replace('{userOrder}', '')}
                    value={customer?.code}
                />
            )}
            {!!totalAmount && (
                <InfoItem
                    title={t('orderStatus.itemTotal')}
                    value={totalAmount}
                />
            )}
            <View style={styles.flex1}>
                <FlashList
                    data={orderCustomerResponse}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    estimatedItemSize={50}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </View>
    )
}

const InfoItem: FC<any> = ({title, value}) => {
    return (
        <HStack style={styles.viewAmount}>
            <Text style={styles.textTitle}>{title}</Text>
            <Text style={styles.textValue}>{value}</Text>
        </HStack>
    )
}

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: Spacing[2],
        marginBottom: Spacing[2],
    },
    viewAmount: {
        marginVertical: Spacing[3],
        alignItems: 'center',
    },
    textTitle: {
        fontSize: 12,
        color: Colors.trueGray[500],
    },
    textValue: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    textHeader: {
        fontWeight: 'bold',
        color: Colors.green[500],
    },
})

export default memo(OrderGroup)
