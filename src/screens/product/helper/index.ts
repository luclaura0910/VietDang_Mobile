import {axiosInstance, CategoryRealm, FastStore, keyFastStore} from '@/core'
import {LIST_KEEP_FILTER} from '../constants'
const KEYS_IGNORE_IF_ZERO = ['priceFrom', 'priceTo', 'minPrice', 'maxPrice']

export const getAllCategory = () => {
    return new Promise<CategoryRealm[]>((resolve) => {
        const array = FastStore.getCacheItem(keyFastStore.listCategory)
        if (array && array.length > 0) {
            resolve(array)
            return
        }
        axiosInstance.get('/category').then(({response}) => {
            if (response.length > 0) {
                FastStore.setCacheItem(keyFastStore.listCategory, response)
                resolve(response)
            }
        })
    })
}

export const suggestPost = (textSearch) => {
    return new Promise((resolve) => {
        axiosInstance
            .get(`/post/suggest?query=${textSearch}`, {showLoading: false})
            .then(({response}) => {
                resolve(response)
            })
    })
}

export const getPostSubPost = (id, page) => {
    return axiosInstance.get(`/api/post/${id}/post-sub-posts`, {
        params: {page, size: 10},
    })
}

export const getPostFromBe = (params: Record<string, any>) => {
    const pathParams = Object.entries(params)
        .filter(([key, value]) => {
            if (value === undefined || value === null) return false

            // Nếu là giá trị rỗng và không nằm trong danh sách cần giữ => loại bỏ
            if (value === '' && !LIST_KEEP_FILTER.includes(key)) return false

            // Nếu là 0 và thuộc danh sách loại bỏ khi bằng 0 => loại bỏ
            if (value === 0 && KEYS_IGNORE_IF_ZERO.includes(key)) return false

            return true
        })
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&')

    const path = `post/search?${pathParams}`
    return axiosInstance.get(path, {showLoading: false})
}

export const getDemoCart = () => {
    return axiosInstance.get('demo-carts')
}

export const createDemoCart = (cartDemo) => {
    return axiosInstance.post('demo-carts', cartDemo)
}

export const addPostToDemoCart = (data: any) => {
    return axiosInstance.post('demo-carts/posts', data)
}

export const getPromotionItemInGroup = (id) => {
    return axiosInstance.get(`/customer/promotions?productId=${id}`, {
        showLoading: false,
    })
}

export const deletePromotion = ({promotionId, cartItemId}) => {
    return axiosInstance.delete(
        `cart-item-promotions?resType=MAIN&promotionId=${promotionId}&cartItemId=${cartItemId}`,
    )
}

export const getDetailPost = (id) => {
    return axiosInstance.get(`post/${id}`)
}

type CartPostApi = {
    postId?: number
    categoryId?: number
    postQuantity?: number
    customerCartPostRequestList?: CartPostApi[]
}

type TransformedItem = {
    cartItem: CartPostApi
    unitPrice: number
    name: string
    isOnlyS1: boolean
    maxQuantity?: number
    totalUnitPrice: number
    image?: string
    postType: string
    displayGroupId?: number
    activePromotions?: any[]
}

export const transformCartData = (data: any): TransformedItem => {
    const SINGLE = 'SINGLE'
    const COMBO = 'COMBO'
    const GROUP = 'GROUP'

    const itemApi: CartPostApi = {}
    let bundle: CartPostApi[] = []

    const postType = data.postType?.code
    const postSubPosts = data.postSubPosts
    const id = data.id
    const category = data.category

    if (postType === SINGLE) {
        postSubPosts?.forEach?.((item: any) => {
            if (item?.isObligatory) {
                const postFirst = item.subPost?.postSubPosts?.[0]
                const bundleLevel2 = postFirst?.subPost?.id
                    ? [{postId: postFirst.subPost.id, postQuantity: 1}]
                    : []

                bundle.push({
                    postId: item?.subPost?.id,
                    postQuantity: item?.subPostQuantity,
                    categoryId: item?.subPost?.category?.id,
                    customerCartPostRequestList: bundleLevel2,
                })
            }
        })
    }

    if (postType === COMBO) {
        postSubPosts?.forEach?.((item: any) => {
            if (item?.subPost?.postType?.code !== 'SUB_OPTION') {
                bundle.push({
                    postId: item?.subPost?.id,
                    postQuantity: item?.subPostQuantity,
                    categoryId: item?.subPost?.category?.id,
                })
            }
        })
    }

    if (postType === GROUP) {
        // Với GROUP, lấy toàn bộ postSubPosts làm bundle con
        const groupSubPosts: CartPostApi[] =
            postSubPosts?.map?.((item: any) => ({
                postId: item?.subPost?.id,
                postQuantity: item?.subPostQuantity,
                categoryId: item?.subPost?.category?.id,
            })) || []

        bundle = [
            {
                postId: id,
                postQuantity: 1,
                categoryId: category?.id,
                customerCartPostRequestList: groupSubPosts,
            },
        ]
    }

    itemApi.postId = id
    itemApi.categoryId = category?.id
    itemApi.customerCartPostRequestList = bundle

    const transformed: TransformedItem = {
        cartItem: itemApi,
        unitPrice: data.unitPrice,
        name: data.name,
        isOnlyS1: postType === SINGLE,
        maxQuantity: undefined,
        totalUnitPrice: data.totalUnitPrice,
        image: data.avatarImage?.url,
        postType: postType,
        displayGroupId: data.displayGroups?.[0]?.id,
        // activePromotions: data.promotions || [],
    }

    return transformed
}
