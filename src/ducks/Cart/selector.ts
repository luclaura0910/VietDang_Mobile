import {createSelector} from '@reduxjs/toolkit';
import {GlobalState} from '../reducers';
import {ProductTypeCode} from '@/core';

export const selectCart = (state: GlobalState) => state.cart;

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode;

export const selectTotalCart = createSelector(selectCart, (value) => ({
    [HAS_UNIT_PRICE]: value?.HAS_UNIT_PRICE?.length || 0,
    [NO_UNIT_PRICE]: value?.NO_UNIT_PRICE?.length || 0,
}));

export const selectDataCart = createSelector(selectCart, (value) => ({
    listCartHavePrice: value?.HAS_UNIT_PRICE || [],
    listCartNoPrice: value?.NO_UNIT_PRICE || [],
}));

export const selectorQuantity = createSelector(
    selectCart,
    (value) => value?.totalCartItem || 0,
);

export const selectorHaveUnit = createSelector(
    selectCart,
    (value) => value?.HAS_UNIT_PRICE || [],
);

export const selectorNoUnit = createSelector(
    selectCart,
    (value) => value?.NO_UNIT_PRICE || [],
);

export const selectorCheckout = createSelector(
    selectCart,
    (value) =>
        ({
            listCheckout: value?.CHECKOUT,
            totalAmount: value?.totalAmount,
        } || {}),
);

export const selectorTempCart = createSelector(selectCart, (value) => {
    const listTemp = value?.TEMP_CHECKOUT || [];
    const totalAmount = listTemp?.reduce?.((acc, item) => {
        return (
            acc +
            (item.amount + item.sumAmountSubPost) * (item.postQuantity || 1)
        );
    }, 0);
    return {listTemp, totalAmount};
});

export const selectCartId = createSelector(selectCart, (state) => state.cartId);
