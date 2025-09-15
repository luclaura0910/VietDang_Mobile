import {INavigatorProps} from '@/types'
import {INIT_FILTER} from '../constants'
import {ProductRealm} from '@/core'

export interface PromotionGiftRequests {
    giftId?: number
    giftQuantity?: number
    promotionGiftRequests?: PromotionGiftRequests[]
    isSuccess?: boolean
}

export interface CartPostApi {
    postId?: number
    postQuantity?: number
    categoryId?: number
    customerCartPostRequestList?: CartPostApi[]
    promotionIds?: number
    promotionGiftRequests?: PromotionGiftRequests[]
}

export interface ProductDetailProps extends INavigatorProps {
    params: {productItem?: ProductRealm; displayGroupId?: number}
}

export interface CartUpdateApi {
    cartItemId?: number
    postQuantity?: number
    promotionIds?: number
    promotionGiftRequests?: PromotionGiftRequests[]
    contractProductId?: number
    customerCartPostRequestList?: CartPostApi[]
}

export interface IFilterComp {
    setFilter?: any
    filterValue?: typeof INIT_FILTER
}

export interface IPromotionComponent {
    style?: any
    canEdit?: boolean
    unitPricePromotions?: any[]
    unitPrice?: number
    listPromotions?: any[]
    quantity?: number
    promotionSelected?: any
    maxPrice?: number
    [key: string]: any
    extraData?: any
}
