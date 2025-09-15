import {createSlice, PayloadAction} from '@reduxjs/toolkit'
import {NotificationItem} from './types'

interface NotificationState {
    loading: boolean
    error: string | null
    data: NotificationItem[]
}

const INITIAL_STATE: NotificationState = {
    loading: false,
    error: null,
    data: [],
}

const notificationSlice = createSlice({
    name: 'notification',
    initialState: INITIAL_STATE,
    reducers: {
        fetchNotification: (state) => {
            state.loading = true
            state.error = null
        },
        fetchNotificationSuccess: (
            state,
            action: PayloadAction<NotificationItem[]>,
        ) => {
            state.loading = false
            state.data = action.payload
        },
        fetchNotificationFailed: (state, action: PayloadAction<string>) => {
            state.loading = false
            state.error = action.payload
        },
        deleteNotification: (state, action: PayloadAction<number>) => {
            state.data = state.data.filter(
                (_, index) => index !== action.payload,
            )
        },
        deleteNotificationById: (state, action: PayloadAction<number>) => {
            state.data = state.data.filter(
                (item) => item.id !== action.payload,
            )
        },
    },
})

const {actions: notificationActions, reducer: notificationReducer} =
    notificationSlice

const NotificationReducer = {
    name: 'notification',
    reducer: notificationReducer,
}

export {NotificationReducer, notificationActions}
