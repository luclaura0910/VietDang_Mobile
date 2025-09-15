import {axiosInstance} from '@/core'

export const getAllCartForSaleFromBE = (creatorId: number) => {
    return axiosInstance.get(
        `pick-carts?pickCartStatus=CHO_GUI_KH&creatorId=${creatorId}&size=10`,
        {showLoading: false},
    )
    // .then(({response}) => {
    //     // const {cartItems, totalCartItem, id} = response || {}
    //     // const {reduxStore} = require('@/ducks/store')
    //     // reduxStore.dispatch(
    //     //     cartActions.fillCartFromBe({
    //     //         cartItems,
    //     //         totalCartItem,
    //     //         cartId: id,
    //     //     }),
    //     // )
    // })
    // .catch(() => {})
}

export const getPickCartDetail = (cartId: number, loading: boolean = true) => {
    return axiosInstance.get(`pick-carts/${cartId}`, {showLoading: loading})
}

export const getDefaultCategoryData = (cartId: number) => {
    return axiosInstance.get(
        `customer/pick-carts/${cartId}/category-sales-admin-warehouse`,
        {
            showLoading: true,
        },
    )
}

export const getDocumentProductDetail = (documentId: number) => {
    return axiosInstance.get(`document/${documentId}/document-product`, {
        showLoading: true,
    })
}

export const getDocumentInfo = (documentId: number) => {
    return axiosInstance.get(`document/${documentId}/info-document`, {
        showLoading: true,
    })
}

export const getDocumentProductDetailCustomer = (documentId: number) => {
    return axiosInstance.get(`customer/${documentId}/document-product`, {
        showLoading: true,
    })
}

export const updateDocumentDeliveryInfo = (documentId: number, data: any) => {
    return axiosInstance.put(
        `document/${documentId}/update-delivery-info`,
        data,
        {
            showLoading: true,
        },
    )
}

export const updatePaymentMethod = (
    documentId: number,
    paymentMethodId: number,
) => {
    return axiosInstance.put(
        `document/${documentId}/update-payment-method?paymentMethodId=${paymentMethodId}`,
        {},
        {
            showLoading: true,
        },
    )
}

export const getDocumentInfoCustomer = (documentId: number) => {
    return axiosInstance.get(`document/${documentId}/info-document`, {
        showLoading: true,
    })
}

export const cartUpdateCustomer = (cartId: number, customerDetail: any) => {
    return axiosInstance.put(`pick-carts/${cartId}`, customerDetail, {
        showLoading: true,
    })
}

export const cartUpdateBilling = (cartId: number, billing: boolean) => {
    return axiosInstance.put(
        `pick-carts/${cartId}/billing`,
        {billing: billing},
        {showLoading: false},
    )
}

export const deleteCartItem = (cartItemId: number) => {
    return axiosInstance.delete(`pick-cart-items/${cartItemId}`, {
        showLoading: true,
    })
}

export const cartUpdateItemQuantity = (
    cartItemId: number,
    quantity: number,
) => {
    return axiosInstance.put(
        `pick-cart-items/${cartItemId}`,
        {postQuantity: quantity},
        {showLoading: true},
    )
}

export const cartSendToCustomer = (cartId: number) => {
    return axiosInstance.post(
        `pick-carts/${cartId}/send`,
        {expirationTime: 24},
        {showLoading: true},
    )
}

export const cartConfirmSendToCustomer = (cartId: number, data: any) => {
    return axiosInstance.post(
        `pick-carts/authority?pickCartId=${cartId}`,
        {...data, isSendFromMobile: true},
        {showLoading: false},
    )
}

export const deleteAllItemInCart = (cartId: string) => {
    return axiosInstance.delete(`pick-cart-items/${cartId}`, {
        showLoading: true,
    })
}

export const addNote = (
    cartId: number,
    noteData: {cartNoteType: string; note: string},
) => {
    return axiosInstance.post(
        `pick-carts/${cartId}/note`,
        {
            note: noteData.note ?? '',
            cartNoteType: noteData.cartNoteType,
        },
        {showLoading: true},
    )
}

export const cartConfirmSendToCustomerAdminAccept = (
    cartId: number,
    data: any,
) => {
    return axiosInstance.post(
        `pick-carts/authority?pickCartId=${cartId}`,
        data,
        {showLoading: true},
    )
}

export const getNote = (cartId: number, type?: string) => {
    return axiosInstance.get(
        `pick-carts/${cartId}/notes${type ? `?types=${type}` : ''}`,
        {showLoading: true},
    )
}

export const recordSaleRequest = (cartId: number) => {
    return axiosInstance.get(
        `pick-carts/${cartId}/record-sales-request?isSendFromMobile=true`,
        {
            showLoading: true,
        },
    )
}

export const updateQuantityItem = (itemCartId: string, data: any) => {
    return axiosInstance.put(`pick-cart-items/${itemCartId}`, data, {
        showLoading: true,
    })
}
