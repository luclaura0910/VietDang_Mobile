import {axiosInstance} from '@/core'

export const getNotificationBE = (page: number = 0, limit: number = 20) => {
    return axiosInstance.get('notification', {
        params: {
            page,
            size: limit,
        },
    })
}

export const putMaskRead = (params) => {
    return axiosInstance.put('notification/mask-read', params)
}

export const putMaskReadAll = () => {
    return axiosInstance.put('notification/mask-all-read')
}
