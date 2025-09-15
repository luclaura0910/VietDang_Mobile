import {
    AvatarImageRealm,
    PostType,
    ProductTypeCode,
    PromotionType,
} from '@/core'
import {ViewStyle} from 'react-native'

export interface IBottomSubPost {
    subPost?: any
    isEdit?: boolean
    postQuantity?: number
    onChangeQuantity?: (_cartItemId: string, _value: number) => void
}

export interface ISubPost {
    cartItemId?: number
    imageUrl?: any
    name?: string
    unitPrice?: number
    postQuantity?: number
    isPostQuanEditable?: boolean
    maxQuantity?: number
    onChangeQuantity?: any
}

export interface IListCategoryProps {
    keyName: string
    onPress?: any
}

export interface ISummaryTotalProps {
    style?: ViewStyle
    titleButton?: string
    isSelectAll?: boolean
    totalAmount?: number
    showTotalAmount?: boolean
    disabled?: boolean
    onPress?: () => void
    onPressSelectedAll?: any
    totalCartItem?: number
    setCheck?(value?: boolean): void
    check?: boolean
}

export interface IStepConfirmProps {
    style?: ViewStyle
    [key: string]: any
}

export interface ICartItemProps {
    cartItem?: ICartItem
    onChangeCheck?: (_value: any) => void
    onChangeQuantity?: (_value: any) => void
    onDelete?: (_cartItemId: any, _productTypeCode: any) => void
    onPressPromotion?: (_cartItem: any) => void
}

export interface ICartItem {
    name?: string
    unitPrice?: number
    unitPricePromotion?: number
    postQuantity?: number
    postType?: PostType
    productTypeCode?: ProductTypeCode
    cartItemId?: number
    maxQuantity?: number
    isSelected?: boolean
    postAvatarImage?: AvatarImageRealm
    isPostQuanEditable?: boolean
    subCartItems?: ICartItem[]
    allPromotions?: IPromotion[]
    validPromotions?: any[]
    totalQuantityCartItemCartItemContract?: number
    cartItemContracts?: any[]
}

export interface IPromotion {
    id: number
    promotionCampaignId: number
    title: string
    startDate: Date
    expirationDate: Date
    isActive: boolean
    promotionStatus: string
    promotionTypeId: number
    promotionType: PromotionType
    postIds?: any
    postQuantityCondition: number
    postUnitConditionId: number
    newPostPrice?: any
    postDiscount: number
    operationTypeId?: any
    priorityNumber?: any
    promotionGifts: IPromotionGift[]
    roundingTypeId: number
    active: boolean
}

export interface IPromotionGift {
    id: number
    giftId: number
    giftQuantity: number
    giftPrice: number
    giftDiscount?: any
    giftUnitId: number
    giftName: string
    giftAvatarUrl: string
}

export interface IGiftInfo {
    id: number
    name: string
    postType: PostType
    subGiftInfos: ISubGiftInfo[]
    avatarImageUrl: string
    unitPrice?: any
    isChosenGift: boolean
    chosenQuantity?: any
}

export interface ISubGiftInfo {
    subPost: SubPost
    subPostQuantity: number
}

export interface SubPost {
    id: number
    name: string
    postType: PostType
    subGiftInfos: any[]
    avatarImageUrl: string
    unitPrice: number
    isChosenGift: boolean
    chosenQuantity?: any
}

export interface ICardView {
    children?: any
    title?: string
    onPressEdit?: any
}

export interface IOrder {
    buyerPhoneNumber?: string
    cartItemRequests?: CartItemRequest[]
    contractAddress?: string
    deliveryAddress?: string
    internalNote?: string
    buyerName?: string
    productType?: string
    billing?: boolean
    isSendFromMobile?: boolean
}

export interface CartItemRequest {
    cartItemId: number
    subOrderCartItemRequest: CartItemRequest[]
}

export interface ICustomerDetails {
    username?: string
    status?: string
    code?: string
    name?: string
    type?: string
    phoneNumber1?: string
    phoneNumber2?: any
    address?: string
    addressContract?: string
    taxCode?: any
    accountId?: number
    customerId?: number
    createDay?: Date
    createBy?: string
    saleId?: any
    saleCode?: any
    saleName?: any
    saleAdminId?: any
    saleAdminCode?: any
    saleAdminName?: any
    paymentMethod?: IPaymentMethod
    exchangeRate?: IExchangeRate
    warehouse?: IWarehouse
    cartId?: number
}

export interface IPaymentMethod {
    id?: number
    code?: number
    name?: string
    extraDays?: number
}

export interface IExchangeRate {
    id?: number
    code?: string
    rateDate?: Date
    rate?: number
}

export interface IWarehouse {
    id?: number
    name?: string
    code?: string
}
