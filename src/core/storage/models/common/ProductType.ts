/* eslint-disable no-unused-vars */
import Realm from 'realm'

enum ProductTypeCode {
    HAS_UNIT_PRICE = 'HAS_UNIT_PRICE',
    NO_UNIT_PRICE = 'NO_UNIT_PRICE',
}

enum CartTypeCode {
    MAIN_CART = 'MAIN_CART',
    SAMPLE_CART = 'SAMPLE_CART',
    CUSTOM_CART = 'CUSTOM_CART',
}

enum OrderListTypeCode {
    PROCESSING = 'PROCESSING',
    HISTORY = 'HISTORY',
    PRICE_ASKING = 'PRICE_ASKING',
    CONTRACT = 'CONTRACT',
    ALL = 'ALL',
}

enum OrderListSaleTypeCode {
    PRICE_ASKING = 'PRICE_ASKING',
    LISTED = 'LISTED',
}

enum CustomCartTypeCode {
    CHO_KH_XAC_NHAN = 'CHO_KH_XAC_NHAN',
    KH_XAC_NHAN = 'KH_XAC_NHAN',
    KH_KHONG_XAC_NHAN = 'KH_KHONG_XAC_NHAN',
    HET_HAN = 'HET_HAN',
    GOI_Y_CUA_BAN = 'GOI_Y_CUA_BAN',
    CUA_TOI = 'CUA_TOI',
    GIO_HANG_NHAP = 'GIO_HANG_NHAP',
}

enum SalePickCartStatusCode {
    CHO_GUI_KH = 'CHO_GUI_KH',
    CHO_KH_XAC_NHAN = 'CHO_KH_XAC_NHAN',
    KH_XAC_NHAN = 'KH_XAC_NHAN',
    KH_KHONG_XAC_NHAN = 'KH_KHONG_XAC_NHAN',
    HET_HAN = 'HET_HAN',
}

class ProductType extends Realm.Object {
    id?: number
    name?: keyof typeof ProductTypeCode
    code?: keyof typeof ProductTypeCode

    static readonly TAG = 'ProductType'

    static schema: Realm.ObjectSchema = {
        name: ProductType.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'string?',
        },
    }
}

export {
    ProductType,
    ProductTypeCode,
    CartTypeCode,
    CustomCartTypeCode,
    OrderListTypeCode,
    OrderListSaleTypeCode,
    SalePickCartStatusCode,
}
