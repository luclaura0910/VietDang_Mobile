import {
    Colors,
    Radius,
    Shadows,
    Spacing,
    formatCurrency,
    formatDate,
} from '@/common'
import {IconVector, InfoItem, Line} from '@/components'
import {HStack, Text} from 'native-base'
import React, {memo, useMemo} from 'react'
import {useTranslation} from '@/core'
import {StyleSheet, TouchableOpacity} from 'react-native'
import OrderGroup from '../OrderGroup'
import {ORDER_STATUS} from '../types'

const {SentBaoGia, ApproveBaoGia, NegotiateBaoGia, CancelBaoGia, ChoBaoGia} =
    ORDER_STATUS

const CONFIG_STATUS = {
    [SentBaoGia]: {color: Colors.green[500]},
    [ApproveBaoGia]: {color: Colors.green[400]},
    [NegotiateBaoGia]: {color: Colors.yellow[600]},
    [CancelBaoGia]: {color: Colors.red[400]},
    [ChoBaoGia]: {color: Colors.green[500]},
}

const ReportItem = (props) => {
    const {
        navigator,
        categoryName,
        orderId,
        idDocument,
        length,
        createOrderDate,
        onPressReport,
        orderStatus,
        totalPriceOrder,
        renderRightHeader,
        orderGroupId,
        orderGroupCode,
        orderGroupCount,
        orderStatusName,
    } = props || {}

    const {t} = useTranslation()

    const {color} = useMemo(() => {
        return CONFIG_STATUS[orderStatus] || {}
    }, [orderStatus])

    const onPress = () => {
        onPressReport?.(props)
    }

    const textGroup = useMemo(
        () =>
            orderGroupId
                ? `#${orderGroupCode} (${t(
                      'managerSetting.orderGroupCount',
                  ).replace('{count}', orderGroupCount)})`
                : '',
        [],
    )

    const onPressGroup = () => {
        !!orderGroupId &&
            !!navigator &&
            navigator?.push?.({
                screen: OrderGroup,
                options: {title: textGroup},
                params: {orderGroupId, idDocument},
            })
    }

    return (
        <TouchableOpacity onPress={onPress} style={styles.viewItem}>
            <HStack style={styles.viewHeader}>
                <InfoItem
                    style={styles.flex1}
                    title={t('managerSetting.category')}
                    value={categoryName}
                />
                <HStack>
                    <Text color={color}>{orderStatusName}</Text>
                    {renderRightHeader?.(props)}
                    <IconVector name="chevron-right" color={Colors.gray[400]} />
                </HStack>
            </HStack>
            <Line.Horizontal backgroundColor={Colors.gray[200]} />
            {!!orderId && (
                <InfoItem
                    title={t('managerSetting.codeOrder')}
                    value={orderId}
                />
            )}
            {!!idDocument && (
                <InfoItem
                    title={t('managerSetting.idDocument')}
                    value={idDocument}
                />
            )}
            {!!length && (
                <InfoItem title={t('managerSetting.quantity')} value={length} />
            )}
            {!!createOrderDate && (
                <InfoItem
                    title={t('managerSetting.dateCreate')}
                    value={formatDate(createOrderDate)}
                />
            )}
            {!!textGroup && (
                <InfoItem
                    styleValue={{color: Colors.blue[500]}}
                    title={t('managerSetting.orderGroupCode')}
                    onPress={onPressGroup}
                    value={textGroup}
                />
            )}
            {!!totalPriceOrder && (
                <InfoItem
                    title={t('managerSetting.totalPrice')}
                    styleValue={{color: Colors.blue[500]}}
                    value={formatCurrency(totalPriceOrder)}
                />
            )}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    viewItem: {
        margin: Spacing[2],
        padding: Spacing[2],
        backgroundColor: Colors.white,
        borderRadius: Radius['xl'],
        ...Shadows[5],
    },
    viewHeader: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    flex1: {
        flex: 1,
    },
})

export default memo<any>(ReportItem, () => true)
