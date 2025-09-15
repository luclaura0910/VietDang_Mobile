import {FlatList} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useImperativeHandle,
    useRef,
} from 'react'
import GiftItem from './GiftItem'
import {getAllCartFromBE, updatePromotion} from '@/screens/cart/helper'
import {showToast} from '@/common/utils/toast'

const ListGift = (
    {
        promotionId,
        quantity,
        postQuantityCondition,
        promotionGifts,
        canEdit,
        cartItemId,
        disabled,
    },
    ref?: any,
) => {
    const listRefGift = useRef<any>({})

    const getGiftApi = () => {
        const listGift: any[] = []
        Object.keys(listRefGift.current).forEach((key) => {
            listGift.push(listRefGift.current[key]?.getGiftPost?.())
        })
        return {
            promotionId,
            listGift,
        }
    }

    const update = () => {
        return new Promise((resolve, reject) => {
            const dataGift = getGiftApi()
            updatePromotion({
                cartItemId: cartItemId,
                promotionGiftRequests: dataGift.listGift,
                promotionId: dataGift.promotionId,
            })
                .then((res) => {
                    getAllCartFromBE()
                    resolve(res) // Resolve the promise with the response
                })
                .catch((error) => {
                    reject(error) // Reject the promise with the error
                    showToast({
                        status: 'error',
                        description: error.error_message || 'Đã có lỗi xảy ra',
                    })
                })
        })
    }

    useImperativeHandle(ref, () => ({getGiftApi}))

    const keyGiftExtractor = useCallback((_, index) => `gift_${index}`, [])

    const renderGiftItem = ({item}) => {
        const num = quantity / postQuantityCondition
        const numGiftReceive = Math.floor(num)
        return (
            <GiftItem
                ref={(ref) => (listRefGift.current[item.id] = ref)}
                numGiftReceive={numGiftReceive}
                canEdit={canEdit}
                item={item}
                update={update}
                disabled={disabled}
            />
        )
    }

    return (
        <FlatList
            data={promotionGifts}
            keyExtractor={keyGiftExtractor}
            renderItem={renderGiftItem}
            bounces={false}
        />
    )
}

export default memo(forwardRef(ListGift))
