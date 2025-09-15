import {
    Colors,
    FontSizes,
    Sizes,
    Spacing,
    getImageSource,
    showToast,
    startFeature,
} from '@/common'
import {IconVector, QuantityButton} from '@/components'
import {useTranslation} from '@/core'
import {cartActions, selectDataCart} from '@/ducks'
import {INavigatorProps} from '@/types'
import {Button, FlatList, HStack, Text} from 'native-base'
import React, {FC, useEffect, useState} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {useDispatch, useSelector} from 'react-redux'
import {
    deletePromotion,
    getAllCartFromBE,
    updatePostQuantity,
} from '../cart/helper'
import PromotionComponent from './components/PromotionComponent'
import {useProductConfirm} from './hooks'
import Header from '../setting/components/Header'
import {deleteAllPromotion} from '../sales/screens/orders/helpers'

const ProductConfirm: FC<INavigatorProps> = ({navigator, params}) => {
    const dispatch = useDispatch()
    const [refreshKey, setRefreshKey] = useState(true)
    const {listCartHavePrice, listCartNoPrice} = useSelector(selectDataCart)
    // let {
    //     activePromotions,
    //     unitPricePromotions,
    //     name,
    //     unitPrice,
    //     image,
    //     maxQuantity,
    //     debounceSetQuantity,
    //     quantity,
    //     amountDisplay,
    //     refPromotion,
    //     addProductToCart,
    //     promotionSelected,
    //     updateCart,
    //     isUpdate,
    //     cartItem,
    //     selectedPromotions,
    // } = useProductConfirm(params)

    const loadData = (cartItemId) => {
        if (cartItemId) {
            if (params.isCustomCartPick) {
                return {
                    typeScreen: params.typeScreen,
                    cartItem: {cartItemId: cartItemId},
                    unitPrice: params.unitPrice,
                    activePromotions: params.activePromotions,
                    name,
                    postQuantity: params.postQuantity,
                    promotionSelected: params.promotionSelected,
                    maxQuantity,
                    image: params.image,
                    postType: params.postType,
                }
            } else {
                let currentCartItem = listCartHavePrice.find(
                    (value) => value.cartItemId == cartItemId,
                )
                if (currentCartItem) {
                    return {
                        typeScreen: params.typeScreen,
                        cartItem: {cartItemId: cartItemId},
                        unitPrice: currentCartItem?.unitPrice,
                        activePromotions: currentCartItem.allPromotions,
                        name,
                        postQuantity: currentCartItem.postQuantity,
                        promotionSelected: currentCartItem.validPromotions,
                        maxQuantity,
                        image: currentCartItem.postAvatarImage?.url,
                        postType: currentCartItem.postType?.code,
                    }
                }
            }
        }
    }

    const {
        activePromotions,
        unitPricePromotions,
        name,
        unitPrice,
        image,
        maxQuantity,
        debounceSetQuantity,
        quantity,
        amountDisplay,
        refPromotion,
        addProductToCart,
        promotionSelected,
        updateCart,
        isUpdate,
        cartItem,
        selectedPromotions,
    } = useProductConfirm(loadData(params?.cartItem?.cartItemId))

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
            gestureEnabled: false,
        })
    }, [])

    const {t} = useTranslation()

    const showError = ({error_message}) => {
        showToast({
            status: 'error',
            description: error_message || t('errNetwork'),
        })
    }

    const addToStore = (total, goToCart?: boolean) => {
        showToast({
            status: 'success',
            description: t('product.addItemToCartSuccess'),
        })
        dispatch(cartActions.updateTotal(total))
        navigator?.pop?.()
        goToCart && startFeature({feature: 'Cart'})
    }

    const onPressAdd = () => {
        addProductToCart()
            .then((total) => addToStore(total))
            .catch(showError)
    }

    const onBuyNow = () => {
        addProductToCart()
            .then((total) => addToStore(total, true))
            .catch(showError)
    }

    const onPressUpdate = () => {
        navigator?.pop?.()
        // updateCart().then(onUpdateSuccess).catch(showError)
    }

    const onPressRemove = () => {
        deleteAllPromotion(cartItem.cartItemId)
            .then(async (res) => {
                // await getAllCartFromBE()
                // await setRefreshKey(!refreshKey)
                refPromotion.current?.resetSelected()
            })
            .catch((err) => {
                console.log('DASDSDSADSADSADSAd', err)
            })
    }

    const onUpdateSuccess = () => {
        // getAllCartFromBE()
        // navigator?.pop?.()
    }

    const onChangeQuantityForOnBlur = (event) => {
        const value = event.nativeEvent.text
        updatePostQuantity({
            cartItemId: cartItem.cartItemId,
            postQuantity: value,
        })
            .then((res) => {
                if (res.status == 200) {
                    debounceSetQuantity(value)
                    getAllCartFromBE()
                }
            })
            .catch((error) => {
                getAllCartFromBE()
                showToast({
                    status: 'error',
                    description: error.error_message || 'Đã có lỗi xảy ra',
                })
            })
    }

    const onChangeQuantity = (text) => {
        const value = text
        updatePostQuantity({
            cartItemId: cartItem.cartItemId,
            postQuantity: value,
        })
            .then((res) => {
                if (res.status == 200) {
                    debounceSetQuantity(value)
                    getAllCartFromBE()
                }
            })
            .catch((error) => {
                getAllCartFromBE()
                showToast({
                    status: 'error',
                    description: error.error_message || 'Đã có lỗi xảy ra',
                })
            })
    }

    const renderHeader = () => {
        return (
            <HStack style={styles.viewHeader}>
                <FastImage
                    source={getImageSource(image)}
                    style={styles.imageConfirm}
                />
                <View style={styles.flex1}>
                    <Text numberOfLines={3} style={styles.titleName}>
                        {name}
                    </Text>
                    <HStack style={styles.viewContentHeader}>
                        <View style={styles.flex1}>
                            <Text style={styles.textAmount}>
                                {amountDisplay}
                            </Text>
                        </View>
                        <QuantityButton
                            value={quantity}
                            max={maxQuantity || 9999}
                            onChange={onChangeQuantity}
                            disabled={params.isBlock}
                            onBlur={onChangeQuantityForOnBlur}
                        />
                    </HStack>
                </View>
            </HStack>
        )
    }

    const renderAddButton = () => {
        return (
            <>
                <TouchableOpacity
                    style={styles.buttonAddToCart}
                    onPress={onPressAdd}
                >
                    <IconVector
                        name="cart-plus"
                        size={Sizes[6]}
                        color={Colors.primary[600]}
                    />
                </TouchableOpacity>
                <Button
                    colorScheme={'primary'}
                    style={styles.buttonBuyNow}
                    onPress={onBuyNow}
                    flex={0.7}
                >
                    <Text color={Colors.white}>{t('product.buyNow')}</Text>
                </Button>
            </>
        )
    }

    const renderUpdateButton = () => {
        return (
            <View
                style={{
                    width: '100%',
                    height: 45,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Button
                    colorScheme={'primary'}
                    style={[styles.buttonUpdate]}
                    onPress={onPressUpdate}
                >
                    <Text color={Colors.white}>{t('product.save')}</Text>
                </Button>
                <Button
                    colorScheme={'red'}
                    style={[styles.buttonUpdate]}
                    onPress={onPressRemove}
                >
                    <Text color={Colors.white}>Bỏ chọn CTKM</Text>
                </Button>
            </View>
        )
    }

    const renderPromotion = () => {
        if (!activePromotions?.length) return null

        return (
            <PromotionComponent
                ref={refPromotion}
                canEdit
                promotionSelected={promotionSelected}
                unitPrice={unitPrice}
                listPromotions={activePromotions}
                unitPricePromotions={unitPricePromotions}
                quantity={quantity}
                cartItemId={cartItem?.cartItemId}
                disabled={params.isBlock}
            />
        )
    }

    return (
        <View style={styles.flex1}>
            <Header title={'CTKM'} onPressGoBack={() => navigator.pop()} />
            <FlatList
                style={styles.flex09}
                data={[0]}
                ListHeaderComponent={renderHeader}
                renderItem={renderPromotion}
                // onRefresh={getAllCartFromBE}
                // refreshing={false}
                // keyExtractor={(item, index) => index.toString()}
            />
            <HStack style={styles.viewBottom}>
                {isUpdate ? renderUpdateButton() : renderAddButton()}
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    flex09: {flex: 0.9},
    viewBottom: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.trueGray[100],
        height: 100,
        zIndex: 1000,
    },
    buttonAddToCart: {
        flex: 0.4,
        paddingVertical: Spacing[3],
        alignItems: 'center',
    },
    buttonBuyNow: {
        flex: 0.6,
        paddingVertical: Spacing[4],
        alignItems: 'center',
    },
    buttonUpdate: {
        flex: 1,
        marginHorizontal: Spacing[4],
    },
    titleName: {
        fontSize: FontSizes.lg,
    },
    imageConfirm: {
        width: 100,
        height: 100,
        borderWidth: 1,
        marginRight: Spacing[2],
    },
    textAmount: {
        fontSize: FontSizes.lg,
        color: Colors.red[600],
    },
    viewHeader: {
        backgroundColor: Colors.white,
        width: '100%',
        padding: Spacing[2],
        alignItems: 'center',
        marginVertical: Spacing[2],
        justifyContent: 'space-between',
    },
    viewContentHeader: {
        justifyContent: 'space-between',
        margin: Spacing[3],
        alignItems: 'center',
    },
})

export default ProductConfirm
