import React, {useCallback, useMemo} from 'react'
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native'
import {Actionsheet} from 'native-base'
import {BaseImage, QuantityButton} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_close_modal} from '@/assets'
import {Colors, formatCurrency, showToast, startFeature} from '@/common'
import useProductConfirm from '../hooks/useProductConfirm'
import {useTranslation} from 'react-i18next'
import {cartActions, saleDraftOrderActions} from '@/ducks'
import {useDispatch, useSelector} from 'react-redux'
import {useProductDetail} from '../hooks'
import ComboSubPostModalCart from './ComboSubPostModalCart'
import {PostTypeCode} from '@/core'
import GroupSubPost from './GroupSubPost'
import ListBundledItemModal from './ListBundledItemModal'
import {getAllCartFromBE} from '@/screens/cart/helper'
import ListedCartPayment from '@/screens/cart/ListedCartPayment'
import DeliveryInformation from '@/screens/cart/DeliveryInformation'
import {INavigator} from '@/types'

interface ModalAddCartProps {
    isOpen: boolean
    onClose(): void
    params: any
    productItem: any
    isBuyNow: boolean
    navigator: INavigator
}

const ModalAddCart = (props: ModalAddCartProps) => {
    const {isOpen, onClose, params, isBuyNow, navigator} = props
    const dispatch = useDispatch()
    const {t} = useTranslation()
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )

    const {
        name,
        image,
        amountDisplay,
        addProductToCart,
        maxQuantity,
        debounceSetQuantity,
        quantity,
    } = useProductConfirm(params)

    const {
        postType,
        postSubPosts,
        refBundle,
        listBundle,
        setIdSubPost,
        idSubPost,
        getItemCompact,
        getDetailData,
    } = useProductDetail(props?.productItem)

    const showError = ({error_message}) => {
        showToast({
            status: 'error',
            description: error_message || t('errNetwork'),
        })
    }

    const addToStore = (total) => {
        showToast({
            status: 'success',
            description: t('product.addItemToCartSuccess'),
        })
        dispatch(cartActions.updateTotal(total))
        onClose()
    }

    const onPressAdd = () => {
        if (isBuyNow) {
            handleCheckout()
        } else {
            const cartItemNew = getItemCompact()
            addProductToCart(cartItemNew)
                .then((total) => {
                    addToStore(total)
                    getAllCartFromBE()
                })
                .catch(showError)
        }
    }

    const handleCheckout = async () => {
        await onClose()
        await dispatch(saleDraftOrderActions.resetCart())
        await handleSelectItem()
        await startFeature({
            feature: 'BuyNowPayment',
            params: {
                cartData: getDetailData(),
                isGotoSelectProduct: true,
                isPreparePayment: true,
                postQuantity: quantity,
            },
        })
    }

    //setup
    const setupDefaultCustomerCartPostRequestList = (
        isSelected = true,
        dataPostSubPost = null,
    ) => {
        const item = getDetailData()
        const postSubPosts = item.postSubPosts || []

        if (item.postType?.code === 'GROUP') {
            const data = (dataPostSubPost || postSubPosts).map((post) => {
                const postType = post.subPost.postType.code
                const postSubPosts = post.subPost.postSubPosts || []
                const data = postSubPosts.map((post1) => {
                    const subPostSubPosts1 = post1.subPost.postSubPosts || []
                    const data2 = subPostSubPosts1.map((post2, index2) => {
                        if (post1.isObligatory && index2 === 0) {
                            return {
                                postId: post2.subPost.id,
                                postQuantity: 1,
                                unitPrice: post2.subPost.unitPrice || 0,
                                isObligatory: post2.isObligatory,
                            }
                        }
                        return {
                            postId: post2.subPost.id,
                            postQuantity: 0,
                            unitPrice: post2.subPost.unitPrice || 0,
                            isObligatory: post2.isObligatory,
                        }
                    })
                    return {
                        postId: post1.subPost.id,
                        postQuantity:
                            postType === 'SINGLE'
                                ? data2.some((item) => item.postQuantity > 0)
                                    ? 1
                                    : 0
                                : post1.isObligatory === null ||
                                  post1.isObligatory === true
                                ? 1
                                : 0,
                        unitPrice: post1.subPost.unitPrice || 0,
                        customerCartPostRequestList: data2,
                        isObligatory: post1.isObligatory,
                    }
                })
                return {
                    postId: post.subPost.id,
                    postQuantity: isSelected ? 1 : 0,
                    customerCartPostRequestList: data,
                    unitPrice: post.subPost.unitPrice || 0,
                }
            })
            return {
                postId: item.id,
                postQuantity: 0,
                customerCartPostRequestList: data,
                categoryId: item.category?.id || null,
            }
        } else {
            const data = postSubPosts.map((post) => {
                const subPostSubPosts1 = post.subPost.postSubPosts || []
                const data2 = subPostSubPosts1.map((post2, index2) => {
                    if (post.isObligatory && index2 === 0) {
                        return {
                            postId: post2.subPost.id,
                            postQuantity: 1,
                            unitPrice: post2.subPost.unitPrice || 0,
                            isObligatory: post2.isObligatory,
                        }
                    }
                    return {
                        postId: post2.subPost.id,
                        postQuantity: 0,
                        unitPrice: post2.subPost.unitPrice || 0,
                        isObligatory: post2.isObligatory,
                    }
                })
                return {
                    postId: post.subPost.id,
                    postQuantity:
                        item.postType.code === 'SINGLE'
                            ? data2.some((item) => item.postQuantity > 0)
                                ? 1
                                : 0
                            : post.isObligatory === null ||
                              post.isObligatory === true
                            ? 1
                            : 0,
                    unitPrice: post.subPost.unitPrice || 0,
                    customerCartPostRequestList: data2,
                    isObligatory: post.isObligatory,
                }
            })
            return {
                postId: item.id,
                postQuantity: 0,
                customerCartPostRequestList: data,
                categoryId: item.category?.id || null,
            }
        }
    }

    // Handle selecting an item
    const handleSelectItem = useCallback(async () => {
        const item = getDetailData()
        const postSubPosts = item.postSubPosts || []
        const newObj = await setupDefaultCustomerCartPostRequestList(
            true,
            postSubPosts,
        )
        if (item?.postType?.code === 'GROUP') {
            newObj.customerCartPostRequestList[0].postQuantity = 1
        }

        const cartItemNew = getItemCompact()
        const customerCartPostRequestListAll =
            newObj.customerCartPostRequestList
        newObj.customerCartPostRequestList =
            cartItemNew.customerCartPostRequestList
        cartItemNew.customerCartPostRequestList.map((item, index) => {
            newObj.customerCartPostRequestList[index].unitPrice =
                customerCartPostRequestListAll.find(
                    (item1) => item1.postId === item.postId,
                )?.unitPrice
        })
        const itemSelected = {
            ...newObj,
            postQuantity: quantity !== 0 ? quantity : 1,
        }
        handleSelectData(itemSelected)
    }, [setupDefaultCustomerCartPostRequestList, quantity])

    const handleSelectData = useCallback(
        (item: any) => {
            dispatch(saleDraftOrderActions.addToCart(item))
        },
        [dispatch],
    )
    //setup

    const renderListSubPosts = () => {
        switch (postType?.code) {
            case PostTypeCode.COMBO:
                return (
                    <ComboSubPostModalCart
                        title={name}
                        listSubPosts={postSubPosts}
                    />
                )
            case PostTypeCode.GROUP:
                return (
                    <GroupSubPost
                        listSubPosts={postSubPosts}
                        setIdSubPost={setIdSubPost}
                        idSubPost={idSubPost}
                    />
                )
            default:
                return null
        }
    }

    return (
        <View>
            <Actionsheet isOpen={isOpen} onClose={onClose}>
                <KeyboardAvoidingView
                    behavior={'padding'}
                    style={{width: '100%'}}
                >
                    <Actionsheet.Content>
                        <View style={styles.informationModal}>
                            <BaseImage
                                source={{uri: image}}
                                style={styles.imgProductModal}
                            />
                            <View style={styles.nameAndPrice}>
                                <Text
                                    style={styles.txtNameModal}
                                    numberOfLines={1}
                                >
                                    {name}
                                </Text>
                                <Text style={styles.txtPriceModal}>
                                    {params?.promotionAmount
                                        ? formatCurrency(
                                              params?.promotionAmount,
                                          )
                                        : amountDisplay}
                                </Text>
                            </View>
                            <BaseTouchable onPress={onClose}>
                                <BaseIcon source={ic_close_modal} size={20} />
                            </BaseTouchable>
                        </View>

                        <ScrollView
                            style={styles.scrollView}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            bounces={false}
                        >
                            <View style={styles.listSubPosts}>
                                {renderListSubPosts()}
                            </View>
                            <View style={styles.count}>
                                <Text style={styles.txtCount} numberOfLines={1}>
                                    Số lượng
                                </Text>
                                <QuantityButton
                                    value={quantity}
                                    max={maxQuantity || 9999}
                                    min={1}
                                    onChange={debounceSetQuantity}
                                />
                            </View>
                            <ListBundledItemModal
                                ref={refBundle}
                                listBundle={listBundle}
                            />
                        </ScrollView>

                        <View style={styles.priceModal}>
                            <View style={styles.nameAndPriceModal}>
                                <Text
                                    style={styles.txtNameModal}
                                    numberOfLines={1}
                                >
                                    Tạm tính
                                </Text>
                                <Text style={styles.txtPriceModal}>
                                    {params?.promotionAmount
                                        ? formatCurrency(
                                              params?.promotionAmount,
                                          )
                                        : amountDisplay}
                                </Text>
                            </View>
                            <BaseTouchable
                                onPress={onPressAdd}
                                customStyle={styles.btnAddToCartModal}
                            >
                                <Text style={styles.txtAddCartModal}>
                                    {isBuyNow
                                        ? 'Thanh toán'
                                        : 'Thêm vào giỏ hàng'}
                                </Text>
                            </BaseTouchable>
                        </View>
                    </Actionsheet.Content>
                </KeyboardAvoidingView>
            </Actionsheet>
        </View>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        width: '100%',
    },
    informationModal: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingBottom: 30,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
    },
    priceModal: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingTop: 30,
    },
    imgProductModal: {
        width: 70,
        height: 70,
        borderRadius: 4,
    },
    nameAndPrice: {
        flex: 1,
        marginLeft: 12,
    },
    nameAndPriceModal: {
        flex: 1,
    },
    txtNameModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 9,
    },
    txtPriceModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
        marginTop: 4,
    },
    count: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        marginTop: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
        justifyContent: 'space-between',
    },
    txtCount: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    txtAddCartModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
        color: Colors.white,
    },
    btnAddToCartModal: {
        backgroundColor: Colors.orange,
        paddingHorizontal: 24,
        paddingVertical: 12.5,
        borderRadius: 12,
    },
    listSubPosts: {
        alignSelf: 'flex-start',
    },
})

export default ModalAddCart
