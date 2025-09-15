import {SampleTabBar} from '@/components'
import {useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import React, {FC, memo, useCallback, useMemo, useState} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import DetailSampleCart from './DetailSampleCart'
import ListSampleCart from './ListSampleCart'

const RECOMMEND_TAB = 'RECOMMEND_TAB'
const FOR_YOU_TAB = 'FOR_YOU_TAB'

const SampleShoppingCart: FC<INavigatorProps> = ({navigator}) => {
    const [index, setIndex] = useState(0)

    const {t} = useTranslation()

    const routes = useMemo(
        () => [
            {key: RECOMMEND_TAB, title: t('product.suggestForYou')},
            {key: FOR_YOU_TAB, title: t('sampleCart.forYou')},
        ],
        [],
    )

    const onShowDetailSampleCart = useCallback((cartSample, isMy) => {
        navigator?.push?.({
            screen: DetailSampleCart,
            options: {title: cartSample.name},
            params: {cartSample, isMy},
        })
    }, [])

    const renderRecommend = useCallback(() => {
        return (
            <ListSampleCart onShowDetailSampleCart={onShowDetailSampleCart} />
        )
    }, [])

    const renderTabForYou = useCallback(() => {
        return (
            <ListSampleCart
                onShowDetailSampleCart={onShowDetailSampleCart}
                isMy
            />
        )
    }, [])

    const renderScene = SceneMap({
        [RECOMMEND_TAB]: renderRecommend,
        [FOR_YOU_TAB]: renderTabForYou,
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
    tabView: {flex: 1},
})

export default memo(SampleShoppingCart)
