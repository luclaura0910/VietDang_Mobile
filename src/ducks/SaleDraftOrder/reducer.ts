import {ProductTypeCode} from '@/core'
import type {PayloadAction} from '@reduxjs/toolkit'
import {createSlice} from '@reduxjs/toolkit'

const INITIAL_STATE = {
    customer: {
        name: null,
        customerId: null,
        deliveryAddress: null,
        deliveryPhoneNumber: null,
        productType: null,
        address: null,
        phoneNumber: null,
        shippingAddressList: [],
    },
    paymentData: {
        paymentMethod: {
            created: null,
            lastModified: null,
            createdBy: null,
            lastModifiedBy: null,
            id: 69,
            code: 4,
            name: 'Công nợ 30 ngày',
            extra_days: 0,
        },
        note1: null,
        note2: null,
        note3: null,
    },
    orderSubItem: [],
    cartId: null,
    carts: [],
    flagReload: false,
}

const SaleDraftOrderReducer = createSlice({
    name: 'saleDraftOrder',
    initialState: INITIAL_STATE,
    reducers: {
        addToCart: (state, action: PayloadAction<any>) => {
            state.carts = [...state.carts, action.payload]
        },
        removeFromCart: (state, action: PayloadAction<string | number>) => {
            state.carts = state.carts.filter(
                (cart) => cart.postId !== action.payload,
            )
        },
        removeFromCartByCartItemId: (
            state,
            action: PayloadAction<string | number>,
        ) => {
            console.log('DSADSADSADASD', state.carts, action.payload)
            state.carts = state.carts.filter(
                (cart) => cart.cartItemId !== action.payload,
            )
        },
        updateCart: (state, action: PayloadAction<any>) => {
            console.log('action.payload', action.payload)
            const index = state.carts.findIndex(
                (cart) => cart.postId == action.payload.postId,
            )
            if (index !== -1) {
                state.carts[index] = action.payload
            } else {
                const newCart = [...state.carts, action.payload]
                state.carts = newCart
            }
        },
        updateCarts: (state, action: PayloadAction<any>) => {
            state.carts = action.payload
        },
        updateCustomer: (state, action: PayloadAction<any>) => {
            state.customer = {...state.customer, ...action.payload}
        },
        resetCart: (state) => {
            return INITIAL_STATE
        },
        updateCartId: (state, action: PayloadAction<string>) => {
            state.cartId = action.payload
        },
        updateOrderSubitem: (state, action: PayloadAction<any>) => {
            state.orderSubItem = action.payload
        },
        removeSubItem: (state, action: PayloadAction<any>) => {
            const newOrderSubItem = [...state.orderSubItem].filter((value) => {
                return value != action.payload
            })
            state.orderSubItem = newOrderSubItem
        },
        addSubItem: (state, action: PayloadAction<any>) => {
            if (!state.orderSubItem.includes(action.payload)) {
                state.orderSubItem = [...state.orderSubItem, action.payload]
            }
        },
        removeSubItems: (state, action: PayloadAction<string[]>) => {
            const newOrderSubItem = [...state.orderSubItem].filter((value) => {
                return !action.payload.includes(value)
            })
            state.orderSubItem = newOrderSubItem
        },
        updatePaymentData: (state, action: PayloadAction<any>) => {
            state.paymentData = {...state.paymentData, ...action.payload}
        },
        setFlagReload: (state) => {
            console.log('state.flagReload')
            state.flagReload = !state.flagReload
        },
        updatePromotion: (state, action: PayloadAction<any>) => {
            const arrRef = action.payload.arrRef || []
            state.carts = state.carts.map((cart) => {
                if (cart.postId === action.payload.postId) {
                    // Create a map for O(1) lookup of promotion index in arrRef
                    const promotionOrder = new Map(
                        arrRef.map((id: string, index: number) => [id, index]),
                    )
                    const newCart = {...cart, ...action.payload}
                    // Sort promotionRequests based on arrRef order
                    const sortedPromotionRequests = [
                        ...(newCart.promotionRequests || []),
                    ].sort((a, b) => {
                        const indexA =
                            promotionOrder.get(a.promotionId) ??
                            Number.MAX_SAFE_INTEGER
                        const indexB =
                            promotionOrder.get(b.promotionId) ??
                            Number.MAX_SAFE_INTEGER
                        return indexA - indexB
                    })

                    return {
                        ...newCart,
                        promotionRequests: sortedPromotionRequests,
                    }
                }
                return cart
            })
        },
    },
})

const {actions: saleDraftOrderActions} = SaleDraftOrderReducer

export {SaleDraftOrderReducer, saleDraftOrderActions}
