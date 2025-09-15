import {Spacing, showPopup} from '@/common'
import {ProductTypeCode, useNavigator} from '@/core'
import {cartActions, selectCartCheckoutListItem, selectDataCart} from '@/ducks'
import {FlatList} from 'native-base'
import React, {FC, memo, useCallback, useMemo} from 'react'
import {useTranslation} from '@/core'
import {StyleSheet} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import DeliveryInformation from './DeliveryInformation'
import {ExpandCartList, PopupWarning, SummaryTotal} from './components'
import {getAllCartFromBE} from './helper'
import useListCart from './hooks/useListCart'

interface Props {}

const {HAS_UNIT_PRICE} = ProductTypeCode

const ListCartHavePrice: FC<Props> = () => {
    const {listCartHavePrice} = useSelector(selectDataCart)
    const {listItemSelected: listItem} = useSelector(selectCartCheckoutListItem)
    const {expandList} = useListCart(listCartHavePrice)
    const {navigator} = useNavigator()
    const dispatch = useDispatch()
    const {t} = useTranslation()

    const keyExtractor = useCallback((_, index) => `${index}`, [])

    const listItemHavePrice = useMemo(() => {
        return listItem.filter(
            (item) => item.productTypeCode === HAS_UNIT_PRICE,
        )
    }, [listItem])

    const totalAmount = useMemo(() => {
        return listItemHavePrice.reduce((total, item) => {
            return (total +=
                item.amount * item.postQuantity + item.sumAmountSubPost)
        }, 0)
    }, [listItemHavePrice])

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

    const onPressCheckout = () => {
        const goStep2 = () => {
            dispatch(
                cartActions.addToCheckout({
                    listSelected: listCartHavePrice,
                    totalAmount,
                }),
            )
            navigator.push({
                screen: DeliveryInformation,
                options: {
                    title: t('payment.deliveryInfo'),
                },
                params: {
                    categoryId: listItemHavePrice[0]?.categoryId,
                },
            })
        }

        const listHavePromo = checkUserHavePromotion?.(listCartHavePrice)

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

    const renderItem = useCallback(({item}) => {
        const {title, listCart} = item
        return (
            <ExpandCartList
                title={title}
                productTypeCode={HAS_UNIT_PRICE}
                listCart={listCart}
            />
        )
    }, [])

    return (
        <>
            <FlatList
                style={styles.container}
                data={expandList}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                onRefresh={getAllCartFromBE}
                refreshing={false}
            />
            <SummaryTotal
                totalAmount={totalAmount}
                onPress={onPressCheckout}
                disabled={!listItemHavePrice?.length}
                titleButton={t('payment.buy')}
            />
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: Spacing[2],
        marginBottom: Spacing[5],
        paddingHorizontal: Spacing[5],
    },
})

export default memo(ListCartHavePrice)
