import {axiosInstance} from '@/core'

export const getRecommendCart = () => {
    return axiosInstance.get('customer/suggest-carts', {showLoading: false})
}

export const getDetailSuggestCart = (cartId: number) => {
    return axiosInstance.get(`customer/suggest-carts/${cartId}`)
}

export const getDetailSampleCart = (cartId: number) => {
    return axiosInstance.get(`demo-carts/${cartId}`)
}

export const cloneSuggestCartToDemoCart = (suggestCart: any) => {
    return new Promise((resolve, reject) => {
        const {suggestCartId} = suggestCart || {}

        axiosInstance
            .post(`customer/suggest-carts/${suggestCartId}/clone`, suggestCart)
            .then(({response}) => resolve(response))
            .catch(reject)
    })
}

export const mergeSuggestCartToMainCart = (suggestCartId: number) => {
    return axiosInstance.post(`customer/suggest-carts/${suggestCartId}/merge`)
}

export const deleteSampleCart = (sampleCartId: number) => {
    return axiosInstance.delete(`customer/demo-cart/${sampleCartId}`)
}

export const editInfoSampleCart = (sampleCartId: number, data: any) => {
    return axiosInstance.put(`demo-carts/${sampleCartId}`, data)
}

export const deleteItemSampleCart = (itemId: number) => {
    return axiosInstance.delete(`demo-cart-items/${itemId}`)
}

export const editItemSampleCart = (sampleCartId: number, data: any) => {
    return axiosInstance.put(`demo-cart-items/${sampleCartId}`, data)
}

export const changQuantityItemSampleCart = (
    itemId: number,
    postQuantity: number,
) => {
    return axiosInstance.put(`demo-cart-items/${itemId}`, {postQuantity})
}
