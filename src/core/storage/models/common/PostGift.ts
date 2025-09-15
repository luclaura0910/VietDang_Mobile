import Realm from 'realm'

class PostGift extends Realm.Object {
    maxDiscount?: any
    maxGiftNumber?: number
    postQuantityCondition?: number
    unitPricePromotion?: any
    minPostPricePromotion?: any
    maxPostPricePromotion?: any
    minUnitPricePromotion?: any
    maxUnitPricePromotion?: any
    totalPostPricePromotion?: any
    totalUnitPricePromotion?: any
    discountText?: any
    giftText?: string
    discountCount?: number

    static readonly TAG = 'PostGift'

    static schema: Realm.ObjectSchema = {
        name: PostGift.TAG,
        embedded: true,
        properties: {
            maxDiscount: {type: 'int', optional: true, default: 0},
            maxGiftNumber: {type: 'int', optional: true, default: 0},
            postQuantityCondition: {type: 'int', optional: true, default: 0},
            unitPricePromotion: {type: 'int', optional: true, default: 0},
            minPostPricePromotion: {type: 'int', optional: true, default: 0},
            maxPostPricePromotion: {type: 'int', optional: true, default: 0},
            minUnitPricePromotion: {type: 'int', optional: true, default: 0},
            maxUnitPricePromotion: {type: 'int', optional: true, default: 0},
            totalPostPricePromotion: {type: 'int', optional: true, default: 0},
            totalUnitPricePromotion: {type: 'int', optional: true, default: 0},
            discountText: {type: 'string', optional: true, default: 0},
            giftText: {type: 'string', optional: true, default: 0},
            discountCount: {type: 'int', optional: true, default: 0},
        },
    }
}

export {PostGift}
