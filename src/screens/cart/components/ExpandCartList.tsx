import {Colors, Spacing, showToast} from '@/common'
import {BaseImage, ExpandItem, RefExpand} from '@/components'
import {axiosInstance, useTranslation} from '@/core'
import {selectCartCheckoutListItem} from '@/ducks'
import {CartUpdateApi} from '@/screens/product/types'
import {debounce} from 'lodash'
import {Checkbox, FlatList, Text} from 'native-base'
import React, {FC, useCallback, useMemo, useRef} from 'react'
import { Animated, ListRenderItem, StyleSheet, View} from 'react-native'
import {useSelector} from 'react-redux'
import {updateCartItem} from '../helper'
import {ICartItem} from '../types'
import {CartItemV2} from './CartItemV2'
import {cartActions} from '@/ducks'
import { Swipeable } from 'react-native-gesture-handler'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import { ic_account, ic_bin } from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'

type Props = {
    title: string
    productTypeCode: string
    listCart: any[]
    showLoading?(): void
    hideLoading?():void
}
const PATH_MAIN_CART = 'all-main-cart'
const ExpandCartList: FC<Props> = ({title, productTypeCode, listCart, showLoading, hideLoading}) => {
    const expandRef = useRef<RefExpand>(null)
    const listRefCartItem = useRef<any>({})
    const {t} = useTranslation()
    const keyExtractor = useCallback((_: any, index: number) => `${index}`, [])
    const {listItemSelected: listItem} = useSelector(selectCartCheckoutListItem)

    const isCheckAll = useMemo(() => {
        const listId = listCart.map((item) => item.cartItemId)
        const listIdCheck = listItem
            ?.filter(
                (item) =>
                    item.categoryName === title &&
                    item.productTypeCode === productTypeCode,
            )
            .map((item) => item.cartItemId)
        return listId?.length === listIdCheck?.length
    }, [listItem])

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

    const onChangeQuantity = useCallback(({cartItemId, quantity}) => {
        updateCartCloud?.(cartItemId, quantity)
    }, [])

    const onChangeCheck = (value) => {
        expandRef.current?.setExpanded?.(true)
        setTimeout(() => {
            Object.values(listRefCartItem?.current || {}).forEach(
                (item: any) => {
                    item?.onChangeCheck?.(value)
                },
            )
        }, 0)
    }

    const renderRightAction = (progress: Animated.AnimatedInterpolation<number>, 
        dragAnimatedValue: Animated.AnimatedInterpolation<number>, 
        swipeable: Swipeable) => {
        const opacity = dragAnimatedValue.interpolate({inputRange: [-150, 0], outputRange: [1, 0], extrapolate: 'clamp',});
        return (
            <BaseTouchable style={{
                width: 36,
                flexDirection: 'row', 
                // backgroundColor: Colors.red,
                backgroundColor: '#DC3545',
                justifyContent: 'center',
                alignItems: 'center',
            }} onPress={() => {
                // TODO: find index by stored Ref list and do logic
            }}>
                <BaseIcon source={ic_bin} size={24}/> 
            </BaseTouchable>
        );
    }

    const renderItem: ListRenderItem<ICartItem> = ({item, index}) => {
        const {cartItemId} = item || {}
        return (
            <Swipeable 
                // ref={refList[index]} // TODO: ref storing https://github.com/software-mansion/react-native-gesture-handler/issues/764
                renderRightActions={renderRightAction} 
                onSwipeableOpen={() => {
                    // TODO: use this to set ref list of opening swipeable list
            }}>
                <CartItemV2
                    ref={(i) => (listRefCartItem.current[cartItemId || index] = i)}
                    cartItem={item}
                    onChangeQuantity={onChangeQuantity}
                />
            </Swipeable>
        )
    }

    const renderHeader = (props) => {
        // const {animatedStyles} = props
        return (
            // <HStack style={styles.viewHeader}>
            //     <HStack>
            //         <Checkbox
            //             value={title}
            //             aria-label={title}
            //             isChecked={isCheckAll}
            //             style={styles.checkBox}
            //             onChange={onChangeCheck}
            //         />
            //         <Text bold>{`${title}`}</Text>
            //     </HStack>
            //     {/* <AnimatedIcon
            //         style={animatedStyles}
            //         name={'chevron-down'}
            //         color={Colors.black_17}
            //     /> */}
            // </HStack>
            <View style={styles.viewHeader}>
                <Checkbox
                    value={title}
                    aria-label={title}
                    isChecked={isCheckAll}
                    style={styles.checkBox}
                    onChange={onChangeCheck}
                />
                <Text bold>{`${title}`}</Text>
            </View>
        )
    }
    return (
        <ExpandItem
            ref={expandRef}
            renderHeader={renderHeader}
            containerStyle={styles.container}
        >
            <FlatList
                data={listCart}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
            />
        </ExpandItem>
    )
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 0,
        width: '100%',
        backgroundColor: 'transparent',
        padding: 0,
        marginVertical: Spacing[2],
        borderBottomWidth: 12,
        borderBottomColor: Colors.backgroundColor2,
    },
    viewHeader: {
        // backgroundColor: 'white',
        flex: 1,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    checkBox: {marginHorizontal: Spacing[2]},
})

export default ExpandCartList
