import {Spacing} from '@/common'
import {SampleTabBar} from '@/components'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {View} from 'native-base'
import React, {
    FC,
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import QuotationDetail from './QuotationDetail'
import ReportItem from './components/ReportItem'
import {useReportPrice, useTabListDocument} from './hooks'
import {ORDER_STATUS} from './types'
import {useTranslation} from '@/core'

const {ChoBaoGia} = ORDER_STATUS
const WAIT_TAB = 'WAIT_TAB'
const ALL_TAB = 'ALL_TAB'

const Quotation: FC<INavigatorProps> = ({navigator, params}) => {
    // eslint-disable-next-line no-unused-vars
    const {screen, ...paramsFilter} = params || {}
    const {listData, onRefresh, onEndReached, setListData, onMomentumScrollBegin} =
        useReportPrice(paramsFilter)

    const {t} = useTranslation()

    useEffect(() => {
        const {orderStatus} = params || {}
        const title =
            orderStatus === ChoBaoGia
                ? t('managerSetting.waitPrice')
                : t('managerSetting.havePrice')
        navigator?.setOptions?.({title})
    }, [])

    const Comp = useMemo(
        () =>
            params?.orderStatus === ChoBaoGia ? ListDocument : TabListDocument,
        [],
    )

    return Comp ? (
        <Comp
            {...{
                listData,
                navigator,
                onEndReached,
                setListData,
                onRefresh,
                onMomentumScrollBegin,
            }}
        />
    ) : null
}

const TabListDocument = memo<any>(
    ({listData, navigator, onEndReached, onRefresh, setListData}) => {
        const [index, setIndex] = useState(0)
        const {t} = useTranslation()
        const routes = useMemo(
            () => [
                {key: WAIT_TAB, title: t('managerSetting.wait')},
                {key: ALL_TAB, title: t('home.seeMore')},
            ],
            [],
        )

        const {listDone, listWait} = useTabListDocument(listData)

        const renderList = useCallback((data) => {
            return (
                <ListDocument
                    listData={data}
                    {...{navigator, onEndReached, setListData, onRefresh}}
                />
            )
        }, [])

        const renderWaitTab = useCallback(
            () => renderList(listWait),
            [listWait?.length],
        )

        const renderAllTab = useCallback(
            () => renderList(listDone),
            [listDone?.length],
        )

        const renderScene = SceneMap({
            [WAIT_TAB]: renderWaitTab,
            [ALL_TAB]: renderAllTab,
        })

        return (
            <View style={styles.flex1}>
                <TabView
                    style={styles.tabView}
                    navigationState={{index, routes}}
                    onIndexChange={setIndex}
                    renderScene={renderScene}
                    renderTabBar={SampleTabBar}
                    lazy={true}
                />
            </View>
        )
    },
)

const ListDocument = memo<any>(
    ({
        navigator,
        listData,
        onEndReached,
        onMomentumScrollBegin,
        setListData,
        onRefresh
    }) => {
        const documentID = useRef<any>()

        const onPressReport = useCallback(
            ({idDocument, priceQuoteLog, orderStatus, categoryName}) => {
                documentID.current = idDocument
                navigator?.push?.({
                    screen: QuotationDetail,
                    options: {title: categoryName},
                    params: {priceQuoteLog, idDocument, orderStatus, callback},
                })
            },
            [],
        )

        const callback = useCallback((isSuccess) => {
            !!isSuccess &&
                setListData?.((prev) =>
                    prev?.filter(
                        (item) => item.idDocument !== documentID.current,
                    ),
                )
        }, [])

        const keyExtractor = useCallback((_, index) => `document_${index}`, [])

        const renderItem = useCallback(({item}) => {
            return (
                <ReportItem
                    navigator={navigator}
                    orderId={item?.orderId}
                    idDocument={item?.idDocument}
                    orderStatus={item?.orderStatus}
                    categoryName={item?.categoryName}
                    length={item?.totalProduct}
                    createOrderDate={item?.createOrderDate}
                    orderGroupId={item?.orderGroupId}
                    orderGroupCode={item?.orderGroupCode}
                    orderGroupCount={item?.orderGroupCount}
                    priceQuoteLog={item?.priceQuoteLog}
                    totalPriceOrder={item?.totalPriceOrder}
                    orderStatusName={item?.orderStatusName}
                    onPressReport={onPressReport}
                />
            )
        }, [])

        return (
            <View style={styles.container}>
                <FlashList
                    keyExtractor={keyExtractor}
                    data={listData}
                    refreshing={false}
                    onRefresh={onRefresh}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    onEndReached={onEndReached}
                    onEndReachedThreshold={0.5}
                    estimatedItemSize={100}
                    onMomentumScrollBegin={onMomentumScrollBegin}
                />
            </View>
        )
    },
)

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    tabView: {
        flex: 1,
        backgroundColor: 'white',
    },
    container: {
        flex: 1,
        marginHorizontal: Spacing[5],
    },
})

export default memo(Quotation)
