import {showToast} from '@/common'
import {useTranslation} from '@/core'
import {getDemoCart} from '@/screens/product/helper'
import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {cloneSuggestCartToDemoCart, getRecommendCart} from '../helpers'
import {sampleCartActions, selectCartDemo} from '@/ducks'

const {setMySampleCart, setSuggestCart} = sampleCartActions

export const useListSampleCart = (isMy = false) => {
    const dispatch = useDispatch()
    const {mySampleCart, suggestCart} = useSelector(selectCartDemo)
    const {t} = useTranslation()
    useEffect(() => {
        const action = isMy ? getDemoCart : getRecommendCart
        const actionUpdate = isMy ? setMySampleCart : setSuggestCart
        action().then(({response}) => {
            !!response?.items?.length && dispatch(actionUpdate(response?.items))
        })
    }, [])

    const confirmCloneCart = (cartClone: any = {}) => {
        cloneSuggestCartToDemoCart({
            name: cartClone.name,
            suggestCartId: cartClone.suggestCartId,
            description: '',
            remindDate: cartClone.remindDate,
            avatarImageId: cartClone.image?.id,
        })
            .then((cart) => {
                dispatch(setMySampleCart([...mySampleCart, cart]))
            })
            .catch(() => showToast({title: t('errNetwork')}))
    }

    return {
        list: isMy ? mySampleCart : suggestCart,
        confirmCloneCart,
    }
}

export default useListSampleCart
