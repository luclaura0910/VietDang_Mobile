import {createSelector} from '@reduxjs/toolkit'
import {GlobalState} from '../reducers'

const selectCartCheckout = (state: GlobalState) => state.cartCheckout

export const selectCartCheckoutListItem = createSelector(
    selectCartCheckout,
    (cartCheckout) => {
        const {listItem} = cartCheckout || {}
        return {
            listItemSelected: listItem,
            totalAmount: listItem.reduce((total, item) => {
                const {amount, postQuantity, sumAmountSubPost} = item
                return (total += amount * postQuantity + sumAmountSubPost)
            }, 0),
        }
    },
)
