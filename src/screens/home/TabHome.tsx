import {Colors} from '@/common'
import AccountHome from '@/screens/home/AccountHome'
import History from '@/screens/managerSetting/History'
import OrdersSaleTab from '@/screens/sales/screens/orders/index'
import {
    BottomTabBarProps,
    BottomTabNavigationOptions,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import HomeScreen from '@screen/home/MainHome'
import React, {FC, useCallback, useEffect} from 'react'
import {Platform} from 'react-native'
import StyledTabBar from './components/StyledTabBar'
import {
    ic_delivery,
    ic_setting_tab,
    ic_setting_tab_active,
    icHomeTab,
    icSearchTab,
} from '@/assets'
import SettingTab from './SettingTab'
import {Authentication, Navigation} from '@/core'
import OrdersTab from './OrdersTab'
import SaleHomeScreen from '../sales/screens/home/SaleHomeScreen'
import {getMobileConfig} from './helper'

const Tab = createBottomTabNavigator()

const NavTabScreens: FC = () => {
    const ArrayTabs = [
        {
            name: 'HomeScreen',
            component: HomeScreen,
            icon: icHomeTab,
            iconActive: icHomeTab,
        },
        {
            name: 'ManagerSetting',
            component: HomeScreen,
            icon: icSearchTab,
            iconActive: icSearchTab,
        },
        {
            name: 'Orders',
            component: OrdersTab,
            icon: ic_delivery,
            iconActive: ic_delivery,
        },
        {
            name: 'SettingTab',
            component: SettingTab,
            icon: ic_setting_tab,
            iconActive: ic_setting_tab_active,
        },
    ]

    const SaleArrayTabs = [
        {
            name: 'SaleHomeScreen',
            component: SaleHomeScreen,
            icon: icHomeTab,
            iconActive: icHomeTab,
        },
        {
            name: 'ManagerSetting',
            component: HomeScreen,
            icon: icSearchTab,
            iconActive: icSearchTab,
        },
        {
            name: 'SaleOrders',
            component: OrdersSaleTab,
            icon: ic_delivery,
            iconActive: ic_delivery,
        },
        {
            name: 'SettingTab',
            component: SettingTab,
            icon: ic_setting_tab,
            iconActive: ic_setting_tab_active,
        },
    ]

    const authData = Authentication.getAuthn()
    return (
        <>
            <Tab.Navigator
                screenOptions={ScreenOptions}
                tabBar={(props: BottomTabBarProps) => (
                    <StyledTabBar {...props} />
                )}
            >
                {(authData.accountType === 'CUSTOMER'
                    ? ArrayTabs
                    : SaleArrayTabs
                ).map((item, index) => (
                    <Tab.Screen
                        key={`${index}`}
                        options={{...item}}
                        {...item}
                    />
                ))}
            </Tab.Navigator>
        </>
    )
}

const ScreenOptions = {
    tabBarActiveTintColor: Colors.red[500],
    tabBarInactiveTintColor: Colors.black,
    tabBarShowLabel: false,
    headerShown: false,
    tabBarStyle: [
        {
            height: Platform.OS === 'android' ? 80 : 90,
            display: 'flex',
        },
    ],
} as BottomTabNavigationOptions

export default NavTabScreens
