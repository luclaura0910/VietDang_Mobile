import {LANGUAGE} from '@/common'
import axios from 'axios'
import {
    addRequest,
    deleteSuccess,
    errorReposeHandler,
    failure,
    fieldDataBlankToUndefinedHandler,
    responseHandler,
    saveAPItoRealm,
} from './interceptorsAxios'
import {enviroment} from '../enviroment'
import {FastStore, keyFastStore} from '../fastStore'
import {addToQueue} from './queue'
import appVersionJSON from '../../../appVersion.json'

const axiosInstance = axios.create({
    baseURL: enviroment.getEndpoint(),
    timeout: 60000,
    headers: {
        Accept: 'application/json',
        'Accept-Language':
            FastStore.getString(keyFastStore.language) || LANGUAGE.VI,
        'Mobile-Platform': true,
        'Version-Mobile': appVersionJSON.buildVersion || '1.1.2',
    },
})

axiosInstance.interceptors.response.use(undefined, async (error) => {
    if (!error.config || error.config.method !== 'post') {
        return Promise.reject(error)
    }

    // Add failed POST requests to queue
    if (error.config.url.includes('tracking-event')) {
        await addToQueue({
            url: error.config.url,
            method: error.config.method,
            data: error.config.data,
            timestamp: Date.now(),
        })
    }
    return Promise.reject(error)
})

// Add interceptor to handle 403 errors (token expiration)
// axiosInstance.interceptors.response.use(undefined, (error) => {
//     if (
//         error.response &&
//         (error.response.status === 403 || error.response.status === 401)
//     ) {
//         // Import Authentication dynamically to avoid circular dependency
//         const {Authentication} = require('@/core')
//         // Handle token expiration
//         Authentication.logout()
//         Authentication.gotoLogin()
//     }
//     return Promise.reject(error)
// })
axiosInstance.interceptors.request.use(addRequest, null, {synchronous: true})
axiosInstance.interceptors.request.use(fieldDataBlankToUndefinedHandler)
axiosInstance.interceptors.response.use(deleteSuccess, failure, {
    synchronous: true,
})
axiosInstance.interceptors.response.use(responseHandler, errorReposeHandler)
!enviroment.isEndUser() &&
    axiosInstance.interceptors.response.use(saveAPItoRealm, saveAPItoRealm, {
        synchronous: true,
    })
export {axiosInstance}
export default axiosInstance
