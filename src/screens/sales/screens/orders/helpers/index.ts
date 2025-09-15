import {axiosInstance, i18n} from '@/core'
import {Authentication} from '@/core'
import {ORDER_STATUS} from '@/screens/managerSetting/types'
import {getStaffDetail} from '@/screens/setting/helpers'

const {All, ChoBaoGia, SentBaoGia} = ORDER_STATUS

export const CONFIRM_QUOTATION = {
    'negotiate-document': 'negotiate-document',
    'cancel-document': 'cancel-document',
    'agree-quote-price': 'agree-quote-price',
}

export const QUOTATION_STATUS_LIST = [ChoBaoGia, SentBaoGia]

export const PAGE_SIZE = 20

export const INIT_PARAM_GET_DOCUMENT = {
    orderStatus: All,
    page: 0,
    size: PAGE_SIZE,
}

export const INIT_PARAM_GET_HISTORY = {
    page: 0,
    size: PAGE_SIZE,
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

export const INIT_PARAM_GET_SALE_ORDERS = {
    page: 0,
    size: PAGE_SIZE,
    // orderStatus: 'AllPrice',
}

// TODO: start here
export const getSaleOrders = (params, callback) => {
    if (Authentication.getAuthn().accountType === 'CUSTOMER')
        return callback?.([])
    let creatorParams = {
        ...params,
        ...{creatorId: Authentication.getAuthn().accountId},
    }
    let newParams = Object.fromEntries(
        Object.entries(creatorParams).filter(([_, v]) => v != null),
    )
    const pathParams = Object.keys(newParams)
        .reduce((filtered, key) => {
            filtered.push(`${key}=${newParams[key]}`)
            return filtered
        }, [] as string[])
        .join('&')
    axiosInstance.get(`pick-carts?${pathParams}`).then(({response}) => {
        const {items} = response
        callback?.(items)
    })
}

export const getDocumentInfo = (idDocument) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}document/${idDocument}/info-document`,
    )
}

export const getDocumentProducts = (idDocument) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}document/${idDocument}/document-product`,
    )
}

export const getCategorySalesAdminWarehouse = (idCart) => {
    return axiosInstance.get(
        `customer/pick-carts/${idCart}/category-sales-admin-warehouse`,
    )
}

export const getDocumentNote = (documentId, type) => {
    return axiosInstance.get(
        `document-notes?documentId=${documentId}&type=${type}`,
        {
            showLoading: false,
        },
    )
}

export const cancelDocument = (documentId, reason, status) => {
    return axiosInstance.post(
        `${Authentication.getPathURL()}document/${documentId}/cancel-document`,
        {
            message: reason,
        },
        {showLoading: false},
    )
}

export const validateCustomer = (customerId: number) => {
    return axiosInstance.get(`customer/${customerId}/valid-customer`, {
        showLoading: true,
    })
}

export const updateWarehouse = (cartId: number, data: any) => {
    return axiosInstance.post(
        `customer/pick-carts/${cartId}/batch-category-warehouse`,
        data,
        {showLoading: true},
    )
}

// TODO: end here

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

export const getHistoryLogs = (orderId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}order/history?orderId=${orderId}`,
        {showLoading: false},
    )
}

export const getItemOrderGroup = (orderGroupId) => {
    return axiosInstance.get(
        `${Authentication.getPathURL()}order-group/${orderGroupId}/orders`,
    )
}

export const createDraftOrder = (data) => {
    return axiosInstance.post('pick-carts', data)
}

export const addItemsCart = (data) => {
    console.log('dataSSSSSS2', JSON.stringify(data))
    return axiosInstance.post('pick-cart-items/batch', data)
}

export const updateOrderCart = (cartId, data) => {
    return axiosInstance.put(`pick-carts/${cartId}/cart-items-order`, data)
}

export const getSaleCartInfo = (cartId) => {
    return axiosInstance.get(`pick-carts/${cartId}`)
}

export const updateSaleCart = (cartId, data) => {
    return axiosInstance.put(`pick-carts/${cartId}`, data)
}

export const getPaymentMethod = () => {
    return axiosInstance.get('payment')
}

export const getConfigPaymentMethod = () => {
    return axiosInstance.get('config/payment_method')
}

export const pickPromotion = (data) => {
    return axiosInstance.post(`cart-item-promotions?resType=PICK`, data, {
        showLoading: true,
    })
}

export const pickPromotionMain = (data) => {
    return axiosInstance.post(`cart-item-promotions?resType=MAIN`, data, {
        showLoading: true,
    })
}

export const checkValidPromotion = (id, data) => {
    return axiosInstance.post(`post/${id}/valid-promotion`, data, {
        showLoading: true,
    })
}
export const removePromotion = (data) => {
    return axiosInstance.delete(
        `cart-item-promotions?resType=PICK&promotionId=${data.promotionId}&cartItemId=${data.cartItemId}`,
        {
            showLoading: true,
        },
    )
}
export const updatePromotionGift = (data) => {
    return axiosInstance.put(`cart-item-promotions?resType=PICK`, data, {
        showLoading: true,
    })
}

export const getPickcartList = async (data) => {
    try {
        const {cartType, page, q} = data
        const accountId = Authentication.getAuthn().accountId
        const URL = `pick-carts?${
            cartType === 'TAT_CA' ? '' : `pickCartStatus=${cartType}&`
        }creatorId=${accountId}&page=${page}${q ? `&q=${q}` : ''}`

        return axiosInstance.get(URL, {
            showLoading: true,
        })
    } catch (error) {
        console.error('Error in getColumnPositions:', error)
        throw error
    }
}

export const getPickcartListCount = async () => {
    try {
        const accountId = Authentication.getAuthn().accountId
        const URL = `pick-carts/count-pick-carts?creatorId=${accountId}`

        return axiosInstance.get(URL, {
            showLoading: true,
        })
    } catch (error) {
        console.error('Error in getColumnPositions:', error)
        throw error
    }
}

export const deletePickcart = async (id) => {
    try {
        const res = await axiosInstance.delete(`pick-carts/${id}`)
        return res
    } catch (error) {
        console.error('Error in getColumnPositions:', error)
        throw error
    }
}

export const getColumnPositions = async (data) => {
    try {
        const res = await getStaffDetail()
        const role = res.staffType?.code
        let URL = 'document/sale-admin-search?size=10'

        if (role === 'SALE') {
            URL = 'document/sale-search?size=10'
        }

        const params = new URLSearchParams()

        if (data.page) params.append('page', data.page)
        if (data.textSearch) params.append('q', data.textSearch)
        if (data.cartType) params.append('baseCartType', data.cartType)
        if (data.staffId) params.append('saleId', data.staffId)
        if (data.saleAdminId) params.append('saleAdminId', data.saleAdminId)
        if (data.dateFrom) params.append('dateFrom', data.dateFrom)
        if (data.dateTo) params.append('dateTo', data.dateTo)
        if (data.isOnlyMobile !== undefined)
            params.append('isOnlyMobile', data.isOnlyMobile)

        URL += `&${params.toString()}${data.filter ? `&${data.filter}` : ''}`

        if (data.categoryId) {
            URL += `&categoryName=${data.categoryId}`
        }

        return axiosInstance.get(URL, {
            showLoading: true,
        })
    } catch (error) {
        console.error('Error in getColumnPositions:', error)
        throw error
    }
}

export const cancelDocumentSale = (idDocument: number, data: any) => {
    return axiosInstance.put(`document/${idDocument}/cancel-document`, data, {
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

export const updateWarehouseDocument = (idDocument: number, data: any) => {
    return axiosInstance.post(
        `document/${idDocument}/change-sales-salesadmin`,
        data,
        {showLoading: true},
    )
}

export const setWarehouseDocument = (idDocument: string, data: any) => {
    return axiosInstance.post(
        `customer/pick-carts/${idDocument}/set-sales-admin-warehouse`,
        data,
        {showLoading: true},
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

export const cloneOrder = (id: number) => {
    return axiosInstance.post(`pick-carts/${id}/clone-pick-cart`, {
        showLoading: true,
    })
}

export const refuseOrder = async (id) => {
    return axiosInstance.post(
        `customer/pick-carts/${id}/refuse`,
        {},
        {
            showLoading: true,
        },
    )
}

export const getWarehouse = () => {
    return axiosInstance.get(`staff/applicable-warehouses`)
}

export const getInventoryByWarehouseId = (data) => {
    return axiosInstance.post(`warehouse/check-inventory-products`, data, {
        showLoading: true,
    })
}

export const deleteAllPromotion = (cartItemId) => {
    return axiosInstance.delete(
        `cart-item-promotions/${cartItemId}/delete-all`,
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
