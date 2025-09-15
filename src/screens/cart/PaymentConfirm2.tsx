import {Spacing, showPopup, showToast} from '@/common'
import {PostTypeCode, ProductTypeCode, useTranslation} from '@/core'
import {cartActions} from '@/ducks'
import {INavigatorProps} from '@/types'
import ProductConfirm from '@screen/product/ProductConfirm'
import {FlashList} from '@shopify/flash-list'
import {cloneDeep, set} from 'lodash'
import {Flex} from 'native-base'
import React, {FC, memo, useCallback, useMemo, useRef} from 'react'
import {StyleSheet} from 'react-native'
import {useDispatch} from 'react-redux'
import DeliveryInformation from './DeliveryInformation'
import {CartItem, PopupWarning, StepConfirm, SummaryTotal} from './components'
import {usePaymentConfirm} from './hooks/usePaymentConfirm'

const {HAS_UNIT_PRICE} = ProductTypeCode

const PaymentConfirm: FC<INavigatorProps> = ({navigator, params}) => {
    const dispatch = useDispatch()
    const {t} = useTranslation()
    const {
        listCartRef,
        reRender,
        renderNum,
        updateCartCloud,
        checkUserHavePromotion,
    } = usePaymentConfirm(params)
    const refCartItem = useRef<any>({})

    const {totalAmount, isSelectAll} = useMemo(() => {
        const totalAmount = listCartRef.current?.reduce?.((acc, item) => {
            return item?.isSelected
                ? (acc +=
                      refCartItem.current[
                          item.cartItemId
                      ]?.getTotalAmountItem?.() * (item.postQuantity || 1))
                : acc
        }, 0)
        const isSelectAll =
            listCartRef.current?.filter((item) => item.isSelected).length ===
            listCartRef.current?.length
        return {
            totalAmount,
            isSelectAll,
        }
    }, [renderNum])

    const showTotalAmount = useMemo(
        () => listCartRef.current?.[0]?.productTypeCode === HAS_UNIT_PRICE,
        [renderNum],
    )

    const keyExtractor = useCallback((_, index) => `Cart_${index}`, [])

    const onPressConfirm = useCallback(() => {
        const listSelected = listCartRef.current?.filter?.(
            (item) => item?.isSelected && item?.postQuantity > 0,
        )
        if (listSelected?.length === 0) {
            showToast({
                status: 'error',
                description: t('payment.notHaveNumberToBuy'),
            })
            return
        }

        const goStep2 = () => {
            dispatch(cartActions.addToCheckout({listSelected, totalAmount}))
            navigator.push({
                screen: DeliveryInformation,
                options: {
                    title: t('payment.deliveryInfo'),
                },
                params: {
                    categoryId: listSelected[0]?.categoryId,
                },
            })
        }

        const listHavePromo = checkUserHavePromotion?.(listSelected)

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
    }, [totalAmount])

    const onDelete = useCallback((cartItemId) => {
        dispatch(
            cartActions.removeItems({
                listItemId: [cartItemId],
            }),
        )
        listCartRef.current = listCartRef.current.filter(
            (item) => item.cartItemId !== cartItemId,
        )
    }, [])

    const selectAllItem = useCallback((value) => {
        const list = cloneDeep(listCartRef.current)
        listCartRef.current = list.map((item) => {
            item.isSelected = value
            return item
        })
        reRender()
    }, [])

    const onSelectedProduct = useCallback(({cartItemId, isSelected}) => {
        const list = cloneDeep(listCartRef.current)
        listCartRef.current = list.map((item) => {
            if (item.cartItemId === cartItemId) {
                set(item, 'isSelected', isSelected)
            }
            return item
        })
        reRender()
    }, [])

    const onChangeQuantity = useCallback(({cartItemId, quantity}) => {
        updateCartCloud?.(cartItemId, quantity)
    }, [])

    const onPressPromotion = useCallback((cartItem) => {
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
        } = cartItem || {}
        // const isGroup = postType?.code === PostTypeCode.GROUP
        // const cartItemIdUpdate = isGroup
        //     ? subCartItems[0]?.cartItemId
        //     : cartItemId
        const cartItemIdUpdate = cartItemId
        navigator?.push?.({
            screen: ProductConfirm,
            options: {title: t('confirm')},
            params: {
                typeScreen: 'update',
                cartItem: {cartItemId: cartItemIdUpdate},
                unitPrice: amount,
                activePromotions: allPromotions,
                name,
                postQuantity,
                promotionSelected: validPromotions,
                maxQuantity,
                image: postAvatarImage?.url,
                postType: postType?.code,
            },
        })
    }, [])

    const renderItem = ({item}) => {
        const {cartItemId} = item
        return (
            <CartItem
                ref={(ref) => (refCartItem.current[cartItemId] = ref)}
                cartItem={item}
                onDelete={onDelete}
                onChangeQuantity={onChangeQuantity}
                onChangeCheck={onSelectedProduct}
                onPressPromotion={onPressPromotion}
            />
        )
    }

    return (
        <Flex style={styles.container}>
            <FlashList
                ListHeaderComponent={LIST_HEADER}
                bounces={false}
                showsVerticalScrollIndicator={false}
                data={listCartRef.current}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.paddingBottom10}
                estimatedItemSize={100}
            />
            <SummaryTotal
                titleButton={t('continue')}
                totalAmount={totalAmount}
                onPress={onPressConfirm}
                isSelectAll={isSelectAll}
                onPressSelectedAll={selectAllItem}
                showTotalAmount={showTotalAmount}
            />
        </Flex>
    )
}

const LIST_HEADER = () => <StepConfirm currentStep={1} />

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: Spacing[1],
        paddingTop: Spacing[1],
    },
    paddingBottom10: {
        paddingBottom: Spacing[10],
    },
})

export default memo(PaymentConfirm)
