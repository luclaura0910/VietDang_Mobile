import {
    Colors,
    WidthScreen,
    backToTop,
    rootNavigation,
    startFeature,
} from '@/common'
import React, {FC, memo, useMemo, useState} from 'react'
import {View, Text, StyleSheet} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import Header2, {HeaderTwo} from '../../../setting/components/Header'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import {OrderListSaleTypeCode} from '@/core'
import OrdersListScreen from './OrdersListScreen'
import {icShoppingTab, ic_history} from '@/assets'
import {useSelector} from 'react-redux'
import {selectTotalCart} from '@/ducks'
import {INavigatorProps} from '@/types'

const {LISTED, PRICE_ASKING} = OrderListSaleTypeCode

const OrdersSaleTab: FC<INavigatorProps> = ({navigator, params}) => {
    const [index, setIndex] = useState(0)

    const routes = useMemo(
        () => [
            {key: LISTED, title: 'Đơn hàng niêm yết'},
            {key: PRICE_ASKING, title: 'Đơn hàng báo giá'},
        ],
        [],
    )

    const renderPriceAskingTab = () => {
        return <OrdersListScreen orderTypeCode={'PRICE_ASKING'} />
    }

    const renderListedTab = () => {
        return <OrdersListScreen orderTypeCode={'LISTED'} />
    }

    const renderScene = SceneMap({
        [PRICE_ASKING]: renderPriceAskingTab,
        [LISTED]: renderListedTab,
    })

    const total = useSelector(selectTotalCart)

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

    const onPressCart = () => {
        // startFeature({feature: 'Cart'})
    }

    return (
        <View style={styles.container}>
            <HeaderTwo
                title="Danh sách đơn hàng"
                // icRight={ic_history}
                // icRightContainerStyle={styles.btnShoppingCart}
                // icRightStyle={[styles.icShoppingTab]}
                // onPressRight={onPressCart}
                onPressGoBack={
                    params?.showButtonBack
                        ? () => {
                              backToTop()
                          }
                        : undefined
                }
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
    container: {
        flex: 1,
    },
    containerScene: {
        backgroundColor: Colors.gray[100],
    },
    txt: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
        textAlign: 'center',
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
    btnShoppingCart: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 40,
    },
    icShoppingTab: {
        tintColor: Colors.gray5,
    },
})

export default memo(OrdersSaleTab)
