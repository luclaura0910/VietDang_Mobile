import {startFeature, getParamsUrl} from '@/common'
import {isEmpty} from 'lodash'
import {useEffect} from 'react'
import {getEvents, processQueue, trackingEvent} from './helper'
import {reduxStore} from '@/ducks/store'
import {AnalyticActions, selectAnalyticEvents} from '@/ducks'
import {useSelector} from 'react-redux'
import {Authentication} from '../authentication'
import {Platform} from 'react-native'

const useAnalytic = () => {
    const events = useSelector(selectAnalyticEvents) || []
    const CLOSE_APP = 5
    const OPEN_APP = 14

    useEffect(() => {
        if (events.length == 0 && Authentication.getAuthn().accountId) {
            getEventsData()
        }
        processQueue()
    }, [])

    const getEventsData = () => {
        getEvents()
            .then((res) => {
                console.log('GET EVENTS', res)
                if (res && !isEmpty(res)) {
                    reduxStore.dispatch(AnalyticActions.updateEvents(res))
                }
            })
            .catch((err) => {
                console.log('GET EVENTS ERROR', err)
            })
    }

    const logEventCloseApp = (callback?) => {
        console.log('logEventCloseApp')
        const eventId =
            events.find((item: any) => item?.name === 'close_app')?.id ||
            CLOSE_APP
        const data = {
            accountId: Authentication.getAuthn().accountId,
            eventId: eventId,
            platFormType: 'MOBILE',
            deviceInfo: Platform.OS === 'android' ? 'android' : 'iphone',
        }
        trackingEvent(data)
            .then((res) => {
                console.log('TRACKING_CLOSE_APP', res)
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                callback && callback()
            })
    }

    const logEventOpenApp = () => {
        console.log('logEventOpenApp')
        const eventId =
            events.find((item: any) => item?.name === 'open_app')?.id ||
            OPEN_APP
        const data = {
            accountId: Authentication.getAuthn().accountId,
            eventId: eventId,
            platFormType: 'MOBILE',
            deviceInfo: Platform.OS === 'android' ? 'android' : 'iphone',
        }
        trackingEvent(data)
            .then((res) => {
                console.log('TRACKING_OPEN_APP', res)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const logEventWithoutAccountType = (eventName) => {
        const eventId =
            events.find((item: any) => item?.name === eventName)?.id || null
        if (eventId) {
            const data = {
                accountId: Authentication.getAuthn().accountId,
                eventId: eventId,
                platFormType: 'MOBILE',
                deviceInfo: Platform.OS === 'android' ? 'android' : 'iphone',
            }
            trackingEvent(data)
                .then((res) => {
                    console.log('TRACKING', res)
                })
                .catch((err) => {
                    console.log(err)
                })
        }
    }

    const logEvent = (eventName) => {
        if (Authentication.getAuthn().accountType == 'STAFF') {
            logEventWithoutAccountType(eventName)
        }
    }

    const logEventLogout = (callback) => {
        // if (Authentication.getAuthn().accountType == 'STAFF') {
        const eventId =
            events.find((item: any) => item?.name === 'click_logout')?.id ||
            null
        if (eventId) {
            const data = {
                accountId: Authentication.getAuthn().accountId,
                eventId: eventId,
                platFormType: 'MOBILE',
                deviceInfo: Platform.OS === 'android' ? 'android' : 'iphone',
            }
            trackingEvent(data)
                .then((res) => {
                    console.log('TRACKING', res)
                })
                .catch((err) => {
                    console.log(err)
                })
                .finally(() => {
                    logEventCloseApp(() => {
                        callback()
                    })
                })
        } else {
            callback()
        }
    }

    const logEventChangePassword = (callback) => {
        if (Authentication.getAuthn().accountType == 'STAFF') {
            const eventId =
                events.find(
                    (item: any) => item?.name === 'click_change_password',
                )?.id || null
            if (eventId) {
                const data = {
                    accountId: Authentication.getAuthn().accountId,
                    eventId: eventId,
                    platFormType: 'MOBILE',
                    deviceInfo:
                        Platform.OS === 'android' ? 'android' : 'iphone',
                }
                trackingEvent(data)
                    .then((res) => {
                        console.log('TRACKING', res)
                    })
                    .catch((err) => {
                        console.log(err)
                    })
                    .finally(() => {
                        callback()
                    })
            }
        } else {
            callback()
        }
    }

    const logEventLogin = () => {
        getEvents()
            .then((res) => {
                if (res && !isEmpty(res)) {
                    reduxStore.dispatch(AnalyticActions.updateEvents(res))
                    const dataEventList = res || []
                    const eventId =
                        dataEventList.find(
                            (item: any) => item?.name === 'click_enter_login',
                        )?.id || null
                    if (eventId) {
                        const data = {
                            accountId: Authentication.getAuthn().accountId,
                            eventId: eventId,
                            platFormType: 'MOBILE',
                            deviceInfo:
                                Platform.OS === 'android'
                                    ? 'android'
                                    : 'iphone',
                        }
                        trackingEvent(data)
                            .then((res) => {
                                logEventOpenApp()
                                console.log('TRACKING', res)
                            })
                            .catch((err) => {
                                console.log(err)
                            })
                    }
                }
            })
            .catch((err) => {})
    }

    return {
        logEvent,
        logEventWithoutAccountType,
        events,
        logEventLogin,
        logEventLogout,
        logEventChangePassword,
        logEventCloseApp,
        logEventOpenApp,
    }
}

export {useAnalytic}
