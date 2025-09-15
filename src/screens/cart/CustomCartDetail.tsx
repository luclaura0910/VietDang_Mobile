import {ic_introduce} from '@/assets'
import {
    Colors,
    formatCurrency,
    rootNavigation,
    showToast,
    startFeature,
} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FastStore, keyFastStore} from '@/core'
import {INavigatorProps} from '@/types'
import {AxiosError} from 'axios'
import {Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useState} from 'react'
import {FlatList, StyleSheet, View} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import ProductConfirm from '../product/ProductConfirm'
import {getNote} from '../sales/screens/cart/helpers'
import OrderProductItemCard from '../sales/screens/orders/components/OrderProductItemCard'
import Header from '../setting/components/Header'
import {approveCart, rejectCart} from './helper'
import {useCustomCartDetail} from './hooks'

interface Props {
    cart: any
}

const CustomCartDetail: FC<INavigatorProps> = (props) => {
    const [notes, setNotes] = useState('')
    const safeAreaInset = useSafeAreaInsets()

    const cartId = props.params.cart.id
    const [isShowButton, setIsShowButton] = useState(false)

    const {cartData} = useCustomCartDetail(cartId)

    const getCartNote = async () => {
        try {
            const res = await getNote(cartId, 'INTERNAL')
            const {response} = res
            if (Array.isArray(response) && response.length > 0) {
                const lastNote = response[response.length - 1]
                const textLastNote = lastNote?.value ?? ''
                setNotes(textLastNote)
            }
        } catch (err) {
            const error = err as AxiosError
            console.log({error})
        }
    }

    useEffect(() => {
        getCartNote()
    }, [])

    useEffect(() => {
        return () => {
            FastStore.setCacheItem(keyFastStore.changePickCartInfo, undefined)
        }
    }, [])

    const handleRenderItem = (item) => {
        return (
            // <CustomCardProductItemCard
            //     item={item.item}
            //     onPressAddition={() => {
            //         // setAdditionProducts(item.subCartItems[0].subCartItems[0].subCartItems)
            //         // setIsOpenAdditionProducts(true)
            //     }}
            // />
            // <></>
            <OrderProductItemCard
                isPayment={true}
                item={item.item}
                onPressAddition={() => {}}
                gotoPromotion={() => {
                    const {
                        cartItemId,
                        name,
                        allPromotions,
                        maxQuantity,
                        postAvatarImage,
                        postQuantity,
                        validPromotions,
                        postType,
                        subCartItems,
                        amount,
                    } = item.item || {}
                    // const isGroup = postType?.code === PostTypeCode.GROUP
                    // const cartItemIdUpdate = isGroup
                    //     ? subCartItems[0]?.cartItemId
                    //     : cartItemId
                    const cartItemIdUpdate = cartItemId
                    props.navigator?.push?.({
                        screen: ProductConfirm,
                        options: {gestureEnabled: false},
                        params: {
                            typeScreen: 'update',
                            cartItem: {
                                cartItemId: cartItemIdUpdate,
                            },
                            unitPrice: amount,
                            activePromotions: allPromotions,
                            name,
                            postQuantity,
                            promotionSelected: validPromotions,
                            maxQuantity,
                            image: postAvatarImage?.url,
                            postType: postType?.code,
                            isBlock: true,
                            isCustomCartPick: true,
                        },
                    })
                }}
            />
        )
    }

    const renderSeparator = () => {
        return <View style={{height: 8}} />
    }

    const handleConfirm = useCallback(() => {
        try {
            const changePickCartInfo = FastStore.getCacheItem(
                keyFastStore.changePickCartInfo,
            )

            const payload = changePickCartInfo
                ? {
                      buyerName: changePickCartInfo?.buyerName,
                      billing: changePickCartInfo?.billing,
                      buyerPhoneNumber:
                          changePickCartInfo?.phoneOrigin ||
                          cartData?.deliveryPhoneNumber,
                      deliveryAddress: changePickCartInfo?.deliveryAddress,
                      internalNote: changePickCartInfo?.note,
                  }
                : {
                      buyerName: cartData?.customer?.name,
                      billing: cartData?.billing,
                      buyerPhoneNumber: cartData?.deliveryPhoneNumber,
                      deliveryAddress: cartData?.deliveryAddress,
                      internalNote: notes,
                  }

            approveCart(cartData?.id, payload)
            showToast({
                status: 'success',
                description: 'Đồng ý đơn hàng thành công',
            })
            setIsShowButton(true)
        } catch {
            showToast({
                status: 'error',
                description: 'Lỗi không xác định',
            })
        }
    }, [cartData])

    const handleReject = () => {
        try {
            rejectCart(cartData?.id)
            setIsShowButton(true)
            showToast({
                status: 'success',
                description: 'Từ chối đơn hàng thành công',
            })
        } catch {
            showToast({
                status: 'error',
                description: 'Lỗi không xác định',
            })
        }
    }

    return (
        <View style={styles.container}>
            <Header
                title={cartData?.name ?? ''}
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                    props.params.reload?.()
                }}
                icRight={ic_introduce}
                onPressRight={() => {
                    startFeature({
                        feature: 'CustomCartInformation',
                        params: {
                            screen: 'CustomCartInformation',
                            cart: cartData,
                            notes: notes,
                        },
                    })
                }}
            />

            <FlatList
                style={styles.container}
                contentContainerStyle={[
                    styles.listViewContent,
                    {paddingBottom: safeAreaInset.bottom},
                ]}
                data={cartData?.cartItems ?? []}
                renderItem={handleRenderItem}
                ItemSeparatorComponent={renderSeparator}
                keyExtractor={(item: any) => item.id}
                refreshing={false}
                numColumns={1}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
            />
            <View
                style={[
                    styles.totalSummary,
                    {
                        paddingBottom:
                            cartData?.pickCartStatus === 'CHO_KH_XAC_NHAN' &&
                            !isShowButton
                                ? 10
                                : safeAreaInset.bottom + 12,
                        paddingTop: 12,
                    },
                ]}
            >
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                    }}
                >
                    Tổng
                </Text>
                {cartData?.productTypeCart?.code === 'HAS_UNIT_PRICE' ? (
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '600',
                            color: Colors.orange,
                        }}
                    >
                        {formatCurrency(cartData?.totalPrice ?? 0)}
                    </Text>
                ) : (
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '600',
                            color: Colors.orange,
                        }}
                    >{`Báo giá`}</Text>
                )}
            </View>
            {cartData?.pickCartStatus === 'CHO_KH_XAC_NHAN' &&
                !isShowButton && (
                    <View
                        style={{
                            flexDirection: 'row',
                            paddingTop: 12,
                            marginTop: 12,
                            paddingBottom: safeAreaInset.bottom + 12,
                            paddingHorizontal: 12,
                        }}
                    >
                        <BaseTouchable
                            style={[
                                styles.bottomButton,
                                {
                                    backgroundColor: Colors.backgroundColor2,
                                    marginRight: 12,
                                },
                            ]}
                            onPress={() => {
                                handleReject()
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: '500',
                                    color: Colors.text3,
                                }}
                            >
                                Từ chối
                            </Text>
                        </BaseTouchable>
                        <BaseTouchable
                            style={[
                                styles.bottomButton,
                                {backgroundColor: Colors.orange},
                            ]}
                            onPress={() => {
                                handleConfirm()
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: '500',
                                    color: Colors.white,
                                }}
                            >
                                Đồng ý
                            </Text>
                        </BaseTouchable>
                    </View>
                )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexGrow: 1,
    },
    listViewContent: {
        paddingTop: 12,
    },
    totalSummary: {
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        borderTopColor: Colors.border2,
        borderTopWidth: 1,
    },

    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(CustomCartDetail)
