import {createSelector} from '@reduxjs/toolkit'
import {GlobalState} from '../reducers'
import {ProductTypeCode} from '@/core'

export const selectSaleDraftOrder = (state: GlobalState) => state.saleDraftOrder
export const selectSaleDraftOrderCarts = (state: GlobalState) =>
    state.saleDraftOrder.carts
export const selectOrderSubItem = (state: GlobalState) =>
    state.saleDraftOrder.orderSubItem
