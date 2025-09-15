import {Colors, rootNavigation} from '@/common'
import {CartTypeCode} from '@/core'

import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {StyleSheet, Text, View} from 'react-native'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import MainCart from './MainCart'
import SampleCart from './SampleCart'
import CustomCart from './CustomCart'
import {selectTotalCart} from '@/ducks'
import {useSelector} from 'react-redux'
import Header from '../setting/components/Header'
import {INavigatorProps} from '@/types'

const {MAIN_CART, SAMPLE_CART, CUSTOM_CART} = CartTypeCode

const Cart: FC<INavigatorProps> = ({navigator, params}) => {
    const {defaultTab} = params
    const [index, setIndex] = useState(defaultTab || 0)
    const total = useSelector(selectTotalCart)
    const routes = useMemo(
        () => [
            {key: MAIN_CART, title: 'Giỏ hàng chính'},
            {key: SAMPLE_CART, title: 'Giỏ hàng mẫu'},
            {key: CUSTOM_CART, title: 'Giỏ hàng soạn hộ'},
        ],
        [],
    )

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])

    const renderTabMain = useCallback(() => {
        return <MainCart />
    }, [])

    const renderTabSample = useCallback(() => {
        return <SampleCart />
    }, [])

    const renderTabCustom = useCallback(() => {
        return <CustomCart />
    }, [])

    const renderScene = SceneMap({
        [MAIN_CART]: renderTabMain,
        [SAMPLE_CART]: renderTabSample,
        [CUSTOM_CART]: renderTabCustom,
    })

    const renderLabel = ({route, focused}) => {
        return (
            <Text
                style={[
                    styles.label,
                    {color: focused ? Colors.orange : Colors.text3},
                ]}
            >
                {route.title}
            </Text>
        )
    }

    const renderTabBar = (props) => (
        <TabBar
            {...props}
            scrollEnabled
            indicatorStyle={styles.indicator}
            style={styles.tabbar}
            tabStyle={styles.tab}
            inactiveColor={Colors.text3}
            activeColor={Colors.orange}
            labelStyle={styles.label}
            renderLabel={({route, focused}) => renderLabel({route, focused})}
        />
    )

    return (
        <View style={styles.container}>
            <Header
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
                title={'Giỏ hàng'}
                amount={total.HAS_UNIT_PRICE}
            />
            <TabView
                style={styles.container}
                navigationState={{index, routes}}
                onIndexChange={setIndex}
                renderScene={renderScene}
                sceneContainerStyle={styles.containerScene}
                renderTabBar={renderTabBar}
                lazy={true}
                swipeEnabled={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1},
    containerScene: {backgroundColor: Colors.gray[100]},
    tabbar: {
        backgroundColor: Colors.backgroundColor3,
    },
    tab: {
        width: 'auto',
    },
    indicator: {
        backgroundColor: Colors.orange,
    },
    label: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        paddingHorizontal: 12,
    },
})

export default memo(Cart)
