import {ProductTypeCode} from '@/core'
import type {PayloadAction} from '@reduxjs/toolkit'
import {createSlice} from '@reduxjs/toolkit'

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode
const CHECKOUT = 'CHECKOUT'
const TEMP_CHECKOUT = 'TEMP_CHECKOUT'

const INITIAL_STATE = {
    [HAS_UNIT_PRICE]: [] as any[],
    [NO_UNIT_PRICE]: [] as any[],
    [CHECKOUT]: [] as any[],
    [TEMP_CHECKOUT]: [] as any[],
    totalAmount: 0,
    cartId: 0,
    totalCartItem: 0,
}

const CartReducer = createSlice({
    name: 'cart',
    initialState: INITIAL_STATE,
    reducers: {
        fillCartFromBe: (state, action) => {
            const {cartItems, totalCartItem, cartId} = action.payload

            // For items with unit price
            state[HAS_UNIT_PRICE] =
                cartItems
                    .filter(
                        (item) =>
                            item.productTypeCode === HAS_UNIT_PRICE &&
                            item.postQuantity > 0,
                    )
                    .map((newItem) => {
                        // Find existing item to get its isSelected value
                        const existingItem = state[HAS_UNIT_PRICE].find(
                            (oldItem) =>
                                oldItem.cartItemId === newItem.cartItemId,
                        )
                        return {
                            ...newItem,
                            isSelected: existingItem
                                ? existingItem.isSelected
                                : false,
                        }
                    }) || []

            // For items without unit price
            state[NO_UNIT_PRICE] =
                cartItems
                    .filter(
                        (item) =>
                            item.productTypeCode === NO_UNIT_PRICE &&
                            item.postQuantity > 0,
                    )
                    .map((newItem) => {
                        // Find existing item to get its isSelected value
                        const existingItem = state[NO_UNIT_PRICE].find(
                            (oldItem) =>
                                oldItem.cartItemId === newItem.cartItemId,
                        )
                        return {
                            ...newItem,
                            isSelected: existingItem
                                ? existingItem.isSelected
                                : false,
                        }
                    }) || []

            state.cartId = cartId
            state.totalCartItem = totalCartItem
        },
        addToCheckout: (state, action) => {
            const {listSelected, totalAmount} = action.payload
            state[CHECKOUT] = listSelected
            state.totalAmount = totalAmount
        },
        removeItems: (
            state,
            {payload}: PayloadAction<{listItemId: number[]}>,
        ) => {
            const {listItemId} = payload || {}
            state[HAS_UNIT_PRICE] = state[HAS_UNIT_PRICE].filter((item) => {
                return !listItemId?.includes?.(item?.cartItemId)
            })
            state[NO_UNIT_PRICE] = state[NO_UNIT_PRICE].filter((item) => {
                return !listItemId?.includes?.(item?.cartItemId)
            })
            state.totalCartItem = state.totalCartItem - listItemId?.length
        },
        updateTotal: (state, action) => {
            state.totalCartItem = action.payload
        },
        updateHasUnitPriceItems: (state, action) => {
            state[HAS_UNIT_PRICE] = action.payload
        },
        updateNoUnitPriceItems: (state, action) => {
            state[NO_UNIT_PRICE] = action.payload
        },
        clearCart: () => INITIAL_STATE,
    },
})

const {actions: cartActions} = CartReducer

export {CartReducer, cartActions}
