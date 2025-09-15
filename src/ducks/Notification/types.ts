export const FETCH_NOTIFICATION = 'notification/FETCH_NOTIFICATION'
export const FETCH_NOTIFICATION_SUCCESS = 'notification/FETCH_NOTIFICATION_SUCCESS'
export const FETCH_NOTIFICATION_FAILED = 'notification/FETCH_NOTIFICATION_FAILED'

export interface NotificationItem {
    title: string
    body: string
    id?: string
    createdAt?: string
    isRead?: boolean
}

export interface NotificationState {
    loading: boolean
    error: string | null
    data: NotificationItem[]
}

export interface FetchNotificationAction {
    type: typeof FETCH_NOTIFICATION
}

export interface FetchNotificationSuccessAction {
    type: typeof FETCH_NOTIFICATION_SUCCESS
    payload: NotificationItem[]
}

export interface FetchNotificationFailedAction {
    type: typeof FETCH_NOTIFICATION_FAILED
    payload: string
}

export type NotificationActionTypes =
    | FetchNotificationAction
    | FetchNotificationSuccessAction
    | FetchNotificationFailedAction
