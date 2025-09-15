import {formatCurrency, showToast, TaskQueue} from '@/common'
import {PostTypeCode, useTranslation} from '@/core'
import * as CartHelper from '@/screens/cart/helper'
import {cloneDeep, debounce, set} from 'lodash'
import {useCallback, useMemo, useRef, useState} from 'react'
import {CartPostApi, CartUpdateApi} from '../types'

const useProductConfirm = (detailProduct) => {
    const {
        unitPrice,
        cartItem,
        postQuantity,
        typeScreen,
        postType,
        isOnlyS1,
        promotionSelected,
    } = detailProduct || {}
    const [quantity, setQuantity] = useState(postQuantity || 1)

    const rootSelected = useRef<any>(
        promotionSelected?.map?.((item) => item?.id) || [],
    )

    const {t} = useTranslation()

    const isUpdate = useMemo(() => typeScreen === 'update', [])

    const refPromotion = useRef<any>(null)

    const onChangeQuantity = (value) => setQuantity(value)

    const debounceSetQuantity = useCallback(debounce(onChangeQuantity, 500), [])

    const addProductToCart = (cartItemNew: any) => {
        return new Promise((resolve, reject) => {
            const cartItemApi = cloneDeep(cartItemNew) as CartPostApi
            cartItemApi.postQuantity = quantity
            if (postType === PostTypeCode.GROUP) {
                set(
                    cartItemApi,
                    'customerCartPostRequestList.[0].postQuantity',
                    quantity,
                )
            }
            const {promotionIds, promotionGiftRequests} =
                refPromotion.current?.getPromotionApi?.() || {}

            if (promotionGiftRequests?.find?.((item) => !item.isSuccess)) {
                const description = t('product.errorGift')
                return reject({error_message: description})
            }

            if (isOnlyS1) {
                cartItemApi.promotionIds = promotionIds || []
            } else if (
                cartItemApi?.customerCartPostRequestList?.length &&
                promotionIds
            ) {
                set(
                    cartItemApi,
                    'customerCartPostRequestList.[0].promotionIds',
                    promotionIds,
                )
            }
            CartHelper.addProductToCartCloud(cartItemApi)
                .then(({response}) => resolve(response))
                .catch(reject)
        })
    }

    const updateCart = () => {
        const cartItemApi = cloneDeep(cartItem) as CartUpdateApi

        const task = new TaskQueue({concurrentTask: 1})

        task.addTask(() => {
            if (promotionId) {
                return new Promise((resolve, reject) => {
                    CartHelper.updatePromotion({
                        cartItemId: cartItemApi.cartItemId || 0,
                        promotionGiftRequests,
                        promotionId,
                    })
                        .then(resolve)
                        .catch((error) => {
                            showToast({
                                description:
                                    error.error_message || 'Có lỗi xảy ra',
                                status: 'error',
                            })
                        })
                })
            }
        })

        const {isSuccess = true, errorMessage = ''} =
            refPromotion.current?.getIsSuccessPromotion?.() || {}

        if (!isSuccess) return Promise.reject({error_message: errorMessage})

        const {promotionIds, promotionGiftRequests, promotionId} =
            refPromotion.current?.getPromotionApi?.() || {}

        if (promotionGiftRequests?.find?.((item) => item && !item.isSuccess)) {
            return Promise.reject({
                error_message: t('product.errorGift'),
            })
        }

        // const listDelete =
        //     rootSelected.current?.filter?.(
        //         (item) => !promotionIds.includes(item),
        //     ) || []

        // listDelete?.forEach?.((item) =>
        //     task.addTask(() => {
        //         return new Promise((resolve) => {
        //             CartHelper.deletePromotion(item, cartItemApi.cartItemId)
        //                 .then(resolve)
        //                 .catch(resolve)
        //         })
        //     }),
        // )

        // const listAdd = promotionIds?.filter?.(
        //     (item) => !rootSelected.current.includes(item),
        // )

        // listAdd?.forEach?.((item) => {
        //     task.addTask(() => {
        //         return new Promise((resolve) => {
        //             CartHelper.addPromotion({
        //                 cartItemId: cartItemApi.cartItemId || 0,
        //                 promotionId: item,
        //             })
        //                 .then(resolve)
        //                 .catch(resolve)
        //         })
        //     })
        // })

        // if (postQuantity !== quantity) {
        //     cartItemApi.postQuantity = quantity
        //     task.addTask(() => {
        //         return new Promise((resolve) => {
        //             CartHelper.updateCartItem([cartItemApi])
        //                 .then(resolve)
        //                 .catch(resolve)
        //         })
        //     })
        // }
        return new Promise((resolve) => {
            task.start(() => resolve(true))
        })
    }

    return {
        ...detailProduct,
        quantity,
        debounceSetQuantity,
        amountDisplay: unitPrice
            ? formatCurrency(unitPrice)
            : t('payment.waitPriceReport'),
        refPromotion,
        addProductToCart,
        isUpdate,
        updateCart,
    }
}

export default useProductConfirm
