import {PayloadAction, createSlice} from '@reduxjs/toolkit'
import {cartActions} from '../Cart/reducer'

const INITIAL_STATE = {
    listItem: [] as any[],
}

const CartCheckoutReducer = createSlice({
    name: 'cartCheckout',
    initialState: INITIAL_STATE,
    reducers: {
        updateItemCheckout: {
            reducer: (
                state,
                action: PayloadAction<{listItem: any[]; isSelected: boolean}>,
            ) => {
                const {listItem, isSelected} = action.payload
                listItem?.forEach?.((element: any) => {
                    const {cartItemId} = element || {}

                    const filter = () => {
                        state.listItem = state.listItem.filter(
                            (item) => item.cartItemId !== cartItemId,
                        )
                    }

                    if (isSelected) {
                        filter()
                        state.listItem.push(element)
                    } else filter()
                })
            },
            prepare: (item: any, isSelected: boolean) => {
                if (Array.isArray(item))
                    return {payload: {listItem: item, isSelected}}
                return {payload: {listItem: [item], isSelected}}
            },
        },
        clearCheckOut: () => INITIAL_STATE,
    },
    extraReducers: (builder) => {
        builder.addCase(cartActions.removeItems, (state, action) => {
            state.listItem = state.listItem.filter((item) => {
                return !action.payload.listItemId?.includes?.(item?.cartItemId)
            })
        })
    },
})

const {actions: cartCheckoutAction} = CartCheckoutReducer

export {CartCheckoutReducer, cartCheckoutAction}
