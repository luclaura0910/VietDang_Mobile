import {dismissAll, showToast, startFeature} from '@/common'
import {sampleCartActions, selectCartCheckoutListItem} from '@/ducks'
import {getDemoCart} from '@/screens/product/helper'
import {debounce} from 'lodash'
import {useCallback, useLayoutEffect, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {
    changQuantityItemSampleCart,
    deleteSampleCart,
    getDetailSampleCart,
    getDetailSuggestCart,
    mergeSuggestCartToMainCart,
} from '../helpers'

export const useSampleCartDetail = ({params}) => {
    const dispatch = useDispatch()

    const {totalAmount} = useSelector(selectCartCheckoutListItem)

    const {cartSample = {}, isMy = false} = params || {}
    const [data, setDataRoot] = useState<any>({
        cartItems: [],
    })
    const {cartItems} = data

    const setData = useCallback(
        (props) => setDataRoot((prev) => ({...prev, ...props})),
        [],
    )

    const getDataBe = () => {
        const action = isMy ? getDetailSampleCart : getDetailSuggestCart
        action(cartSample.id)
            .then(({response}: any) => {
                const {cartItems: list} = response || {}
                !!list.length && setData({cartItems: list})
            })
            .catch(() => {})
    }

    useLayoutEffect(getDataBe, [])

    const refreshData = useCallback(() => {
        getDemoCart().then(({response}) => {
            !!response?.items?.length &&
                dispatch(sampleCartActions.setMySampleCart(response?.items))
        })
        getDataBe()
    }, [])

    const onDeleteSampleCart = () => {
        return new Promise((resolve) => {
            deleteSampleCart(cartSample?.id).then(() => refreshData())
            resolve(true)
        })
    }

    const onPressMergeMainCart = () => {
        mergeSuggestCartToMainCart(cartSample?.id)
            .then(() => {
                dismissAll()
                startFeature({feature: 'Cart'})
            })
            .catch(({error_message}) => {
                showToast({title: error_message})
            })
    }

    const updateQuantity = (cartItemId, quantity) => {
        changQuantityItemSampleCart(cartItemId, quantity)
    }

    const updateQuantityCloud = useCallback(debounce(updateQuantity, 500), [])

    return {
        isMy,
        cartItems,
        cartSample,
        onDeleteSampleCart,
        onPressMergeMainCart,
        updateQuantityCloud,
        totalAmount,
    }
}

export default useSampleCartDetail
