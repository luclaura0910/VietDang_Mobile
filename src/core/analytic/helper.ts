import {axiosInstance} from '@/core'
import {EventDataRespond} from './types'
import {getQueue, clearQueue} from '../axios/queue'

const eventURL = 'event/get-all-event'
const trackEventURL = 'tracking-event'

export const processQueue = async () => {
    const queue = await getQueue()
    if (queue.length === 0) return

    const promises = queue.map((item) => {
        return axiosInstance({
            method: item.method,
            url: item.url,
            data: item.data,
        }).catch((error) => {
            console.log('Error processing queued request:', error)
            return null
        })
    })

    await Promise.all(promises)
    await clearQueue()
}

export const getEvents = () => {
    return new Promise<any>((resolve, reject) => {
        axiosInstance
            .get(eventURL)
            .then(({response}) => {
                resolve(response)
            })
            .catch(reject)
    })
}

export const trackingEvent = (data) => {
    return new Promise<any>((resolve, reject) => {
        axiosInstance
            .post(trackEventURL, data)
            .then(({response}) => {
                resolve(response)
            })
            .catch(reject)
    })
}

export function customRound(value: number): number {
    const base = Math.floor(value / 1000) * 1000
    const remainder = value % 1000

    if (remainder < 500) return base
    if (remainder > 500) return base + 1000
    return base + 500
}
