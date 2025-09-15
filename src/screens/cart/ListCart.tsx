import {Spacing, showPopup} from '@/common'
import {ProductTypeCode, useNavigator} from '@/core'
import {cartActions, selectCartCheckoutListItem, selectDataCart} from '@/ducks'
import {FlatList} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {
    ActivityIndicator,
    Dimensions,
    StyleSheet,
    View,
    Animated,
} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import DeliveryInformation from './DeliveryInformation'
import {ExpandCartList, PopupWarning, SummaryTotal} from './components'
import {getAllCartFromBE} from './helper'
import useListCart from './hooks/useListCart'
import {useTranslation} from '@/core'
import {Swipeable} from 'react-native-gesture-handler'
import ListedCartPayment from './ListedCartPayment'
import ExpandCartListNew from './components/ExpandCartListNew'

interface Props {
    productTypeCode: keyof typeof ProductTypeCode
    index?: number
}

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

const ListCart: FC<Props> = ({productTypeCode}) => {
    const {listCartHavePrice, listCartNoPrice} = useSelector(selectDataCart)
    const [loading, setLoading] = useState(false)
    const listCart =
        productTypeCode === 'HAS_UNIT_PRICE'
            ? listCartHavePrice
            : listCartNoPrice
    const {listItemSelected: listItem} = useSelector(selectCartCheckoutListItem)
    const {expandList} = useListCart(listCart)
    const {navigator} = useNavigator()
    const dispatch = useDispatch()
    const {t} = useTranslation()

    const keyExtractor = useCallback((_, index) => `${index}`, [])

    const listItemSelected = useMemo(() => {
        return listItem.filter(
            (item) => item.productTypeCode === productTypeCode,
        )
    }, [listItem])

    const totalAmount = useMemo(
        () =>
            listItemSelected.reduce((total, item) => {
                const {amount, amountDiscount, postQuantity, sumAmountSubPost} =
                    item
                return (total +=
                    (amountDiscount ? amountDiscount : amount) * postQuantity +
                    sumAmountSubPost)
            }, 0),
        [listItemSelected],
    )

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
                    listSelected: listItemSelected,
                    totalAmount,
                }),
            )
            navigator.push({
                // screen: DeliveryInformation,
                // options: {
                //     title: t('payment.deliveryInfo'),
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

    const renderItem = ({item}) => {
        const {title, listCart} = item
        return (
            // <Swipeable renderRightActions={renderRightAction}>
            <ExpandCartList
                title={title}
                productTypeCode={productTypeCode}
                listCart={listCart}
                showLoading={() => setLoading(true)}
                hideLoading={() => setLoading(false)}
            />
            // </Swipeable>
        )
    }

    return (
        <>
            {loading && (
                <View style={styles.loading}>
                    <ActivityIndicator color="black" size={'large'} />
                </View>
            )}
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
                disabled={!listItemSelected?.length}
                titleButton={'Thanh toán'}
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
})

export default memo(ListCart)
