import {WidthScreen} from '@/common'
import {PostTypeCode, SubOptionTypeCode, i18n} from '@/core'
import {Checkbox, Radio} from 'native-base'
import ComboSubPost from '../components/ComboSubPost'
import GroupSubPost from '../components/GroupSubPost'
import ComboSubPostModalCart from '../components/ComboSubPostModalCart'

export const PAGE_HEIGHT = WidthScreen * 0.6

export const MAX_QUANTITY = 99

export const LIST_FILTER = ['ProductType', 'PostType']
export const LIST_FILTER_DRAWER = [
    'ProductType',
    'PostType',
    'PriceRange',
    'ManuFacturer',
]

export const LIST_KEEP_FILTER = ['page']

export const PAGE_SIZE = 20

export const PAGE_NUMBER = 0

export const INIT_FILTER = {
    q: '',
    priceFrom: 0,
    priceTo: 0,
    postType: '',
    page: PAGE_NUMBER,
    size: PAGE_SIZE,
    productTypeIds: '',
    manufacturer: '',
    sort: '',
    minPrice: 0,
    maxPrice: 0,
    isOnlyPromotion: '',
}

export const INIT_FILTER_SIMILAR_PRODUCT = {
    page: PAGE_NUMBER,
    size: 20,
    orderBySoldQuantity: 'desc',
}

export const SUB_POST_CONFIG = {
    [PostTypeCode.GROUP]: GroupSubPost,
    [PostTypeCode.COMBO]: ComboSubPost,
}

export const SUB_POST_CONFIG_MODAL = {
    [PostTypeCode.GROUP]: GroupSubPost,
    [PostTypeCode.COMBO]: ComboSubPostModalCart,
}

export const CONFIG_DETAIL = {
    'productDetail.code': i18n.t('product.code'),
    'manufacturer.name': i18n.t('product.manufacturer'),
    'country.name': i18n.t('product.madeBy'),
    'sellUnit.name': i18n.t('product.sellUnit'),
}

export const CONFIG_COMP = {
    [SubOptionTypeCode.COMBOBOX]: Checkbox,
    [SubOptionTypeCode.RADIOBOX]: Radio,
}
