import {axiosInstance} from '@/core'

export const searchProductSale = ({
    size = 10,
    page = 0,
    search = '',
    category = [],
    postType = '',
    inventoryStatus = 'ALL',
    productType = 'HAS_UNIT_PRICE',
    price = '',
    warehouseCode = '',
    customerId = '',
    isOnlyPromotion = '',
}) => {
    let url = `post/cms-search?isSendFromMobile=true&isVisible=true&productType=${productType}&size=${size}&page=${page}`
    // let url = 'post/cms-search?productType=HAS_UNIT_PRICE&page=750'
    // let url = 'post/cms-search?postType=GROUP&productType=HAS_UNIT_PRICE&page=1'
    // let url = 'post/cms-search?postType=COMBO&productType=HAS_UNIT_PRICE&page=0'

    if (category && category?.length > 0) {
        url += `&categoryId=${category}`
    }

    if (customerId) {
        url += `&customerId=${customerId}`
    }

    if (postType) {
        url += `&postType=${postType}`
    }

    if (isOnlyPromotion) {
        url += `&isOnlyPromotion=${isOnlyPromotion}`
    }

    if (search) {
        url += `&q=${encodeURIComponent(search)}`
    }

    if (price) {
        url += `&sort=preDiscountPrice,${price}`
    }

    if (warehouseCode) {
        url += `&warehouseCode=${warehouseCode}`
    }

    if (inventoryStatus) {
        url += `&inventoryStatus=${inventoryStatus}`
    }

    return axiosInstance.get(url, {
        showLoading: true,
    })
}

export const searchProductDetailSale = (postId) => {
    return axiosInstance.get(`post/${postId}/`, {
        showLoading: true,
    })
}

export const getDetailCustomer = (customerId) => {
    return axiosInstance.get(`customer/${customerId}/details`, {
        showLoading: true,
    })
}

export const getWarehouseWithCustomer = () => {
    return axiosInstance.get(`staff/applicable-warehouses`, {
        showLoading: false,
    })
}
