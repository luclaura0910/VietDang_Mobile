import {ORDER_STATUS} from '../types'
import {axiosInstance, i18n} from '@/core'
import {Authentication} from '@/core'

const {All, ChoBaoGia, SentBaoGia} = ORDER_STATUS

export const CONFIRM_QUOTATION = {
    'negotiate-document': 'negotiate-document',
    'cancel-document': 'cancel-document',
    'agree-quote-price': 'agree-quote-price',
}

export const QUOTATION_STATUS_LIST = [ChoBaoGia, SentBaoGia]

export const PAGE_SIZE = 10

export const INIT_PARAM_GET_DOCUMENT = {
    orderStatus: All,
    page: 0,
    size: PAGE_SIZE,
}

const startDateDefault = new Date()
const endDateDefault = new Date()
startDateDefault.setDate(startDateDefault.getDate() - 7)
const formatDateWithTime = (date, timeString) => {
    return date.toISOString().split('T')[0] + timeString
}
export const INIT_PARAM_GET_HISTORY = {
    page: 0,
    size: PAGE_SIZE,
    baseCartType: null,
    dateFrom: formatDateWithTime(startDateDefault, 'T17:00:00.000Z'),
    dateTo: formatDateWithTime(endDateDefault, 'T16:59:59.999Z'),
}

export const INIT_PARAM_GET_CONTRACTS = {
    page: 0,
    size: PAGE_SIZE,
}

export const INIT_PARAM_GET_QUOTATIONS = {
    page: 0,
    size: PAGE_SIZE,
    orderStatus: 'All',
}

export const getDocumentByStatus = (params, callback) => {
    if (Authentication.getAuthn().accountType === 'STAFF') return callback?.([])
    const pathParams = Object.keys(params)
        .reduce((filtered, key) => {
            filtered.push(`${key}=${params[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    axiosInstance
        .get(`customer/search-document?${pathParams}`)
        .then(({response}) => {
            const {items} = response
            callback?.(items)
        })
}

export const getDetailDocument = (idDocument) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}document/${idDocument}/quote-product`,
    )
}

export const getDocumentInfo = (idDocument) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}document/${idDocument}/info-document`,
    )
}

export const confirmDocument = (idDocument, type, message = '') => {
    return axiosInstance.post(
        `customer/document/${idDocument}/${CONFIRM_QUOTATION[type]}`,
        {message},
    )
}

export const getHistoryOrder = (params, callback) => {
    if (Authentication.getAuthn().accountType === 'STAFF') return callback?.([])
    let newParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v != null),
    )
    const pathParams = Object.keys(newParams)
        .reduce((filtered, key) => {
            filtered.push(`${key}=${newParams[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    axiosInstance
        .get(`customer/search-order?${pathParams}`)
        .then(({response}) => {
            const {items} = response
            callback?.(items)
        })
}

export const getContracts = (params, callback) => {
    if (Authentication.getAuthn().accountType === 'STAFF') {
        return callback?.([])
    }
    let newParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v != null),
    )
    const pathParams = Object.keys(newParams)
        .reduce((filtered, key) => {
            filtered.push(`${key}=${newParams[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    axiosInstance.get(`contract?${pathParams}`).then(({response}) => {
        const {items} = response
        callback?.(items)
    })
}

export const getQuotations = (params, callback) => {
    if (Authentication.getAuthn().accountType === 'STAFF') {
        return callback?.([])
    }
    let newParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v != null),
    )
    const pathParams = Object.keys(newParams)
        .reduce((filtered, key) => {
            filtered.push(`${key}=${newParams[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    axiosInstance
        .get(`customer/search-document?${pathParams}`)
        .then(({response}) => {
            const {items} = response
            callback?.(items)
        })
}

export const getHistoryInfo = (orderId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}info-order?orderId=${orderId}`,
    )
}

export const getDocumentOrder = (orderId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}${orderId}/document-product`,
    )
}

export const getHistoryLogs = (orderId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}order/history?orderId=${orderId}`,
        {showLoading: false},
    )
}

export const getNote = (orderId) => {
    return axiosInstance.get(
        `document-notes?orderId=${orderId}&type=INTERNAL`,
        {showLoading: false},
    )
}

export const getDocumentNote = (documentId) => {
    return axiosInstance.get(
        `document-notes?documentId=${documentId}&type=INTERNAL`,
        {showLoading: false},
    )
}

export const getItemOrderGroup = (orderGroupId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}order-group/${orderGroupId}/orders`,
    )
}

export const cancelDocument = (idDocument: number, data: any) => {
    return axiosInstance.post(
        `customer/document/${idDocument}/cancel-document`,
        data,
        {
            showLoading: true,
        },
    )
}

export const LIST_DESC_WAIT_PRICE = [
    {
        key: 'postId',
        title: i18n.t('managerSetting.productCode'),
        type: 'string',
    },
    {
        key: 'name',
        title: i18n.t('managerSetting.nameProduct'),
        type: 'string',
    },
    {
        key: 'postName',
        title: i18n.t('managerSetting.nameProduct'),
        type: 'string',
    },
    {
        key: 'unit.name',
        title: i18n.t('managerSetting.unit'),
        type: 'string',
    },
    {
        key: 'unitCode.name',
        title: i18n.t('managerSetting.unit'),
        type: 'string',
    },
    {
        key: 'unitPrice',
        title: i18n.t('managerSetting.unitPrice'),
        type: 'money',
    },
    {
        key: 'quotePrice',
        title: i18n.t('managerSetting.quotePrice'),
        type: 'moneyQuote',
    },
    {
        key: 'postQuantity',
        title: i18n.t('managerSetting.postQuantity'),
        type: 'number',
    },
    {
        key: 'quantityPriceQuote',
        title: i18n.t('managerSetting.quantityPriceQuote'),
        type: 'quantityQuote',
    },
    {
        key: 'totalPrice',
        title: i18n.t('managerSetting.totalUnitPrice'),
        type: 'money',
    },
    {
        key: 'totalFinalPrice',
        title: i18n.t('managerSetting.totalPriceQuote'),
        type: 'moneyQuote',
    },
]

export const LIST_DESC_QUOTATION = [
    {
        key: 'postId',
        title: i18n.t('managerSetting.productCode'),
        type: 'string',
    },
    {
        key: 'name',
        title: i18n.t('managerSetting.nameProduct'),
        type: 'string',
    },
    {
        key: 'postName',
        title: i18n.t('managerSetting.nameProduct'),
        type: 'string',
    },
    {
        key: 'unit.name',
        title: i18n.t('managerSetting.unit'),
        type: 'string',
    },
    {
        key: 'unitCode.name',
        title: i18n.t('managerSetting.unit'),
        type: 'string',
    },
    {
        key: 'unitPrice',
        title: i18n.t('managerSetting.unitPrice2'),
        type: 'money',
    },
    {
        key: 'quotePrice',
        title: i18n.t('managerSetting.quotePrice'),
        type: 'moneyQuote',
    },
    {
        key: 'postQuantity',
        title: i18n.t('managerSetting.postQuantity2'),
        type: 'number',
    },
    {
        key: 'quantityPriceQuote',
        title: i18n.t('managerSetting.quantityPriceQuote'),
        type: 'quantityQuote',
    },
    {
        key: 'totalPrice',
        title: i18n.t('managerSetting.totalUnitPrice2'),
        type: 'money',
    },
    {
        key: 'totalFinalPrice',
        title: i18n.t('managerSetting.totalPriceQuote'),
        type: 'moneyQuote',
    },
    {
        key: 'statusName',
        title: i18n.t('managerSetting.quotationStatus'),
        type: 'string',
    },
]
