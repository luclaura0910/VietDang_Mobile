import {createSelector} from 'reselect'
import {RootState} from '../rootReducer'

const getNotificationState = (state: RootState) => state.notification

export const getNotificationData = createSelector(
    [getNotificationState],
    (notificationState) => notificationState.data
)

export const getNotificationLoading = createSelector(
    [getNotificationState],
    (notificationState) => notificationState.loading
)

export const getNotificationError = createSelector(
    [getNotificationState],
    (notificationState) => notificationState.error
)
