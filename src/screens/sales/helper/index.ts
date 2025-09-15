import {isBefore, isAfter} from 'date-fns'
import {FastStore, axiosInstance, keyFastStore} from '@/core'
import {size} from 'lodash'

export const TYPE_PROMOTION = {
    LINK: 'LINK',
    CONNECT: 'CONNECT',
}

export const getCustomerSale = ({saleId, size = 20, page = 0, search = ''}) => {
    return axiosInstance.get(
        `customer-sale/${saleId}?size=${size}&page=${page}&sort=id,asc&q=${search}`,
        {
            showLoading: false,
        },
    )
}
export const getNewCustomer = ({
    saleId,
    size = 10,
    page = 0,
    search = '',
    showLoading = false,
}: {
    saleId: number
    size?: number
    page?: number
    search?: string
    showLoading?: boolean
}) => {
    return axiosInstance.get(
        `customer-sale/${saleId}?size=${size}&page=${page}&sort=id,asc&q=${search}&orderByDateCreateS1=desc`,
        {
            showLoading: showLoading,
        },
    )
}

export const quickPurchaseOrder = (data: any) => {
    return axiosInstance.post('main-cart/quick-purchase-order', data, {
        showLoading: true,
    })
}
export const orderBuyNow = (data: any) => {
    return axiosInstance.post(
        'customer/order?productType=HAS_UNIT_PRICE',
        data,
        {
            showLoading: true,
        },
    )
}

export const getPaymentMethod = () => {
    return axiosInstance.get('payment', {
        showLoading: false,
    })
}

export const getProductCategory = () => {
    return axiosInstance.get('category', {
        showLoading: false,
    })
}

export const getSales = () => {
    return axiosInstance.get(`staff/sales`, {
        showLoading: false,
    })
}

export const getCategory = () => {
    return axiosInstance.get('category?userCategory=true', {
        showLoading: false,
    })
}

export const updateNote = (data: any) => {
    return axiosInstance.post('document-notes', data, {
        showLoading: true,
    })
}

export const getDocumentNote = (idDocument: number, type: string) => {
    return axiosInstance.get(
        `document-notes?documentId=${idDocument}&type=${type}`,
        {
            showLoading: true,
        },
    )
}

export const getDetailPost = (id: string, params: any) => {
    const pathParams = Object.keys(params)
        .reduce((filtered, key) => {
            if (params[key] || params[key] === 0)
                filtered.push(`${key}=${params[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    return axiosInstance.get(`post/${id}?${pathParams}`, {
        showLoading: true,
    })
}

export const getCategories = () => {
    return axiosInstance.get('category?userCategory=true', {
        showLoading: true,
    })
}

export const getDetailPostSubpost = (id: string, params: any) => {
    const pathParams = Object.keys(params)
        .reduce((filtered, key) => {
            if (params[key] || params[key] === 0)
                filtered.push(`${key}=${params[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    return axiosInstance.get(`post/${id}/post-sub-posts?${pathParams}`, {
        showLoading: true,
    })
}

export const getDetailPostAll = (id: string) => {
    return axiosInstance.get(`post/${id}`, {
        showLoading: true,
    })
}

export const cancelDocument = (idDocument: number, data: any) => {
    return axiosInstance.post(`document/${idDocument}/cancel-document`, data, {
        showLoading: true,
    })
}

export const syncDocument = (idDocument: number) => {
    return axiosInstance.get(`s1/${idDocument}/synchronize-document-s1`, {
        showLoading: true,
    })
}

export const updateDemandDocument = (idDocument: number, data: any) => {
    return axiosInstance.put(
        `document/${idDocument}/modify-tracked-customer-demand`,
        data,
        {
            showLoading: true,
        },
    )
}

export const pickDocument = (idDocument: number) => {
    return axiosInstance.post(
        `document/${idDocument}/derive-pick-cart`,
        {id: idDocument},
        {
            showLoading: true,
        },
    )
}

export const updateCustomerReceived = (
    image: {
        uri: string
        name: string
        type: string
    },
    date: string,
    idDocument: number,
) => {
    const {axiosInstance} = require('@/core')
    const formData = new FormData()
    formData.append('file', {
        uri: image.uri,
        name: image.name,
        type: image.type,
    } as any)
    formData.append('completedDeliveryDate', date)
    return axiosInstance.post(
        `document/${idDocument}/info-received-delivery`,
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    )
}

export const getAnalyticOverview = ({
    saleId,
    year,
}: {
    saleId: number
    year: number
}) => {
    return axiosInstance.get(`analytics/${saleId}/sales-overview`, {
        showLoading: false,
        params: {
            year,
        },
    })
}

export const getAnalyticSaleOverview = ({
    saleId,
    year,
}: {
    saleId: number
    year: number
}) => {
    return axiosInstance.get(`analytics/sales/${saleId}/monthly-data`, {
        showLoading: false,
        params: {year},
    })
}

export const getReportSale = ({
    saleId,
    year,
}: {
    saleId: number
    year: number
}) => {
    return axiosInstance.get(`analytics/sales/${saleId}/platform-report`, {
        showLoading: false,
        params: {year},
    })
}
