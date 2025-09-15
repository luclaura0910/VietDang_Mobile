import {Spacing, showBottomPopup, showToast} from '@/common'
import {INavigatorProps, IRenderContentPopup} from '@/types'
import {Button, HStack} from 'native-base'
import React, {FC, memo, useCallback, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {
    PopupAgreeQuotation,
    PopupCancelQuotation,
    PopupNegotiateQuotation,
} from './components'
import GeneralInfo from './components/GeneralInfo'
import QuotationDetailTab from './components/QuotationDetailTab'
import QuotationHistoryTab from './components/QuotationHistoryTab'
import {CONFIRM_QUOTATION} from './helpers'
import {ORDER_STATUS} from './types'
import {useTranslation} from '@/core'
import {SampleTabBar} from '@/components'

const INFO_TAB = 'INFO_TAB'
const PRODUCT_TAB = 'PRODUCT_TAB'
const HISTORY_TAB = 'HISTORY_TAB'

const routesPopup = {
    [CONFIRM_QUOTATION['agree-quote-price']]: PopupAgreeQuotation,
    [CONFIRM_QUOTATION['cancel-document']]: PopupCancelQuotation,
    [CONFIRM_QUOTATION['negotiate-document']]: PopupNegotiateQuotation,
}

const QuotationDetail: FC<INavigatorProps> = ({navigator, params}) => {
    const {priceQuoteLog, idDocument, orderStatus, callback} = params || {}

    const [index, setIndex] = useState(0)
    const [status, setOrderStatus] = useState(orderStatus)
    const [quoteLog, setQuoteLog] = useState(priceQuoteLog)

    const {t} = useTranslation()

    const routes = [
        {key: PRODUCT_TAB, title: t('managerSetting.product')},
        {key: HISTORY_TAB, title: t('managerSetting.history')},
        {key: INFO_TAB, title: t('managerSetting.info')},
    ]

    const showPopupConfirm = useCallback((type) => {
        const Comp = routesPopup[type]

        const renderContent = ({onClosePopup}: IRenderContentPopup) => (
            <Comp
                idDocument={idDocument}
                onClosePopup={onClosePopup}
                onConfirm={onConfirm}
            />
        )

        !!Comp && showBottomPopup({renderContent})
    }, [])

    const onConfirm = useCallback(() => {
        showToast({
            description: t('success'),
            status: 'success',
        })
        callback?.(true)
        navigator?.pop?.()
    }, [])

    const cancelOrder = useCallback(() => {
        showPopupConfirm(CONFIRM_QUOTATION['cancel-document'])
    }, [])

    const editOrder = useCallback(() => {
        showPopupConfirm(CONFIRM_QUOTATION['negotiate-document'])
    }, [])

    const confirmOrder = useCallback(() => {
        showPopupConfirm(CONFIRM_QUOTATION['agree-quote-price'])
    }, [])

    const renderHistoryTab = useCallback(() => {
        return <QuotationHistoryTab priceQuoteLog={quoteLog} />
    }, [quoteLog])

    const renderDetailTab = useCallback(() => {
        return (
            <QuotationDetailTab
                idDocument={idDocument}
                statusDocument={orderStatus}
                setOrderStatus={setOrderStatus}
                quoteLog={priceQuoteLog}
                setQuoteLog={setQuoteLog}
            />
        )
    }, [])

    const renderInfo = useCallback(() => {
        return <GeneralInfo documentId={idDocument} />
    }, [])

    const renderScene = SceneMap({
        [INFO_TAB]: renderInfo,
        [PRODUCT_TAB]: renderDetailTab,
        [HISTORY_TAB]: renderHistoryTab,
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
            {status === ORDER_STATUS.SentBaoGia && (
                <HStack style={styles.viewButton}>
                    <Button
                        onPress={cancelOrder}
                        style={styles.button}
                        colorScheme={'red'}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        onPress={editOrder}
                        style={styles.button}
                        colorScheme={'yellow'}
                    >
                        {t('product.edit')}
                    </Button>
                    <Button
                        onPress={confirmOrder}
                        style={styles.button}
                        colorScheme={'green'}
                    >
                        {t('confirm')}
                    </Button>
                </HStack>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    tabView: {
        flex: 1,
        backgroundColor: 'white',
    },
    viewButton: {
        flex: 0.1,
        marginBottom: Spacing[2],
        paddingHorizontal: Spacing[2],
    },
    button: {
        flex: 1,
        marginHorizontal: Spacing[2],
    },
})

export default memo(QuotationDetail)
