import {randomString} from '@/common'
import axios, {
    AxiosError,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from 'axios'
import {cloneDeep, get, merge, set, unset} from 'lodash'
import {STATUS_CODE_RESPONSE} from './models'
import {addMinutes, isBefore} from 'date-fns'
import {addRequestId, clearRequestId, deleteRequestId} from '@/ducks'
import {ApiRealm, saveRealm} from '../storage'
import {enviroment} from '../enviroment'
import {i18n} from '../i18n'

const {TOKEN_EXPIRED} = STATUS_CODE_RESPONSE

export const LIST_ERROR_TOKEN = [TOKEN_EXPIRED]

export const addRequest = (config: InternalAxiosRequestConfig) => {
    const {showLoading = true} = config || {}
    if (!showLoading) return config
    const requestId = randomString(10)
    config.requestId = requestId
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(addRequestId(requestId))
    return config
}

const deleteRequest = (res: AxiosResponse) => {
    const {reduxStore} = require('@/ducks/store')
    if (res.config.requestId) {
        reduxStore.dispatch(deleteRequestId(res.config.requestId))
    }
}

export const deleteSuccess = (res: AxiosResponse) => {
    deleteRequest(res)
    return res
}

export const failure = (res: AxiosResponse) => {
    deleteRequest(res)
    return Promise.reject(res)
}

export const fieldDataBlankToUndefinedHandler = (
    config: InternalAxiosRequestConfig,
) => {
    // const headers = flattenHeader(config.headers, config.method);

    if (config.data !== undefined) {
        config.data = convertFieldBlankToUndefined(config.data)
    }
    if (__DEV__) {
        console.logStart(
            '====START REQUEST====\n',
            config?.url,
            config?.method,
            JSON.stringify(config?.data) || '',
        )
    }
    return config
}

const isObjectOrArray = (obj: any) => {
    return obj !== null && typeof obj === 'object'
}

const convertFieldBlankToUndefined = (obj: any) => {
    if (!isObjectOrArray(obj)) {
        return obj
    }

    const cloneObj = cloneDeep(obj)

    for (const key in cloneObj) {
        if (cloneObj[key] === '') {
            cloneObj[key] = undefined
        } else if (isObjectOrArray(cloneObj[key])) {
            cloneObj[key] = convertFieldBlankToUndefined(cloneObj[key])
        }
    }

    return cloneObj
}

export const saveAPItoRealm = (res: any) => {
    const isError = res?.name === 'AxiosError'
    const result = isError ? Promise.reject(res) : res
    const {Authentication} = require('@/core')
    if (Authentication.getAuthn().isEndUser) return result
    const {baseURL, url, data, method} = res?.config || {}
    const dataSave = {
        requestId: randomString(5),
        url: String(baseURL + url),
        timeRequest: new Date().getTime(),
        method,
        request: JSON.stringify(data),
        response: isError
            ? JSON.stringify(res?.data)
            : JSON.stringify(res?.response),
    } as ApiRealm
    saveRealm(ApiRealm.TAG, dataSave)
    return result
}

export const responseHandler = (res: AxiosResponse) => {
    const {status, data, ...otherData} = res?.data || {}
    res.response = data
    res = merge(res, otherData)
    unset(res, 'data')
    unset(res, 'headers')
    unset(res, 'request')
    if (__DEV__) {
        // console.logSuccess(
        //     '====RESPONSE====\n',
        //     res?.config?.url,
        //     res?.config?.method,
        //     JSON.stringify(data),
        // )
    }
    if (status === 'OK') return Promise.resolve(res)
    else return Promise.reject(res)
}

const refreshAccessToken = () => {
    return new Promise((resolve) => {
        const {Authentication} = require('@/core')
        const {refreshToken} = Authentication.getAuthn()
        axios
            .post(`${enviroment.getEndpoint()}authentication/refresh-token`, {
                refreshToken,
            })
            .then((response) => {
                const {token, refreshToken} = response.data.data
                Authentication.saveUserData({refreshToken})
                resolve(token)
            })
            .catch((e) => {
                Authentication.clearStaffData()
                Authentication.clearData()
                Authentication.clearAuthn()
                Authentication.gotoLogin()
                resolve('')
            })
    })
}

const handleTokenError = () => {
    const {Authentication} = require('@/core')
    Authentication.logout()
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(clearRequestId())
}

const refreshExpiredTokenClosure = () => {
    let runningPromise: Promise<any> | undefined = undefined
    let timeRefresh: any = null
    return () => {
        if (!!timeRefresh && isBefore(new Date(), timeRefresh)) {
            return runningPromise
        } else {
            timeRefresh = addMinutes(new Date(), 10)
            runningPromise = refreshAccessToken()
            return runningPromise
        }
    }
}

const refreshExpiredToken = refreshExpiredTokenClosure()

export const errorReposeHandler = async (err: AxiosError) => {
    const status = get(err, 'response.status', err.status) as number
    const data = get(err, 'response.data', {})
    Object.assign(err, merge(err.response, data))
    unset(err.response, 'data')
    unset(err.response, 'headers')
    unset(err.response, 'request')
    if (__DEV__) {
        console.logError(
            '====ERROR REQUEST====\n',
            err?.config?.url,
            err?.config?.method,
            JSON.stringify(err),
        )
    }
    if (err.code === 'ERR_NETWORK') {
        err.response = merge(err.response, {
            error_message: i18n.t('errNetwork'),
        })
    }

    const {config} = err

    if (LIST_ERROR_TOKEN.includes(status) && !config?._retry) {
        const {Authentication} = require('@/core')
        const {refreshToken} = Authentication.getAuthn()
        if (!refreshToken) {
            handleTokenError()
            return Promise.reject(err)
        }

        set(err, 'config._retry', true)
        const newToken = await refreshExpiredToken()
        if (!newToken) {
            handleTokenError()
            return Promise.reject(err)
        }
        set(err, 'config.headers.Authorization', `Bearer ${newToken}`)
        Authentication.saveUserData({token: newToken})
        const {axiosInstance} = require('@/core')
        return axiosInstance(config)

        // axios.interceptors.request.use(addRequest, null, {
        //     synchronous: true,
        // });
        // axios.interceptors.request.use(fieldDataBlankToUndefinedHandler);
        // axios.interceptors.response.use(deleteSuccess, failure, {
        //     synchronous: true,
        // });
        // return axios.request(config as AxiosRequestConfig);
    }

    return Promise.reject(err)
}
