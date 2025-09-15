import {CartUpdateApi} from '@/screens/product/types'
import {cloneDeep, debounce, set} from 'lodash'
import {useCallback, useEffect, useRef, useState} from 'react'
import {getAllCartFromBE, updateCartItem} from '../helper'
import {useDataCart} from './useDataCart'
import {showToast} from '@/common'
import {useTranslation} from '@/core'

export const usePaymentConfirm = ({productTypeName, categoryName}) => {
    const {listCart} = useDataCart(productTypeName)
    const listCartRef = useRef<any[]>([])
    const [renderNum, setRender] = useState(0)
    const {t} = useTranslation()

    useEffect(() => {
        const listSelected = listCartRef.current?.reduce?.((a, b) => {
            if (b.isSelected) a.push(b.cartItemId)
            return a
        }, [])
        listCartRef.current = listCart.filter(
            (item) => item.categoryName === categoryName,
        )

        listCartRef.current = cloneDeep(listCartRef.current)?.map?.((item) => {
            const isSelected = listSelected?.includes?.(item.cartItemId)
            if (isSelected) set(item, 'isSelected', true)
            return item
        })
        reRender()
    }, [listCart])

    const updateCloud = (cartItemId, postQuantity) => {
        const cartUpdate: CartUpdateApi = {}
        cartUpdate.cartItemId = cartItemId
        cartUpdate.postQuantity = postQuantity
        updateCartItem([cartUpdate])
            .then(getAllCartFromBE)
            .catch(({error_message}) =>
                showToast({
                    status: 'error',
                    description: error_message || t('errNetwork'),
                }),
            )
    }

    const updateCartCloud = useCallback(debounce(updateCloud, 500), [])

    const reRender = () => setRender((prev) => ++prev)

    const checkUserHavePromotion = (listSelected: any[]) => {
        return listSelected.reduce((prev, curr) => {
            const {validPromotions, allPromotions, postQuantity, name} =
                curr || {}
            if (!!validPromotions?.length || !allPromotions?.length) {
                return prev
            }
            const listPostQuantityCondition = allPromotions?.map?.(
                (item) => item.postQuantityCondition,
            )
            const minPostQuantity = Math.min(...listPostQuantityCondition)
            if (postQuantity >= minPostQuantity) prev.push(name)
            return prev
        }, [])
    }

    return {
        listCartRef,
        reRender,
        renderNum,
        updateCartCloud,
        checkUserHavePromotion,
    }
}
