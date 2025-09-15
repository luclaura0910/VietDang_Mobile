import {getKey, setKey, removeKey} from '@/common/utils/asyncStorage'

const QUEUE_KEY = '@api_queue_v1'

export interface QueueItem {
    url: string
    method: string
    data?: any
    timestamp: number
}

export const addToQueue = async (item: QueueItem) => {
    try {
        const queue = await getQueue()
        queue.push(item)
        await setKey(QUEUE_KEY, queue)
    } catch (error) {
        console.log('Error adding to queue:', error)
    }
}

export const getQueue = async (): Promise<QueueItem[]> => {
    try {
        const queue = (await getKey(QUEUE_KEY)) as QueueItem[]
        return Array.isArray(queue) ? queue : []
    } catch (error) {
        return []
    }
}

export const clearQueue = async () => {
    await removeKey(QUEUE_KEY)
}
