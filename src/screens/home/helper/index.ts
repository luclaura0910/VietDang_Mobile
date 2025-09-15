import {isBefore, isAfter} from 'date-fns'
import {
    Authentication,
    FastStore,
    axiosInstance,
    enviroment,
    keyFastStore,
} from '@/core'
import axios from 'axios'
import {LANGUAGE} from '@/common'

export const TYPE_PROMOTION = {
    LINK: 'LINK',
    CONNECT: 'CONNECT',
}

export const getDisplayGroup = (callback) => {
    // const {value} =
    //     FastStore.getMap(keyFastStore.listGroupDisplay) || ({} as any)

    // if (value?.length) callback(value)
    // else {
    //     axiosInstance
    //         .get('display-group', {showLoading: false})
    //         .then(({response}) => {
    //             if (response.length) {
    //                 FastStore.setCacheItem(
    //                     keyFastStore.listGroupDisplay,
    //                     response,
    //                 )
    //                 callback(response)
    //             }
    //         })
    // }
    // remove cache
    axiosInstance
        .get('display-group', {showLoading: false})
        .then(({response}) => {
            if (response.length) {
                FastStore.setCacheItem(keyFastStore.listGroupDisplay, response)
                callback(response)
            }
        })
}

export const getCategories = (callback) => {
    const {value} = FastStore.getMap(keyFastStore.listCategories) || ({} as any)
    if (value?.length) callback(value)
    else {
        axiosInstance
            .get('category', {showLoading: false})
            .then(({response}) => {
                if (response.length) {
                    FastStore.setCacheItem(
                        keyFastStore.listCategories,
                        response,
                    )
                    callback(response)
                }
            })
    }
}

export const getMobileConfig = () => {
    // Add cache-busting parameter to ensure fresh data
    const timestamp = Date.now()
    const url = enviroment.getEnvironmentConfigFS()
    const separator = url.includes('?') ? '&' : '?'

    return axiosInstance.get(`${url}${separator}_t=${timestamp}`, {
        showLoading: true,
        // Disable caching at axios level
        headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            Pragma: 'no-cache',
            Expires: '0',
        },
    })
}

export const getMobileConfigFromApi = () => {
    return axiosInstance.get(`config/app_update/mobile`, {
        showLoading: true,
    })
}

export const getPano = () => {
    return axiosInstance.get(
        // 'pano/search?isVisible=true&ePanoStatusCode=PUBLISHING',
        'pano',
        {showLoading: true},
    )
}

export const getSuggestSearch = (customerId: string | number) => {
    return axiosInstance.get(
        `customer/${customerId}/suggested-products?size=4`,
        {
            showLoading: false,
        },
    )
}

export const getMainPano = () => {
    return new Promise((resolve) => {
        const listMainPano = FastStore.getCacheItem(keyFastStore.mainPano)
        if (listMainPano?.length) {
            resolve(filterPromotionOpen(listMainPano))
            return
        }
        axiosInstance
            .get('pano', {showLoading: false})
            .then(({response}) => {
                const {items} = response || {}
                if (items?.length) {
                    FastStore.setCacheItem(keyFastStore.mainPano, items)
                    resolve(filterPromotionOpen(items))
                } else resolve([])
            })
            .catch(() => resolve([]))
    })
}

export const getAllPano = () => {
    return new Promise((resolve) => {
        const listMainPano = FastStore.getCacheItem(keyFastStore.allPanos)
        if (listMainPano?.items?.length) {
            resolve(listMainPano)
            return
        }
        axiosInstance
            .get('manufacturer/get-all-image', {showLoading: false})
            .then(({response}) => {
                if (response) {
                    FastStore.setCacheItem(keyFastStore.allPanos, response)
                    resolve(response)
                } else resolve([])
            })
            .catch(() => resolve({}))
    })
}

const filterPromotionOpen = (listPano) => {
    return listPano?.filter?.(
        (item) =>
            isAfter(new Date(), new Date(item?.publishDate)) &&
            isBefore(new Date(), new Date(item?.expirationDate)),
    )
}

export const getPromotionPano = () => {
    return new Promise((resolve) => {
        const listPano = FastStore.getCacheItem(keyFastStore.listPromotionPano)
        if (listPano?.length) {
            resolve(filterPromotionOpen(listPano))
            return
        }

        axiosInstance
            .get('promotion-campaign-pano', {showLoading: false})
            .then(({response}) => {
                const {items} = response || {}
                if (items?.length > 0) {
                    FastStore.setCacheItem(
                        keyFastStore.listPromotionPano,
                        items,
                    )
                    resolve(filterPromotionOpen(items))
                }
            })
    })
}

export const deleteAccount = (id) => {
    console.log('id', id)
    // return new Promise((resolve, reject) => {
    //     axiosInstance
    //         .delete(`account/deleteAccount/${id}`, {showLoading: false})
    //         .then(({response}) => {
    //             if (response?.success) {
    //                 resolve(response)
    //             } else {
    //                 reject(response)
    //             }
    //         })
    //         .catch((error) => {
    //             reject(error)
    //         })
    // })
}

export const getDefaultImage = () => {
    return new Promise((resolve) => {
        axiosInstance
            .get('image_default', {showLoading: false})
            .then(({response}) => {
                if (response?.length > 0) {
                    FastStore.setCacheItem(keyFastStore.defaultImage, response)
                    resolve(response)
                }
            })
    })
}
