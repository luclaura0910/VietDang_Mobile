import notifee, {AuthorizationStatus} from '@notifee/react-native'
import messaging from '@react-native-firebase/messaging'
import {useEffect} from 'react'
import './Channel'
import {handleMessage, onEventMessage} from './NotificationHandler'
import {FastStore, keyFastStore} from '../fastStore'
import axiosInstance from '../axios'
import {startFeature} from '@/common'
export * from './NotificationHandler'

const {AUTHORIZED} = AuthorizationStatus

notifee.onBackgroundEvent(onEventMessage)

messaging().setBackgroundMessageHandler(handleMessage)

/**
 * Updates the notification token on the server
 * @param notificationToken The new FCM token to update
 */
const updateNotificationToken = (notificationToken: string) => {
    axiosInstance
        .put('authentication/update-notification-token', {
            notificationToken,
        })
        .then(() => {
            console.log('Notification token updated successfully on server')
        })
        .catch((error) => {
            console.error(
                'Failed to update notification token on server',
                error,
            )
        })
}

const getFcmToken = () => {
    messaging()
        .getToken()
        .then((fcmToken) => {
            // Get the previously stored token
            const oldToken = FastStore.getString(keyFastStore.fcmToken)

            // Always save the new token
            FastStore.setString(keyFastStore.fcmToken, fcmToken)

            // If the token is different from the stored one, update it on the server
            if (oldToken !== fcmToken) {
                console.log('FCM Token changed, updating server')
                updateNotificationToken(fcmToken)
            }

            console.log('Your Firebase Token is:', fcmToken)
        })
        .catch((error) => {
            console.error('Failed to get FCM token:', error)
        })
}

const requestUserPermission = () => {
    notifee.requestPermission({}).then((settings) => {
        console.log('Permission settings:', settings)
        const {authorizationStatus} = settings || {}
        if (authorizationStatus >= AUTHORIZED) {
            getFcmToken()
            console.log('Permission settings:', settings)
        } else {
            console.log('User declined permissions')
        }
    })
}

const useNotification = () => {
    useEffect(() => {
        requestUserPermission()
        const unsubscribe = messaging().onMessage(handleMessage)
        const unsubscribeNotifee = notifee.onForegroundEvent(onEventMessage)

        // Set up token refresh listener
        const unsubscribeTokenRefresh = messaging().onTokenRefresh(
            (fcmToken) => {
                console.log('FCM Token refreshed:', fcmToken)
                // Save the new token
                FastStore.setString(keyFastStore.fcmToken, fcmToken)
                // Update the server with the new token
                updateNotificationToken(fcmToken)
            },
        )

        // 5. Xử lý khi mở app từ trạng thái bị kill (cold start)
        messaging()
            .getInitialNotification()
            .then((remoteMessage) => {
                if (remoteMessage) {
                    console.log(
                        'App opened from quit state via notification:',
                        remoteMessage,
                    )
                    handleNotification(remoteMessage)
                }
            })

        // 6. Xử lý khi app đang background và người dùng nhấn vào notification
        const unsubscribeOpened = messaging().onNotificationOpenedApp(
            (remoteMessage) => {
                if (remoteMessage) {
                    console.log(
                        'App opened from background state via notification:',
                        remoteMessage,
                    )
                    handleNotification(remoteMessage)
                }
            },
        )

        return () => {
            unsubscribe()
            unsubscribeNotifee()
            unsubscribeTokenRefresh()
            unsubscribeOpened()
        }
    }, [])

    const handleNotification = (remoteMessage: any) => {
        const data = remoteMessage?.data
        if (!data) return
        const {screen, documentId, status, id} = data || {}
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
}

export {useNotification}
