import Realm from 'realm'
import {CategoryRealm} from './CategoryRealm'
import {
    AvatarImageRealm,
    CountryRealm,
    ManuFacturerRealm,
    PostGift,
    PostType,
    ProductType,
    SellUnit,
} from './common'

class ProductRealm extends Realm.Object {
    id!: number
    code?: string
    name?: string
    country?: CountryRealm
    manufacturer?: ManuFacturerRealm
    unitPrice!: number
    avatarImage?: AvatarImageRealm
    category?: CategoryRealm
    productType?: ProductType
    postType?: PostType
    expirationDate?: string
    sellUnit?: SellUnit
    postPrice?: number
    minPostPrice?: number
    maxPostPrice?: number
    minUnitPrice?: number
    maxUnitPrice?: number
    totalPostPrice?: number
    totalUnitPrice?: number
    subPostCount?: string
    postQuantity?: number
    totalAmount?: number
    postGift?: PostGift
    watched?: boolean
    timeWatched?: number

    static readonly TAG = 'ProductRealm'

    static schema: Realm.ObjectSchema = {
        name: ProductRealm.TAG,
        primaryKey: 'id',
        properties: {
            id: 'int',
            code: {type: 'string', optional: true, default: ''},
            name: {type: 'string', optional: true, default: ''},
            country: {
                type: 'object',
                objectType: CountryRealm.TAG,
                optional: true,
                default: {},
            },
            manufacturer: {
                type: 'object',
                objectType: ManuFacturerRealm.TAG,
                optional: true,
                default: {},
            },
            unitPrice: {type: 'int', optional: true, default: 0},
            avatarImage: {
                type: 'object',
                objectType: AvatarImageRealm.TAG,
                optional: true,
                default: {},
            },
            category: {
                type: 'object',
                objectType: CategoryRealm.TAG,
                optional: true,
                default: {},
            },
            productType: {
                type: 'object',
                objectType: ProductType.TAG,
                optional: true,
                default: {},
            },
            postType: {
                type: 'object',
                objectType: PostType.TAG,
                optional: true,
                default: {},
            },
            expirationDate: {type: 'string', optional: true, default: ''},
            sellUnit: {
                type: 'object',
                objectType: SellUnit.TAG,
                optional: true,
                default: {},
            },
            postPrice: {type: 'int', optional: true, default: 0},
            minPostPrice: {type: 'int', optional: true, default: 0},
            maxPostPrice: {type: 'int', optional: true, default: 0},
            minUnitPrice: {type: 'int', optional: true, default: 0},
            maxUnitPrice: {type: 'int', optional: true, default: 0},
            totalPostPrice: {type: 'int', optional: true, default: 0},
            totalUnitPrice: {type: 'int', optional: true, default: 0},
            subPostCount: {type: 'int', optional: true, default: 0},
            postQuantity: {type: 'int', optional: true, default: 0},
            totalAmount: {type: 'int', optional: true, default: 0},
            postGift: {
                type: 'object',
                objectType: PostGift.TAG,
                optional: true,
                default: {},
            },
            watched: {type: 'bool', optional: true, default: false},
            timeWatched: {type: 'int', optional: true, default: 0},
        },
    }
}

export {ProductRealm}
