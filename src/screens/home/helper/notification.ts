import {axiosInstance} from '@/core'
import {reduxStore} from '@/ducks/store'
import {
    fetchNotification,
    fetchNotificationSuccess,
    fetchNotificationFailed,
} from '@/ducks/Notification/actions'

export const getNotifications = async () => {
    try {
        reduxStore.dispatch(fetchNotification())
        const {response} = await axiosInstance.get(
            'customer/68/notification-carts',
            {showLoading: false},
        )
        if (response) {
            reduxStore.dispatch(fetchNotificationSuccess(response || []))
            return response
        }

        return []
    } catch (error) {
        reduxStore.dispatch(
            fetchNotificationFailed(
                error.message || 'Failed to fetch notifications',
            ),
        )
        return []
    }
}
