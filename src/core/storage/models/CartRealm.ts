import Realm from 'realm'
import {CategoryRealm} from './CategoryRealm'
import {
    AvatarImageRealm,
    CountryRealm,
    ManuFacturerRealm,
    PostType,
    ProductType,
    SellUnit,
} from './common'

class CartRealm extends Realm.Object {
    id!: number
    code!: string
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
    quantity!: number
    totalAmount!: number

    static readonly TAG = 'CartRealm'

    static schema: Realm.ObjectSchema = {
        name: CartRealm.TAG,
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
            subPostCount: {type: 'string', optional: true, default: ''},
            quantity: {type: 'int', optional: true, default: 0},
            totalAmount: {type: 'int', optional: true, default: 0},
        },
    }
}

export {CartRealm}
