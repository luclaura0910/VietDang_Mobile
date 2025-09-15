import {axiosInstance, ProductTypeCode, useTranslation} from '@/core'

import React, {FC, useCallback, useEffect, useState} from 'react'
import {View, Text, TouchableOpacity} from 'react-native'
import {cartActions, cartCheckoutAction} from '@/ducks'
import {useDispatch, useSelector} from 'react-redux'
import {CartItemV2New} from './CartItemV2New'
import {debounce} from 'lodash'
import {CartUpdateApi} from '@/screens/product/types'
import {removeItemCart, updateCartItem} from '../helper'
import {Colors, showToast, Spacing} from '@/common'
import { FlatList } from 'react-native-gesture-handler'
import { SwipeListView } from 'react-native-swipe-list-view'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import { ic_bin } from '@/assets'
import { Actionsheet } from 'native-base'

type Props = {
    listCart: any[]
    productTypeCode: string
    expandList?: any[]
    showLoading?(): void
    hideLoading?(): void
}
const {updateItemCheckout} = cartCheckoutAction
const PATH_MAIN_CART = 'all-main-cart'
const ExpandCartListNew: FC<Props> = ({listCart, productTypeCode, showLoading, hideLoading}) => {
    const {t} = useTranslation()
    const data = useSelector((state: any) => 
        productTypeCode === ProductTypeCode.HAS_UNIT_PRICE 
        ? state?.cart?.HAS_UNIT_PRICE
        : state?.cart?.NO_UNIT_PRICE)
    const keyExtractor = useCallback((_: any, index: number) => `${index}`, [])
    const dispatch = useDispatch()
    useEffect(() => {}, [data])

    const [mappedListCart, setMappedListCart] = useState(listCart)

    useEffect(() => {
        const newList = listCart.map((i) => {return ({...i, ...{key: `${i.cartItemId}`}})})
        setMappedListCart(newList)
    }, [listCart])

    const update = (status, item, amount, amountDiscount, sumAmountSubPost) => {
        const arr = [...(data || [])]
        const newArr = arr?.map((i: any) => {
            if (i?.cartItemId === item?.cartItemId) {
                return {
                    ...i,
                    isSelected: !status,
                    amount,
                    amountDiscount,
                    sumAmountSubPost,
                }
            }
            return {...i, isSelected: !!i?.isSelected}
        })
        // dispatch(cartActions.updateHasUnitPriceItems(newArr))
        if (productTypeCode === ProductTypeCode.HAS_UNIT_PRICE)
            dispatch(cartActions.updateHasUnitPriceItems(newArr))
        else 
            dispatch(cartActions.updateNoUnitPriceItems(newArr))
    }

    const deleteItemById = (itemId) => {
        const listItemId = [itemId]
        // dispatch(cartActions.removeItems({listItemId}))
        removeItemCart(listItemId)
        .then(getAllCartFromBE)
    }

    const deleteItem = (item) => {
        const arr = [...(data || [])]
        // const listItemId = data.map((i) => i.cartItemId)
        const listItemId = [item.cartItemId]
        dispatch(cartActions.removeItems({listItemId}))
        /*
        const arr = [...(data || [])]
        const newArr = arr?.filter(
            (i: any) => i?.cartItemId !== item?.cartItemId,
        )
        const listItemId = newArr.map((i) => i.cartItemId)
        // dispatch(cartActions.updateHasUnitPriceItems(newArr))
        dispatch(cartActions.removeItems({listItemId}))
        */

        // const listItemId = listItem
        //     ?.filter?.((item) => {
        //         return (
        //             item.productTypeCode ===
        //             (index ? NO_UNIT_PRICE : HAS_UNIT_PRICE)
        //         )
        //     })
        //     ?.map((item) => item.cartItemId)
        // dispatch(removeItems({listItemId}))
    }

    const debounceDelete = useCallback(debounce(deleteItem, 300), []);
    const debounceDeleteById = useCallback(debounce(deleteItemById, 300), []);

    const getAllCartFromBE = () => {
        return axiosInstance
            .get(PATH_MAIN_CART, {showLoading: false})
            .then(({response}) => {
                const {cartItems, totalCartItem, id} = response || {}
                const {reduxStore} = require('@/ducks/store')
                reduxStore.dispatch(
                    cartActions.fillCartFromBe({
                        cartItems,
                        totalCartItem,
                        cartId: id,
                    }),
                )
                hideLoading?.()
            })
            .catch(() => {
                hideLoading?.()
            })
    }

    const updateCloud = (cartItemId, postQuantity) => {
        showLoading?.()
        const cartUpdate: CartUpdateApi = {}
        cartUpdate.cartItemId = cartItemId
        cartUpdate.postQuantity = postQuantity
        updateCartItem([cartUpdate])
            .then(getAllCartFromBE)
            .catch(({error_message}) => {
                hideLoading?.()
                showToast({
                    status: 'error',
                    description: error_message || t('errNetwork'),
                })
            })
    }

    const updateCartCloud = useCallback(debounce(updateCloud, 500), [])

    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
    const [deletingCartId, setDeletingCartId] = useState<number | null>(null)

    useEffect(() => {
        if (!showDeleteConfirmation) {
            setDeletingCartId(null)
        }
    }, [showDeleteConfirmation])

    const onChangeQuantity = useCallback(({cartItemId, quantity}) => {
        if (quantity === 0) {
            setDeletingCartId(cartItemId)
            setShowDeleteConfirmation(true)
        }
        else {
            updateCartCloud?.(cartItemId, quantity)
        }
    }, [])

    const renderDeleteConfirmation = () => {
        return (
            <Actionsheet isOpen={showDeleteConfirmation} onClose={() => setShowDeleteConfirmation(false)}>
                <Actionsheet.Content>
                    <View style={{alignItems: 'center', paddingVertical: 12, gap: 24}}>
                        <BaseIcon source={ic_bin} size={40} tintColor={'red'}/>
                        <Text style={{fontSize: 14, fontWeight: '500', color: Colors.text3, textAlign: 'center'}}>
                            {`Bạn có chắc chắn muốn bỏ\nsản phẩm này không?`}
                        </Text>
                        <View style={{flexDirection: 'row', gap: 12, justifyContent: 'space-evenly'}}>
                            <TouchableOpacity onPress={() => {
                                setShowDeleteConfirmation(false)
                            }}
                                style={{flexGrow: 1, 
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    backgroundColor: Colors.backgroundColor2, 
                                    height: 44,
                                    borderRadius: 8}}>
                                <Text style={{fontSize: 16, fontWeight: '500', color: Colors.text3}}>
                                    Không
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => {
                                deletingCartId && deleteItemById(deletingCartId)
                                setShowDeleteConfirmation(false)
                            }}
                                style={{flexGrow: 1,
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                backgroundColor: '#DC3545', 
                                height: 44,
                                borderRadius: 8
                            }}>
                                <Text style={{fontSize: 16, fontWeight: '500', color: Colors.white}}>
                                    Đồng ý
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderItem = ({item}) => {
        return (
            <CartItemV2New
                cartItem={item}
                onChangeCheck={(
                    value: any,
                    amount: any,
                    amountDiscount: any,
                    sumAmountSubPost: any,
                ) => {
                    update(
                        value,
                        item,
                        amount,
                        amountDiscount,
                        sumAmountSubPost,
                    )
                    dispatch(updateItemCheckout(item, value))
                }}
                onChangeQuantity={onChangeQuantity}
                deleteItem={() => debounceDelete(item)}
            />
        )
    }

    const closeRow = (rowMap, rowKey) => {
        if (rowMap[rowKey]) {
            rowMap[rowKey].closeRow();
        }
    };

    const renderHiddenItem = (data, rowMap) => {
        return <BaseTouchable style={{
            flex: 1, 
            alignSelf: 'flex-end',
            width: 40,
            flexDirection: 'row', 
            // backgroundColor: Colors.red,
            backgroundColor: '#DC3545',
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: Spacing[2]
        }} onPress={() => {
            // TODO: find index by stored Ref list and do logic
            if (rowMap[data.item.key]) {
                closeRow(rowMap, data.item.key)
                debounceDelete(data.item)
            }
        }}>
            <BaseIcon source={ic_bin} size={24}/> 
        </BaseTouchable>
    }

    return (
        <View>
            {/* <FlatList
                data={listCart}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
            /> */}
            <SwipeListView 
                useFlatList={true}
                data={mappedListCart}
                renderItem={renderItem}
                // keyExtractor={keyExtractor}
                renderHiddenItem={renderHiddenItem}
                rightOpenValue={-40}
                previewOpenValue={-10}
                previewRowKey={'0'} 
                swipeToOpenPercent={5}
                ItemSeparatorComponent={() => {
                    return (
                        <View style={{height: 1, marginLeft: 24, backgroundColor: Colors.backgroundColor2}}/>
                    )
                }}
                recalculateHiddenLayout={true}
                />
            {renderDeleteConfirmation()}
        </View>
    )
}
export default ExpandCartListNew
