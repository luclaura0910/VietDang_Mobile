import {Colors, Spacing} from '@/common'
import {FlashList} from '@shopify/flash-list'
import {HStack, Text} from 'native-base'
import React, {memo, useEffect} from 'react'
import {StyleSheet, View} from 'react-native'
import {useDetailTab} from '../hooks'
import DetailItem from './DetailItem'
import {useTranslation} from '@/core'

const QuotationDetailTab = ({
    idDocument,
    statusDocument,
    setOrderStatus,
    quoteLog,
    setQuoteLog,
}) => {
    const {listData, dataSummary, orderStatus, isQuotation, priceQuoteLogs} =
        useDetailTab({idDocument, statusDocument, quoteLog})

    const {t} = useTranslation()

    useEffect(() => {
        setQuoteLog(priceQuoteLogs)
    }, [priceQuoteLogs])

    useEffect(() => {
        setOrderStatus(orderStatus)
    }, [orderStatus])

    const {total, discount, totalQuote} = dataSummary || {}

    const renderItem = ({item}) => {
        return <DetailItem detailItem={item} isQuotation={isQuotation} />
    }

    return (
        <View style={styles.container}>
            <FlashList
                data={listData}
                renderItem={renderItem}
                estimatedItemSize={50}
                showsVerticalScrollIndicator={false}
            />
            <View style={styles.viewSummary}>
                {!isQuotation && (
                    <HStack>
                        <Text style={styles.textTitle}>
                            {t('managerSetting.totalPriceQuote')}
                        </Text>
                        <Text style={styles.textValue}>{totalQuote}</Text>
                    </HStack>
                )}

                {!isQuotation && (
                    <HStack>
                        <Text style={styles.textTitle}>
                            {t('managerSetting.discount')}
                        </Text>
                        <Text style={styles.textValue}>{discount}</Text>
                    </HStack>
                )}
                <HStack>
                    <Text style={styles.textTitle}>
                        {t('managerSetting.totalPrice')}
                    </Text>
                    <Text style={styles.textValue}>{total}</Text>
                </HStack>
            </View>
        </View>
    )
}

export default memo<any>(QuotationDetailTab)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: Spacing[2],
        paddingHorizontal: Spacing[6],
        backgroundColor: Colors.trueGray[100],
    },
    viewSummary: {
        alignItems: 'center',
        backgroundColor: Colors.white,
        marginHorizontal: -Spacing[6],
        paddingHorizontal: Spacing[6],
        paddingBottom: Spacing[6],
    },
    textTitle: {
        flex: 0.5,
        color: Colors.gray[500],
        marginVertical: Spacing[1],
    },
    textValue: {
        flex: 0.5,
        fontWeight: 'bold',
    },
})
