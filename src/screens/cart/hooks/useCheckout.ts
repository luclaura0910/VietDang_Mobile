import {editParamRecursive} from '@/common'
import {cloneDeep} from 'lodash'
import {useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
import {orderProduct} from '../helper'
import {selectorCheckout} from '@/ducks'
import {useForm} from 'react-hook-form'

export const useCheckout = (dataUser) => {
    const {listCheckout, totalAmount} = useSelector(selectorCheckout)

    const [listCart, setListCart] = useState<any[]>([])

    const {handleSubmit, control} = useForm({defaultValues: {internalNote: ''}})

    useEffect(() => {
        const cloneData = cloneDeep(listCheckout)
        editParamRecursive(cloneData, 'isPostQuanEditable', false)
        setListCart(cloneData)
    }, [listCheckout])

    useEffect(() => {
        console.log('SSSSS', listCart)
    }, [listCart])

    const getCartItemRequest = (listCart) => {
        return listCart.map((item) => {
            return {
                cartItemId: item?.cartItemId,
                subOrderCartItemRequest: item?.subCartItems?.map((subItem) => {
                    return {
                        cartItemId: subItem?.cartItemId,
                        subOrderCartItemRequest: getCartItemRequest(
                            subItem.subCartItems,
                        ),
                    }
                }),
            }
        })
    }

    const onCheckout = ({internalNote}) => {
        const cartItemRequests = getCartItemRequest(listCart)

        const productType = listCart?.[0]?.productTypeCode

        return orderProduct({
            cartItemRequests,
            productType,
            ...dataUser,
            internalNote,
        })
    }

    const onCheckoutWithAddress = ({
        internalNote,
        address,
        buyerPhoneNumber,
        billing,
        buyerName,
    }) => {
        const cartItemRequests = getCartItemRequest(listCart)

        const productType = listCart?.[0]?.productTypeCode

        return orderProduct({
            cartItemRequests,
            productType,
            ...dataUser,
            internalNote,
            address,
            billing,
            phoneNumber: buyerPhoneNumber,
            buyerName,
        })
    }

    return {
        listCart,
        onCheckout,
        onCheckoutWithAddress,
        handleSubmit,
        control,
        totalAmount,
    }
}
