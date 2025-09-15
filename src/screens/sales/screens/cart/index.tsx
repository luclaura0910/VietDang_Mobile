import {
    Colors,
    WidthScreen,
    formatCurrency,
    rootNavigation,
    startFeature,
} from '@/common'
import React, {FC, memo, useEffect, useMemo, useState} from 'react'
import {View, Text, StyleSheet} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import Header2, {HeaderTwo} from '../../../setting/components/Header'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import {OrderListSaleTypeCode, ProductTypeCode} from '@/core'
import CartListScreen from './CartListScreen'
import Header from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {HStack} from 'native-base'
import {INavigatorProps} from '@/types'

const {LISTED, PRICE_ASKING} = OrderListSaleTypeCode

const SaleCart: FC<INavigatorProps> = ({navigator}) => {
    const [index, setIndex] = useState(0)

    const routes = useMemo(
        () => [
            {key: LISTED, title: 'Đơn hàng niêm yết'},
            {key: PRICE_ASKING, title: 'Đơn hàng báo giá'},
        ],
        [],
    )

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])

    const renderPriceAskingTab = () => {
        return <CartListScreen cartTypeCode={ProductTypeCode.NO_UNIT_PRICE} />
    }

    const renderListedTab = () => {
        return <CartListScreen cartTypeCode={ProductTypeCode.HAS_UNIT_PRICE} />
    }

    const renderScene = SceneMap({
        [PRICE_ASKING]: renderPriceAskingTab,
        [LISTED]: renderListedTab,
    })

    const renderTabBar = (props) => (
        <TabBar
            {...props}
            scrollEnabled
            indicatorStyle={styles.indicator}
            style={styles.tabBar}
            tabStyle={styles.tab}
            inactiveColor={Colors.text3}
            activeColor={Colors.orange}
            labelStyle={styles.label}
            renderLabel={({route, focused}) => renderLabel({route, focused})}
        />
    )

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

    return (
        <View style={styles.container}>
            <Header
                title="Giỏ hàng (12)"
                onPressGoBack={() => rootNavigation.current?.goBack()}
                amount={0}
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
    bottomWhiteBackground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40, // You can adjust this height based on your UI
        backgroundColor: '#FFFFFF', // White background at the bottom
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    container: {
        flex: 1,
    },
    containerScene: {
        backgroundColor: Colors.gray[100],
    },
    tabBar: {
        backgroundColor: Colors.gray[100],
    },
    tab: {
        flex: 1,
        height: 50,
        width: WidthScreen / 2,
        justifyContent: 'center',
        alignItems: 'center',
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

export default memo(SaleCart)
