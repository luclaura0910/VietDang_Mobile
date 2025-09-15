import {removeItemCart} from '@/screens/cart/helper'
import {takeEvery} from 'redux-saga/effects'
import {cartActions} from './index'

function* removeCloudCart({payload}) {
    const {listItemId} = payload || {}
    yield removeItemCart(listItemId)
}

export function* watchCartChange() {
    yield takeEvery(cartActions.removeItems, removeCloudCart)
}
