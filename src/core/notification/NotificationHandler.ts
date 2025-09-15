import {startFeature} from '@/common'
import notifee, {Event, EventType} from '@notifee/react-native'
import {FirebaseMessagingTypes} from '@react-native-firebase/messaging'
import {saveRealm} from '../storage/BaseRealm'
import {NotificationRealm} from '../storage/models'
import {Authentication} from '../authentication'

type RemoteMessage = FirebaseMessagingTypes.RemoteMessage

import { getNotificationImportance, NOTIFICATION_IMPORTANCE } from './Channel'

export async function handleMessage(remoteMessage: RemoteMessage) {
    const {notification, data} = remoteMessage
    const {title, body} = notification || {}
    saveNotification(remoteMessage)
    
    // Get the user's notification preference
    const importance = getNotificationImportance()
    
    // Choose the appropriate channel based on user preference
    const channelId = importance === NOTIFICATION_IMPORTANCE.SILENT ? 'silent' : 'default'
    
    await notifee.displayNotification({
        title,
        body: `${body} ${new Date().toLocaleTimeString()}`,
        data,
        android: {channelId},
    })
}

export async function onEventMessage({type, detail}: Event) {
    const {notification} = detail || {}
    const {data} = notification || {}
    switch (type) {
        case EventType.PRESS:
            onClickNotification(data)
            break
    }
}

export const onClickNotification = async (data: any) => {
    const {screen, documentId, status, id} = data || {}
    console.log('data', data)
    switch (screen) {
        case 'BAO_GIA_HOP_DONG':
            startFeature({
                feature: 'QuotationDetail',
                params: {
                    screen: 'QuotationItemDetailScreen',
                    idDocument: documentId,
                    orderStatus: status,
                },
            })
            break
        case 'TRANG_THAI_DON_HANG':
            startFeature({
                feature: 'SaleOrderSaleDetail',
                params: {
                    // screen: 'SaleOrderSaleDetail',
                    idOrder: data.orderId,
                    idDocument: data.documentId,
                },
            })
            break
        case 'PICK':
            startFeature({
                feature: 'CustomCartDetail',
                params: {
                    screen: 'CustomCartDetail',
                    cart: {id: data.pickCartId},
                },
            })
            break
        default:
            if (data.countPickCarts) {
                startFeature({feature: 'Cart', params: {defaultTab: 2}})
            } else {
                startFeature({feature: 'Cart'})
            }
            break
    }
}

const saveNotification = async (remoteMessage: RemoteMessage) => {
    const {notification, messageId} = remoteMessage
    const {title, body} = notification || {}
    saveRealm(NotificationRealm.TAG, {
        messageId,
        title,
        body,
        sentTime: new Date().getTime(),
    })
}
