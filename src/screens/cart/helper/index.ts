import {formatNumber} from '@/common'
import {
    FastStore,
    ManuFacturerRealm,
    axiosInstance,
    i18n,
    keyFastStore,
    saveArrayRealm,
} from '@/core'
import {cartActions} from '@/ducks'
import {CartPostApi, CartUpdateApi} from '@/screens/product/types'
import {IOrder} from '../types'

const PATH_DELETE_ITEM = 'main-cart/products'
const PATH_ADD_POST = 'main-cart/posts'
// const PATH_MAIN_CART = 'display-group'
const PATH_MAIN_CART = 'all-main-cart'
const PATH_ORDER = 'customer/order'
const PATH_MANUFACTURER = 'manufacturer'

export const CONFIG_TABLE_USER = () => ({
    address: i18n.t('payment.address'),
    phoneNumber1: i18n.t('payment.phone'),
    name: i18n.t('payment.nameBuyer'),
})

export const getAllCartFromBE = (callback?: any) => {
    return axiosInstance
        .get(PATH_MAIN_CART, {showLoading: true})
        .then(({response}) => {
            callback?.(response)
            const {cartItems, totalCartItem, id} = response || {}
            const {reduxStore} = require('@/ducks/store')
            reduxStore.dispatch(
                cartActions.fillCartFromBe({
                    cartItems,
                    totalCartItem,
                    cartId: id,
                }),
            )
        })
        .catch(() => {})
}

export const approveCart = (cartId: number, data: any) => {
    return axiosInstance.post(`customer/pick-carts/${cartId}/approve`, data, {
        showLoading: true,
    })
}

export const rejectCart = (cartId: number) => {
    return axiosInstance.post(
        `customer/pick-carts/${cartId}/refuse`,
        {},
        {showLoading: true},
    )
}

export const getManufacturer = () => {
    return axiosInstance
        .get(PATH_MANUFACTURER, {showLoading: false})
        .then(({response}) => {
            if (!response?.length) return
            saveArrayRealm(ManuFacturerRealm.TAG, response)
        })
        .catch(() => {})
}

export const getManufacturerNew = (callback) => {
    axiosInstance
        .get('manufacturer', {showLoading: false})
        .then(({response}) => {
            if (response.length) {
                FastStore.setCacheItem(keyFastStore.listManufacturer, response)
                callback(response)
            }
        })
}

export const addProductToCartCloud = (cartItem: CartPostApi) => {
    return axiosInstance.post(PATH_ADD_POST, cartItem)
}

export const updateCartItemWithValue = (cartItem, value) => {
    return axiosInstance.put(
        PATH_ADD_POST,
        [
            {
                cartItemId: cartItem,
                postQuantity: value,
            },
        ],
        {showLoading: true},
    )
}

export const updateCartItem = (cartItem: CartUpdateApi[]) => {
    return axiosInstance.put(PATH_ADD_POST, cartItem, {showLoading: false})
}

export const updatePostQuantity = (data) => {
    return axiosInstance.put(PATH_ADD_POST, [data], {showLoading: true})
}

export const deletePromotion = (
    promotionId: number = 0,
    cartItemId: number = 0,
) => {
    return axiosInstance.delete(
        `cart-item-promotions?promotionId=${promotionId}&cartItemId=${cartItemId}`,
        {showLoading: true},
    )
}

export const addPromotion = (promotionApi: {
    cartItemId: number
    promotionId: number
}) => {
    return axiosInstance.post('cart-item-promotions?resType=MAIN', promotionApi)
}

export const updatePromotion = (item: {
    cartItemId: number
    promotionGiftRequests: any[]
    promotionId: number
}) => {
    return axiosInstance.put('cart-item-promotions', item, {showLoading: true})
}

export const removeItemCart = (listIdProduct: number[]) => {
    return axiosInstance.delete(PATH_DELETE_ITEM, {
        showLoading: false,
        data: listIdProduct,
    })
}

export const getDataInfoUser = (categoryId?: string) => {
    return new Promise((resolve, reject) => {
        const dataUser = FastStore.getCacheItem(keyFastStore.dataUser)
        if (dataUser) {
            resolve(dataUser)
            return
        }

        axiosInstance
            .get(
                `customer/details${
                    categoryId ? `?categoryId=${categoryId}` : ''
                }`,
            )
            .then(({response}) => {
                if (response) {
                    FastStore.setCacheItem(keyFastStore.dataUser, response)
                    resolve(response)
                }
            })
            .catch(reject)
    })
}

export const getDocumentInfo = (documentId) => {
    const {Authentication} = require('@/core')
    return axiosInstance.get(
        `${Authentication.getPathURL()}document/${documentId}/info-document`,
    )
}

export const orderProduct = ({
    cartItemRequests,
    productType,
    address,
    internalNote,
    addressContract,
    phoneNumber,
    name,
    billing,
}) => {
    const orderAPI: IOrder = {}
    orderAPI.buyerName = name
    orderAPI.buyerPhoneNumber = phoneNumber
    // orderAPI.contractAddress = addressContract
    orderAPI.deliveryAddress = address
    orderAPI.cartItemRequests = cartItemRequests
    orderAPI.internalNote = internalNote
    orderAPI.billing = billing
    orderAPI.isSendFromMobile = true
    return axiosInstance.post(
        `${PATH_ORDER}?productType=${productType}`,
        orderAPI,
    )
}

export const getTotalSubOptions = (subCartItems: any[]) => {
    let total = 0
    subCartItems?.forEach?.((item) => {
        total += item.subCartItems.reduce(
            (a, b) =>
                (a += formatNumber(b.unitPrice) * formatNumber(b.postQuantity)),
            0,
        )
    })
    return total
}

export const getListCustomCart = (type, page) => {
    return axiosInstance.get(
        `customer/pick-carts?pickCartStatus=${type}&page=${page}`,
    )
}
export const getListSuggestCart = () => {
    return axiosInstance.get(`customer/suggest-carts`)
}
export const getListDemoCart = (params?: any) => {
    return axiosInstance.get(`demo-carts`, {params})
}

export const getCustomCartDetail = (cartId) => {
    return axiosInstance.get(`customer/pick-carts/${cartId}`)
}

export const getAllPaymentMethod = () => {
    return axiosInstance.get(`payment`)
}
