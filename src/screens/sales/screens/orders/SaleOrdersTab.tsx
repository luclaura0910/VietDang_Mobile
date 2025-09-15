import {Colors, rootNavigation, startFeature} from '@/common'
import React, {memo, useMemo, useState} from 'react'
import {View, Text, StyleSheet} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
// import Header2, { HeaderTwo } from "../setting/components/Header"
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import {OrderListTypeCode} from '@/core'
// import OrdersListScreen from "../managerSetting/OrdersListScreen"
// import ContractListScreen from "../managerSetting/ContractListScreen"
// import QuotationListScreen from "../managerSetting/QuotationListScreen"
import {icShoppingTab} from '@/assets'
import {useSelector} from 'react-redux'
import {selectTotalCart} from '@/ducks'
import {HeaderTwo} from '@/screens/setting/components/Header'

const {PROCESSING, HISTORY, PRICE_ASKING, CONTRACT, ALL} = OrderListTypeCode

const SaleOrdersTab = () => {
    const [index, setIndex] = useState(0)

    const routes = useMemo(
        () => [
            {key: PROCESSING, title: 'Đang xử lý'},
            // {key: HISTORY, title: 'Lịch sử'},
            // {key: PRICE_ASKING, title: 'Báo giá'},
            // {key: CONTRACT, title: 'Danh sách hợp đồng'},
        ],
        [],
    )

    // const renderProcessingTab = () => {
    //     return <OrdersListScreen orderTypeCode={PROCESSING}/>
    // }

    // const renderHistoryTab = () => {
    //     return <OrdersListScreen orderTypeCode={HISTORY}/>
    // }

    // const renderPriceAskingTab = () => {
    //     return <QuotationListScreen />
    // }

    // const renderContractsTab = () => {
    //     return <ContractListScreen />
    // }

    const renderScene = SceneMap({
        // [PROCESSING]: renderProcessingTab,
        // [HISTORY]: renderHistoryTab,
        // [PRICE_ASKING]: renderPriceAskingTab,
        // [CONTRACT]: renderContractsTab,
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
        startFeature({feature: 'Cart'})
    }

    return (
        <View style={styles.container}>
            <HeaderTwo
                title="Đơn hàng"
                icRight={icShoppingTab}
                icRightContainerStyle={styles.btnShoppingCart}
                icRightStyle={[styles.icShoppingTab]}
                onPressRight={onPressCart}
                // amount={total.HAS_UNIT_PRICE}
            />
            {/* <TabView
                style={styles.container}
                navigationState={{index, routes}}
                onIndexChange={setIndex}
                renderScene={renderScene}
                sceneContainerStyle={styles.containerScene}
                renderTabBar={renderTabBar}
                lazy={true}
                swipeEnabled={false}
            /> */}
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

export default memo(SaleOrdersTab)
