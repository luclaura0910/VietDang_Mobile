import {INavigatorProps} from '@/types'
import React, {FC, memo} from 'react'
import { Text, StyleSheet } from 'react-native'
import History from './History'
import HistoryDetail from './HistoryDetail'
import Quotation from './Quotation'
import QuotationDetail from './QuotationDetail'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/common'
import OrdersListScreen from './OrdersListScreen'
import OrderItemDetailScreen from './OrderItemDetailScreen'

const SCREENS = {Quotation, History, HistoryDetail, QuotationDetail}

const ManagerSetting: FC<INavigatorProps> = (props) => {
    const {screen} = props?.params || {}

    const AppScreen = SCREENS[screen] || Quotation

    return <AppScreen {...props} />
}


export default [memo(ManagerSetting)]
