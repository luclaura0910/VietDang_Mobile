import {lottieEmptyBox} from '@/assets'
import {Colors, HeightScreen, WidthScreen} from '@/common'
import {FlashList} from '@shopify/flash-list'
import AnimatedLottieView from 'lottie-react-native'
import {Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect} from 'react'
import {StyleSheet, View} from 'react-native'
import HistoryDetail from './HistoryDetail'
import ReportItem from './components/ReportItem'
import {useHistory} from './hooks'
import {TYPE_HISTORY} from './types'
import {INavigatorProps} from '@/types'
import {useTranslation} from '@/core'

const History: FC<INavigatorProps> = ({navigator, params}) => {
    const {t} = useTranslation()

    useEffect(() => {
        const {type} = params || {}
        navigator?.setOptions({
            title:
                type === TYPE_HISTORY.InProgress
                    ? t('home.statusOrder')
                    : t('home.historyOrder'),
        })
    }, [])
    const {data, onEndReached, onMomentumScrollBegin} = useHistory(params)

    const onPressReport = useCallback((item) => {
        navigator?.push?.({
            screen: HistoryDetail,
            options: {title: item?.categoryName},
            params: {orderId: item?.orderId},
        })
    }, [])

    const keyExtractor = useCallback((_, index) => `history_${index}`, [])

    const renderRightHeader = useCallback(
        ({numberStatus, totalNumberStatus}) => {
            if (numberStatus === totalNumberStatus) return null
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

    const renderItem = useCallback(({item}) => {
        return (
            <ReportItem
                navigator={navigator}
                orderId={item?.orderId}
                documentId={item?.documentId}
                orderStatus={item?.orderStatus}
                categoryName={item?.category?.name}
                createOrderDate={item?.createOrderDate}
                priceQuoteLog={item?.priceQuoteLog}
                totalPriceOrder={item?.totalPriceOrder}
                numberStatus={item?.numberStatus}
                orderGroupId={item?.orderGroupId}
                orderGroupCode={item?.orderGroupCode}
                orderGroupCount={item?.orderGroupCount}
                totalNumberStatus={item?.totalNumberStatus}
                renderRightHeader={renderRightHeader}
                onPressReport={onPressReport}
            />
        )
    }, [])

    const renderEmpty = useCallback(() => {
        return (
            <View style={styles.viewEmpty}>
                <AnimatedLottieView
                    source={lottieEmptyBox}
                    style={styles.iconEmpty}
                    autoPlay
                />
            </View>
        )
    }, [])

    return (
        <View style={styles.flex1}>
            <FlashList
                data={data}
                renderItem={renderItem}
                estimatedItemSize={50}
                bounces={false}
                keyExtractor={keyExtractor}
                ListEmptyComponent={renderEmpty}
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                showsVerticalScrollIndicator={false}
                onMomentumScrollBegin={onMomentumScrollBegin}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    flex1: {flex: 1},
    textHeader: {
        fontWeight: 'bold',
        color: Colors.green[500],
    },
    viewEmpty: {
        flex: 1,
        width: WidthScreen,
        height: HeightScreen * 0.8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconEmpty: {
        width: WidthScreen,
        height: 200,
    },
})

export default memo<any>(History)
