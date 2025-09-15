import {Colors, Sizes, Spacing} from '@/common'
import {INavigatorProps} from '@/types'
import {Text} from 'native-base'
import React, {FC, memo, useEffect, useState} from 'react'
import {StyleSheet, TextStyle} from 'react-native'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import {getAllCartFromBE} from './helper'
import ListCategoryInCart from './ListCategoryInCart'
import PaymentConfirm from './PaymentConfirm'
import {ProductTypeCode} from '@/core'

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode

const ACTIVE = 'true'
const INACTIVE = 'false'

const routes = [
    {key: HAS_UNIT_PRICE, title: 'payment.haveAmount'},
    {key: NO_UNIT_PRICE, title: 'payment.needReportPrice'},
]

const OrderStatus: FC<INavigatorProps> = ({navigator}) => {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        getAllCartFromBE()
    }, [])

    const onPressCategory = ({categoryName, productTypeName}) => {
        navigator.push({
            screen: PaymentConfirm,
            options: {title: categoryName},
            params: {productTypeName, categoryName},
        })
    }

    const renderScene = SceneMap({
        [HAS_UNIT_PRICE]: () => (
            <ListCategoryInCart
                keyName={HAS_UNIT_PRICE}
                onPress={onPressCategory}
            />
        ),
        [NO_UNIT_PRICE]: () => (
            <ListCategoryInCart
                keyName={NO_UNIT_PRICE}
                onPress={onPressCategory}
            />
        ),
    })

    const renderLabel = ({route, focused}) => (
        <Text style={CONFIG_TEXT_TAB[focused + '']}>{route.title || ''}</Text>
    )

    const renderTabBar = (props) => {
        return (
            <TabBar
                {...props}
                renderLabel={renderLabel}
                indicatorStyle={styles.indicator}
                style={styles.containerTabBar}
            />
        )
    }

    return (
        <TabView
            style={styles.container}
            navigationState={{index, routes}}
            onIndexChange={setIndex}
            renderScene={renderScene}
            sceneContainerStyle={styles.containerScene}
            renderTabBar={renderTabBar}
            lazy={true}
        />
    )
}

export default memo(OrderStatus)

const styles = StyleSheet.create({
    container: {marginHorizontal: Spacing[5]},
    containerScene: {backgroundColor: Colors.gray[100]},
    containerTabBar: {backgroundColor: 'white'},
    indicator: {backgroundColor: Colors.blue[600]},
})

const CONFIG_TEXT_TAB = {
    [ACTIVE]: {
        fontWeight: 'bold',
        color: Colors.blue[600],
        fontSize: Sizes[3],
    } as TextStyle,
    [INACTIVE]: {
        fontWeight: 'bold',
        color: Colors.black,
        fontSize: Sizes[3],
    } as TextStyle,
}
