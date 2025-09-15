import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native'
import {Authentication, CartTypeCode, OrderListTypeCode, ProductTypeCode} from '@/core'
import {FlatList, HStack} from 'native-base'
import CartItemCard from '../../components/CartItemCard'
import {Colors, formatCurrency, startFeature} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { getAllCartForSaleFromBE } from './helpers'
import { RefreshNumber } from '@/components'
import { FlashList } from '@shopify/flash-list'
import useCartsList from '../orders/hooks/useCartsList'

interface Props {
    // orderTypeCode: keyof typeof OrderListTypeCode
    cartTypeCode: ProductTypeCode
}

const CartListScreen: FC<Props> = ({cartTypeCode}) => {
    if (cartTypeCode === ProductTypeCode.NO_UNIT_PRICE) {
        return (
            <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
                <Text>Tính năng đang phát triển</Text>
            </View>
        )
    }

    const safeAreaInsets = useSafeAreaInsets()
    const [error, setError] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)
    const [cartData, setCartData] = useState<any[] | null>(null)
    const [checkedIndex, setCheckedIndex] = useState<number>(-1)
    const [total, setTotal] = useState(0)
    const [quantity, setQuantity] = useState(0)

    const isFocused = useIsFocused()

    const keyExtractor = useCallback(
        (item, index) => `cart_list_item_${index}_${item.id}`,
        [],
    )

    // const {
    //     data,
    //     onEndReached,
    //     onMomentumScrollBegin,
    //     setFilterKeep,
    //     filterValue,
    //     resetStatus
    // } = useOrdersList(params)

    const {data, onEndReached, onMomentumScrollBegin} = useCartsList(cartTypeCode)

    useFocusEffect(
        useCallback(() => {
            return
            if (cartTypeCode === ProductTypeCode.HAS_UNIT_PRICE) {
                // loadCart()
                getAllCartForSaleFromBE(Authentication.getAuthn().accountId || 0)
                    .then(({response}) => {
                        setLoading(false)
                        const {items, totalItems} = response || {}
                        setCartData(items)
                    })
                    .catch(() => {
                        setLoading(false)
                        setError(true)
                    })
            }
            return () => {
            }
        }, [cartTypeCode])
    )

    if (loading) {
        return <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <ActivityIndicator />
        </View>
    }

    const onChangeCheck = (check, cart, index) => {
        setCheckedIndex(check ? index : -1)
        setTotal(check ? cart.finalTotalPrice : 0)
        setQuantity(check ? cart.totalCartItem : 0)
    }

    const updateTotalIfNeeded = (item) => {
        if (checkedIndex < 0) return
        
        if (cartData?.[checkedIndex].id === item.id) {
            setTotal(item.finalTotalPrice || 0)
            setQuantity(item.totalCartItem || 0)
        }
    }

    return (
        <View style={styles.container}>
            <FlatList
                keyExtractor={keyExtractor}
                data={data}
                style={{backgroundColor: Colors.backgroundColor2}}
                renderItem={({item, index}) => (
                    <CartItemCard 
                        cart={item} 
                        onPressAddition={() => {}} 
                        onChangeCheck={(check, cart) => {
                            onChangeCheck(check, cart, index)
                        }}
                        checkEnabled={checkedIndex < 0 || index === checkedIndex}
                        onChangeProductList={(item) => { 
                            updateTotalIfNeeded(item)
                        }}
                        />
                )}
                ItemSeparatorComponent={() => <View style={{height: 12}} />}
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                onMomentumScrollBegin={onMomentumScrollBegin}
            />
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    padding: 12,
                    paddingBottom: 12 + safeAreaInsets.bottom,
                    justifyContent: 'space-between',
                    borderTopWidth: 0.5,
                    borderTopColor: Colors.border2,
                }}
            >
                <View style={{flex: 1}}>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text2,
                        }}
                    >
                        Tổng
                    </Text>
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.orange,
                        }}
                    >
                        {formatCurrency(total)}
                    </Text>
                    {/* <RefreshNumber
                        formatter={formatCurrency}
                        style={{color: Colors.orange, alignSelf: 'flex-start'}}
                        value={total}
                    /> */}
                </View>
                <BaseTouchable
                    style={[
                        styles.button,
                        {
                            backgroundColor: Colors.orange,
                            borderRadius: 12,
                            width: 140,
                        },
                    ]}
                    onPress={() => {
                        if (checkedIndex >= 0) {
                            const cart = data?.[checkedIndex] || null
                            if (cart) {
                                startFeature({
                                    feature: 'SalePayment', 
                                    params: {
                                        cart: cart,
                                    }
                                })
                            }
                            return
                        }
                        alert('Vui lòng chọn giỏ hàng để tiếp tục')
                    }}
                >
                    <Text style={styles.confirmText}>{`Thanh toán (${quantity})`}</Text>
                </BaseTouchable>
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
})

export default memo(CartListScreen)
