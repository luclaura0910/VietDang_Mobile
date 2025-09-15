import React, {FC, memo, useCallback, useState} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {HistoryDetailTab, HistoryInfo, HistoryTab} from './components'
import {INavigatorProps} from '@/types'
import {SampleTabBar} from '@/components'
import {i18n} from '@/core'

const INFO_TAB = 'INFO_TAB'
const PRODUCT_TAB = 'PRODUCT_TAB'
const HISTORY_TAB = 'HISTORY_TAB'

const routes = [
    {key: PRODUCT_TAB, title: i18n.t('managerSetting.product')},
    {key: HISTORY_TAB, title: i18n.t('managerSetting.history')},
    {key: INFO_TAB, title: i18n.t('managerSetting.info')},
]

const HistoryDetail: FC<INavigatorProps> = ({params: {orderId} = {}}) => {
    const [index, setIndex] = useState(0)

    const renderInfo = useCallback(() => {
        return <HistoryInfo orderId={orderId} />
    }, [])

    const renderDetailTab = useCallback(() => {
        return <HistoryDetailTab orderId={orderId} />
    }, [])

    const renderHistoryTab = useCallback(() => {
        return <HistoryTab orderId={orderId} />
    }, [])

    const renderScene = SceneMap({
        [INFO_TAB]: renderInfo,
        [PRODUCT_TAB]: renderDetailTab,
        [HISTORY_TAB]: renderHistoryTab,
    })

    return (
        <TabView
            style={styles.tabView}
            navigationState={{index, routes}}
            onIndexChange={setIndex}
            renderScene={renderScene}
            renderTabBar={SampleTabBar}
            lazy={true}
        />
    )
}

const styles = StyleSheet.create({
    tabView: {
        flex: 1,
        backgroundColor: 'white',
    },
})

export default memo<any>(HistoryDetail)
