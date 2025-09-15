import {Colors, showPopup, Spacing} from '@/common'
import {
    PostTypeCode,
    ProductTypeCode,
    useNavigator,
    useTranslation,
} from '@/core'
import {cartActions} from '@/ducks'
import {FlatList} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {
    ActivityIndicator,
    Dimensions,
    StyleSheet,
    View,
    Text,
} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import {getAllCartFromBE, getTotalSubOptions} from './helper'
import {get, groupBy} from 'lodash'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_checkbox, ic_un_checkbox} from '@/assets'
import ExpandCartListNew from './components/ExpandCartListNew'
import {PopupWarning, SummaryTotal} from './components'
import DeliveryInformation from './DeliveryInformation'
import ListedCartPayment from './ListedCartPayment'
import {useCartItem} from './hooks'
import {customRound} from '@/core/analytic/helper'

interface Props {
    productTypeCode: keyof typeof ProductTypeCode
    index?: number
}

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

const CategoryHeader: FC<{
    title: string
    isCheckAll: boolean
    onPress: () => void
}> = memo(({title, isCheckAll, onPress}) => {
    return (
        <BaseTouchable customStyle={styles.viewHeader} onPress={onPress}>
            <BaseIcon
                size={24}
                source={isCheckAll ? ic_checkbox : ic_un_checkbox}
            />
            <Text style={styles.txtTitle}>{title}</Text>
        </BaseTouchable>
    )
})

const NoItems: FC = memo(() => {
    return (
        <View style={styles.noItemsContainer}>
            <Text style={styles.noItemsText}>Không có dữ liệu</Text>
        </View>
    )
})

const ListCartNews: FC<Props> = ({productTypeCode}) => {
    const data = useSelector((state: any) =>
        productTypeCode === ProductTypeCode.HAS_UNIT_PRICE
            ? state?.cart?.HAS_UNIT_PRICE
            : state?.cart?.NO_UNIT_PRICE,
    )
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const {navigator} = useNavigator()
    const {t} = useTranslation()
    const listItemSelected = useMemo(() => {
        return data.filter((item) => item?.isSelected)
    }, [data])

    const keyExtractor = useCallback((_, index) => `${index}`, [])

    const expandList = useMemo(() => {
        return Object.entries(groupBy(data, 'categoryName')).map(
            ([key, items]) => ({
                title: key,
                listCart: items,
            }),
        )
    }, [data])

    useEffect(() => {
        getAllCartFromBE()
    }, [])

    const updateAll = useCallback(
        (title, value) => {
            const arr = [...data]
            const newArr = arr?.map((i: any) => {
                let amount = i?.unitPricePromotion || i?.unitPrice
                if (i?.postType?.code === PostTypeCode.GROUP) {
                    const realPost = get(i?.subCartItems, '[0]', {}) as any
                    amount = realPost?.unitPrice
                }
                let amountDiscount = 0
                let discountPost = 0

                if (i?.postType?.code === PostTypeCode.GROUP) {
                    const validPromotions = get(
                        i?.subCartItems,
                        '[0].validPromotions',
                        [],
                    )
                    const find = validPromotions.find(
                        (promotion) => !!promotion?.postDiscount,
                    )
                    if (find) {
                        discountPost = find.postDiscount
                        amountDiscount = (amount * (100 - discountPost)) / 100
                    }
                }
                const validPromotions = get(i, 'validPromotions', [])
                const find = validPromotions.find(
                    (promotion) => !!promotion?.postDiscount,
                )
                if (find) {
                    discountPost = find.postDiscount
                    amountDiscount = (amount * (100 - discountPost)) / 100
                }
                const listSub = i?.subCartItems?.filter?.(
                    (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
                ) as any[]
                const sumAmountSubPost = getTotalSubOptions(listSub)
                if (i?.categoryName === title) {
                    return {
                        ...i,
                        isSelected: !value,
                        amount,
                        amountDiscount,
                        sumAmountSubPost,
                    }
                }
                return {...i}
            })
            if (productTypeCode === ProductTypeCode.HAS_UNIT_PRICE)
                dispatch(cartActions.updateHasUnitPriceItems(newArr))
            else dispatch(cartActions.updateNoUnitPriceItems(newArr))
        },
        [data, dispatch],
    )

    const updateAllCart = (value?: boolean) => {
        const arr = [...data]
        const newArr = arr?.map((i: any) => {
            let amount = i?.unitPricePromotion || i?.unitPrice
            if (i?.postType?.code === PostTypeCode.GROUP) {
                const realPost = get(i?.subCartItems, '[0]', {}) as any
                amount = realPost?.unitPrice
            }
            let amountDiscount = 0
            let discountPost = 0

            if (i?.postType?.code === PostTypeCode.GROUP) {
                const validPromotions = get(
                    i?.subCartItems,
                    '[0].validPromotions',
                    [],
                )
                const find = validPromotions.find(
                    (promotion) => !!promotion?.postDiscount,
                )
                if (find) {
                    discountPost = find.postDiscount
                    amountDiscount = (amount * (100 - discountPost)) / 100
                }
            }
            const validPromotions = get(i, 'validPromotions', [])
            const find = validPromotions.find(
                (promotion) => !!promotion?.postDiscount,
            )
            if (find) {
                discountPost = find.postDiscount
                amountDiscount = (amount * (100 - discountPost)) / 100
            }
            const listSub = i?.subCartItems?.filter?.(
                (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
            ) as any[]
            const sumAmountSubPost = getTotalSubOptions(listSub)
            return {
                ...i,
                isSelected: value,
                amount,
                amountDiscount,
                sumAmountSubPost,
            }
        })
        // dispatch(cartActions.updateHasUnitPriceItems(newArr))
        if (productTypeCode === ProductTypeCode.HAS_UNIT_PRICE)
            dispatch(cartActions.updateHasUnitPriceItems(newArr))
        else dispatch(cartActions.updateNoUnitPriceItems(newArr))
    }

    const onPressCheckout = () => {
        const goStep2 = () => {
            console.log('listItemSelected', listItemSelected)
            dispatch(
                cartActions.addToCheckout({
                    listSelected: listItemSelected,
                    totalAmount,
                }),
            )
            if (productTypeCode === ProductTypeCode.HAS_UNIT_PRICE) {
                navigator.push({
                    // screen: DeliveryInformation,
                    // options: {
                    //     title: t('payment.deliveryInfo'),
                    // },
                    // params: {
                    //     categoryId: listItemSelected[0]?.categoryId,
                    // },
                    screen: ListedCartPayment,
                    options: {
                        title: 'Thanh toán',
                        headerShown: false,
                    },
                    params: {
                        categoryId: listItemSelected[0]?.categoryId,
                    },
                })
            } else {
                navigator.push({
                    screen: DeliveryInformation,
                    options: {
                        title: 'Thông tin báo giá',
                        headerShown: false,
                    },
                    params: {
                        categoryId: listItemSelected[0]?.categoryId,
                    },
                })
            }
        }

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

        const listHavePromo = checkUserHavePromotion?.(listItemSelected)

        if (listHavePromo?.length > 0) {
            showPopup({
                renderContent: ({onClosePopup}) => (
                    <PopupWarning
                        listName={listHavePromo}
                        onPressContinue={() => {
                            onClosePopup?.()
                            goStep2()
                        }}
                        onClosePopup={onClosePopup}
                    />
                ),
            })
            return
        }

        goStep2()
    }

    const totalAmount = useMemo(() => {
        return listItemSelected.reduce((total, item) => {
            const {
                amountDiscount,
                postTypeCode,
                subCartItems,
                unitPricePromotion,
                unitPrice,
                validPromotions,
                totalPrice,
            } = item
            const isGroup = item.postType?.code == PostTypeCode.GROUP
            let listSub = subCartItems?.filter?.(
                (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
            ) as any[]

            let amountGroup = 0
            if (isGroup) {
                const realPost = subCartItems
                listSub = realPost?.subCartItems?.filter?.(
                    (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
                )

                const totalPriceGroup = realPost.reduce((total, item) => {
                    return (total += item.postQuantity * item.unitPrice)
                }, 0)

                const validPromotionsFilter = validPromotions.filter(
                    (item) => item?.promotionType?.code === 'DISCOUNT',
                )
                const calculateValidPromotions =
                    totalPriceGroup -
                    customRound(
                        totalPriceGroup *
                            ((validPromotionsFilter?.[0]?.postDiscount || 0) /
                                100),
                    )

                amountGroup = calculateValidPromotions
                // console.log({subCartItemssubCartItems: subCartItems})
                // amount = realPost?.unitPrice
                // postQuantity = realPost?.postQuantity
                // maxQuantity = realPost?.maxQuantity || 9999
                // isPostQuanEditable = realPost?.isPostQuanEditable
                // // if (item.subCartItems) {
                // subAmount = item.subCartItems?.reduce((totalSub, itemSub) => {
                //     return totalSub + (itemSub.finalPrice || 0)
                // }, 0)
                // }
            }
            const sumAmountSubPost = getTotalSubOptions(listSub)
            // let discountAmount = validPromotions.reduce(
            //     (totalDiscount, item2) => {
            //         if (item2.promotionType?.code == 'DISCOUNT') {
            //             console.log('SSSSssss4', item2.postDiscount, amount)
            //             return (totalDiscount +=
            //                 amount * (item2.postDiscount / 100))
            //         } else {
            //             return totalDiscount
            //         }
            //     },
            // )
            return (total += totalPrice + sumAmountSubPost + amountGroup)
            // return (total += totalPrice)
        }, 0)
    }, [listItemSelected])

    const renderItem = useCallback(
        ({item}) => {
            const {title, listCart} = item
            const isCheckAll = listCart.every((i: any) => !!i?.isSelected)
            return (
                <View>
                    <CategoryHeader
                        title={title}
                        isCheckAll={isCheckAll}
                        onPress={() => updateAll(title, isCheckAll)}
                    />
                    <ExpandCartListNew
                        listCart={listCart}
                        productTypeCode={productTypeCode}
                        expandList={data}
                        showLoading={() => setLoading(true)}
                        hideLoading={() => setLoading(false)}
                    />
                </View>
            )
        },
        [updateAll],
    )

    return (
        <>
            <View>
                {loading && (
                    <View style={styles.loading}>
                        <ActivityIndicator color="black" size="large" />
                    </View>
                )}
                <FlatList
                    style={styles.container}
                    data={expandList}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => (
                        <View
                            style={{
                                backgroundColor: Colors.backgroundColor2,
                                height: 8,
                            }}
                        />
                    )}
                    keyExtractor={keyExtractor}
                    onRefresh={getAllCartFromBE}
                    refreshing={false}
                    ListEmptyComponent={<NoItems />}
                    contentContainerStyle={styles.contentContainerStyle}
                />
            </View>
            <SummaryTotal
                totalAmount={totalAmount}
                onPress={onPressCheckout}
                disabled={!listItemSelected?.length}
                titleButton={
                    productTypeCode === ProductTypeCode.HAS_UNIT_PRICE
                        ? `Thanh toán (${listItemSelected?.length || 0})`
                        : `Yêu cầu báo giá (${listItemSelected?.length || 0})`
                }
                setCheck={(value) => {
                    updateAllCart(value)
                }}
                check={listItemSelected?.length === data?.length}
                showTotalAmount={
                    productTypeCode === ProductTypeCode.HAS_UNIT_PRICE
                }
            />
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: Spacing[2],
        marginBottom: Spacing[5],
    },
    loading: {
        width: windowWidth,
        height: windowHeight,
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        zIndex: 199,
        paddingTop: '60%',
    },
    viewHeader: {
        flex: 1,
        paddingTop: 4,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
        marginLeft: 12,
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    noItemsContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing[4],
    },
    noItemsText: {
        fontSize: 16,
        color: Colors.text3,
        textAlign: 'center',
    },
})

export default memo(ListCartNews)
