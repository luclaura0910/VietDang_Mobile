import {ic_checkbox, ic_un_checkbox, line1, line2} from '@/assets'
import {
    Colors,
    formatCurrency,
    getImageSource,
    Sizes,
    Spacing,
    startFeature,
} from '@/common'
import {BaseImage, IconVector, QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import TreeImage from '@/components/treeImage'
import {
    PostTypeCode,
    ProductTypeCode,
    useNavigator,
    useTranslation,
} from '@/core'
import {customRound} from '@/core/analytic/helper'
import ProductConfirm from '@/screens/product/ProductConfirm'
import {debounce, get} from 'lodash'
import {HStack, Text, View, VStack} from 'native-base'
import React, {forwardRef, memo, useCallback, useMemo, useRef} from 'react'
import {Animated, StyleSheet, TouchableOpacity} from 'react-native'
import {getTotalSubOptions} from '../helper'
import {getListBundle} from '../hooks'
import CartItemBundleNew from './CartItemBundleNew'

interface Props {
    cartItem?: any
    onChangeQuantity?: any
    typeScreen?: 'view' | 'update'
    [key: string]: any
    onChangeCheck(
        value: any,
        amount: any,
        amountDiscount: any,
        sumAmountSubPost: any,
    ): void
    deleteItem(): void
}

const AnimatedVector = Animated.createAnimatedComponent(IconVector)

const CartItemNew = (props: Props) => {
    const {t} = useTranslation()
    const {navigator} = useNavigator()
    const {
        cartItem,
        onChangeQuantity,
        typeScreen = 'update',
        onChangeCheck,
        deleteItem,
    } = props
    const swipeableRef = useRef(null)

    const isPostQuanEditable = useMemo(() => {
        let isPostQuanEditable = cartItem?.isPostQuanEditable || false
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const realPost = get(cartItem?.subCartItems, '[0]', {}) as any
            isPostQuanEditable = realPost?.isPostQuanEditable
        }
        return isPostQuanEditable
    }, [
        cartItem?.isPostQuanEditable,
        cartItem?.postType?.code,
        cartItem?.subCartItems,
    ])

    const postQuantity = useMemo(() => {
        let postQuantity = cartItem?.postQuantity || 0
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const realPost = get(cartItem?.subCartItems, '[0]', {}) as any
            postQuantity = realPost?.postQuantity
        }
        return postQuantity
    }, [
        cartItem?.postQuantity,
        cartItem?.postType?.code,
        cartItem?.subCartItems,
    ])

    const amountBottom = useMemo(() => {
        let amountBottom = cartItem?.unitPricePromotion || cartItem?.unitPrice
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const realPost = get(cartItem?.subCartItems, '[0]', {}) as any
            amountBottom = realPost?.unitPrice
        }
        return amountBottom
    }, [
        cartItem?.unitPricePromotion,
        cartItem?.unitPrice,
        cartItem?.postType?.code,
        cartItem?.subCartItems,
    ])
    const maxQuantity = useMemo(() => {
        let maxQuantity = cartItem?.maxQuantity || 9999
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const realPost = get(cartItem?.subCartItems, '[0]', {}) as any
            maxQuantity = realPost?.maxQuantity || 9999
        }
        return maxQuantity
    }, [
        cartItem?.postQuantity,
        cartItem?.postType?.code,
        cartItem?.subCartItems,
    ])

    const renderPostTypeCode = () => {
        const postTypeCode = cartItem?.postType?.code || 'SINGLE'
        const bColor =
            postTypeCode === 'SINGLE'
                ? Colors.blue2
                : postTypeCode === 'COMBO'
                ? Colors.blue2
                : Colors.orange2
        if (
            cartItem?.postType?.code ||
            PostTypeCode.GROUP ||
            cartItem?.postType?.code ||
            PostTypeCode.COMBO
        ) {
            return (
                <View style={[styles.combo, {backgroundColor: bColor}]}>
                    <Text style={styles.txtCombo}>{postTypeCode}</Text>
                </View>
            )
        }
        return
    }

    const deleteCartItem = useCallback((cartId) => {}, [])

    const changeQuantity = useCallback(
        (quantity, index: number | null = null) => {
            const id =
                cartItem?.postType?.code === PostTypeCode.GROUP
                    ? cartItem?.subCartItems?.[index ?? 0]?.cartItemId
                    : cartItem?.cartItemId
            onChangeQuantity?.({cartItemId: id, quantity})
        },
        [],
    )

    const validPromotions = useMemo(() => {
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            return get(cartItem?.subCartItems, '[0].validPromotions', [])
        } else return get(cartItem, 'validPromotions', [])
    }, [cartItem?.postType?.code, cartItem?.subCartItems])

    const debounceChangeQuantity = useCallback(
        debounce(changeQuantity, 300),
        [],
    )

    const renderHeaderQuantity = () => {
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            return null
        }
        if (
            isPostQuanEditable &&
            onChangeQuantity &&
            !cartItem?.cartItemContracts?.length
        ) {
            return (
                <QuantityButton
                    value={postQuantity}
                    max={maxQuantity || 9999}
                    onChange={debounceChangeQuantity}
                />
            )
        }
        return (
            <Text>{`x${
                cartItem?.totalQuantityCartItemCartItemContract || postQuantity
            }`}</Text>
        )
    }

    const renderSubName = () => {
        const subName =
            Array.isArray(cartItem?.subCartItems) &&
            cartItem?.subCartItems.length > 0
                ? get(cartItem?.subCartItems as any, '[0].name')
                : ''
        if (cartItem?.postType?.code || (PostTypeCode.GROUP && !!subName)) {
            return (
                <Text numberOfLines={1} style={styles.txtSubName}>
                    {subName}
                </Text>
            )
        }
        return <View />
    }

    const amount = useMemo(() => {
        let amount = cartItem?.unitPricePromotion || cartItem?.unitPrice
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const realPost = get(cartItem?.subCartItems, '[0]', {}) as any
            amount = realPost?.unitPrice
        }
        return amount
    }, [
        cartItem?.postType?.code,
        cartItem?.subCartItems,
        cartItem?.unitPricePromotion,
        cartItem?.unitPrice,
    ])
    const discountPost = useMemo(() => {
        let discountPost = 0
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const validPromotions = get(
                cartItem?.subCartItems,
                '[0].validPromotions',
                [],
            )
            const find = validPromotions.find(
                (promotion) => !!promotion?.postDiscount,
            )
            if (find) {
                discountPost = find.postDiscount
            }
        }
        const validPromotions = get(cartItem, 'validPromotions', [])
        const find = validPromotions.find(
            (promotion) => !!promotion?.postDiscount,
        )
        if (find) {
            discountPost = find.postDiscount
        }
        return discountPost
    }, [cartItem?.postType?.code, cartItem?.subCartItems])

    const amountDiscount = useMemo(() => {
        let amountDiscount = 0
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            const validPromotions = get(
                cartItem?.subCartItems,
                '[0].validPromotions',
                [],
            )
            const find = validPromotions.find(
                (promotion) => !!promotion?.postDiscount,
            )
            if (find) {
                amountDiscount = (amount * (100 - discountPost)) / 100
            }
        }
        const validPromotions = get(cartItem, 'validPromotions', [])
        const find = validPromotions.find(
            (promotion) => !!promotion?.postDiscount,
        )
        if (find) {
            amountDiscount = (amount * (100 - discountPost)) / 100
        }
        return amountDiscount
    }, [cartItem?.postType?.code, cartItem?.subCartItems])

    const sumAmountSubPost = useMemo(() => {
        const listSub = cartItem?.subCartItems?.filter?.(
            (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
        ) as any[]
        const sumAmountSubPost = getTotalSubOptions(listSub)
        return sumAmountSubPost
    }, [cartItem?.subCartItems])

    const renderAmount = () => {
        if (cartItem?.postType?.code === PostTypeCode.GROUP) {
            // const textDiscount = amountDiscount
            //     ? formatCurrency(amountDiscount)
            //     : ''
            let textAmount = t('payment.waitPriceReport')
            const isHaveUnitPrice =
                cartItem?.productTypeCode === ProductTypeCode.HAS_UNIT_PRICE

            const filteredCartItems = cartItem?.subCartItems.filter(
                (element) => element.postType.code !== 'SUB_OPTION',
            )

            const calculateSubPosts = filteredCartItems.reduce(
                (total, item) => {
                    return (total += item.postQuantity * item.unitPrice)
                },
                0,
            )

            const validPromotions = cartItem.validPromotions.filter(
                (item) => item?.promotionType?.code === 'DISCOUNT',
            )
            const calculateValidPromotions =
                calculateSubPosts -
                customRound(
                    calculateSubPosts *
                        ((validPromotions?.[0]?.postDiscount || 0) / 100),
                )

            const textDiscount = calculateValidPromotions
                ? formatCurrency(calculateValidPromotions)
                : ''

            if (isHaveUnitPrice) {
                textAmount = formatCurrency(calculateSubPosts)
                if (sumAmountSubPost > 0) {
                    textAmount += ''
                }
            }
            return (
                <Text style={[styles.textAmount]}>
                    {/* {textAmount} */}
                    {textDiscount ? textDiscount : textAmount}
                </Text>
            )
        }

        if (cartItem?.postType?.code === PostTypeCode.COMBO) {
            return (
                <Text style={[styles.textAmount]}>
                    {formatCurrency(
                        cartItem?.unitPrice * cartItem.postQuantity,
                    )}
                </Text>
            )
        }

        const textDiscount = amountDiscount
            ? formatCurrency(amountDiscount)
            : ''
        let textAmount = t('payment.waitPriceReport')
        const isHaveUnitPrice =
            cartItem?.productTypeCode === ProductTypeCode.HAS_UNIT_PRICE
        if (isHaveUnitPrice) {
            textAmount = formatCurrency(amount)
            if (sumAmountSubPost > 0) {
                textAmount += ''
            }
        }
        return (
            <Text style={[styles.textAmount]}>
                {/* {textDiscount ? textDiscount : textAmount} */}
                {formatCurrency(cartItem?.unitPrice)}
            </Text>
        )
    }
    const renderHeader = () => {
        return (
            <View style={[styles.styleHeader]}>
                {typeScreen === 'update' && (
                    <BaseTouchable
                        onPress={() =>
                            onChangeCheck(
                                !!cartItem?.isSelected,
                                amount,
                                amountDiscount,
                                sumAmountSubPost,
                            )
                        }
                    >
                        <BaseIcon
                            size={24}
                            source={
                                cartItem?.isSelected
                                    ? ic_checkbox
                                    : ic_un_checkbox
                            }
                        />
                    </BaseTouchable>
                )}
                <View style={styles.image}>
                    <BaseImage
                        source={getImageSource(cartItem?.postAvatarImage?.url)}
                        style={styles.imageItem}
                    />
                    {renderPostTypeCode()}
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} style={styles.txtName}>
                        {cartItem?.name}
                    </Text>
                    {/* {renderSubName()} */}
                    <View style={styles.btnAndPrice}>
                        {renderAmount()}
                        {renderHeaderQuantity()}
                    </View>
                </View>
            </View>
        )
    }

    const renderLine = (index: number) => {
        const newArr = [...(cartItem?.subCartItems || [])]
        if (newArr?.length === 0) return
        if (newArr?.length === 1 || newArr?.length - 1 === index) {
            return <BaseImage source={line1} style={styles.icLine1} />
        }

        return <BaseImage source={line2} style={styles.icLine2} />
    }

    const renderSubItem = (item, index) => {
        if (
            !cartItem?.subCartItems?.length &&
            !cartItem?.cartItemContracts?.length
        )
            return null
        const {
            cartItemId,
            imageUrl,
            unitPrice,
            name: nameSubItem,
            postQuantity: subPostQuantity,
            productInventoryUnit,
        } = item || {}
        const postImageUrl = item.postAvatarImage?.url || ''

        const filteredCartItems = cartItem?.subCartItems.filter(
            (element) => element.postType.code !== 'SUB_OPTION',
        )
        const newArr = [...(filteredCartItems || [])]
        const isLast = newArr?.length === 1 || newArr?.length - 1 === index

        if (
            isPostQuanEditable &&
            cartItem?.postType?.code !== PostTypeCode.COMBO
        ) {
            const {subCartItems: subItems} = item || {}
            return (
                <HStack
                    key={`SubPost${index}`}
                    style={[styles.containerSubItem]}
                >
                    {/* <BaseImage
                        source={getImageSource(postImageUrl)}
                        style={styles.iconSubPost}
                    /> */}
                    <View style={[styles.iconSubPost, {height: '100%'}]}>
                        <TreeImage type={isLast ? 'last' : 'middle'} />
                    </View>
                    <VStack style={{flexShrink: 1}}>
                        <View
                            style={[
                                styles.contentSubItem,
                                {flexDirection: 'row'},
                            ]}
                        >
                            <View style={{flexShrink: 1, flexGrow: 1}}>
                                <Text
                                    numberOfLines={1}
                                    style={{fontSize: 14, fontWeight: '500'}}
                                >
                                    {nameSubItem}
                                </Text>
                                <View style={{flexDirection: 'row'}}>
                                    <View style={{width: 50}}>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                            }}
                                        >
                                            ĐVT
                                        </Text>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                            }}
                                        >
                                            {productInventoryUnit?.name ??
                                                'N/A'}
                                        </Text>
                                    </View>
                                    <View style={{width: 70}}>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                            }}
                                        >
                                            Mã
                                        </Text>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                            }}
                                        >
                                            {cartItemId ?? 'N/A'}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            <View style={{alignItems: 'flex-end'}}>
                                {isPostQuanEditable &&
                                cartItem?.postType?.code !==
                                    PostTypeCode.COMBO ? (
                                    <QuantityButton
                                        value={subPostQuantity}
                                        max={maxQuantity || 9999}
                                        onChange={(value, _) => {
                                            debounceChangeQuantity(value, index)
                                        }}
                                    />
                                ) : (
                                    <Text>{`x${subPostQuantity}`}</Text>
                                )}
                                <Text
                                    marginTop={1}
                                    marginBottom={1}
                                    style={{color: Colors.orange}}
                                >
                                    {formatCurrency(unitPrice)}
                                </Text>
                            </View>
                        </View>
                        {subItems.length > 0 && (
                            <TouchableOpacity
                                style={[styles.btnShowModal]}
                                onPress={() => onPressBundleGroup(item, index)}
                            >
                                <Text
                                    numberOfLines={1}
                                    style={[styles.textBundle]}
                                >
                                    {`Có ${subItems.length} sản phẩm mua kèm`}
                                </Text>
                                <IconVector
                                    color={Colors.black}
                                    type="EvilIcons"
                                    name="chevron-right"
                                />
                            </TouchableOpacity>
                        )}
                    </VStack>
                </HStack>
            )
        }

        return (
            <View style={styles.isCombo}>
                <View style={[styles.imageIsCombo]}>
                    {/* {renderLine(index)} */}
                    <TreeImage type={isLast ? 'last' : 'middle'} />
                </View>
                <View
                    style={[
                        styles.right,
                        {gap: 8, paddingVertical: 8, paddingRight: 8},
                    ]}
                >
                    <View
                        style={[styles.leftSub, {flexGrow: 1, flexShrink: 1}]}
                    >
                        <Text numberOfLines={1} style={styles.txtNameSubItem}>
                            {nameSubItem}
                        </Text>
                        <View style={{flexGrow: 1, flexDirection: 'row'}}>
                            {/* <Text
                                style={styles.txtPostQuantity}
                            >{`SL: ${subPostQuantity}`}</Text> */}
                            <View style={{width: 50}}>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    SL
                                </Text>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    {subPostQuantity ?? 1}
                                </Text>
                            </View>
                            <View style={{width: 50}}>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    ĐVT
                                </Text>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    {productInventoryUnit?.name ?? 'N/A'}
                                </Text>
                            </View>
                            <View style={{width: 70}}>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    Mã
                                </Text>
                                <Text style={{fontSize: 12, fontWeight: '400'}}>
                                    {cartItemId ?? 'N/A'}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.unitPrice}>
                        <Text style={styles.txtUnitPrice}>
                            {formatCurrency(unitPrice)}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    const renderListSub = () => {
        if (
            !cartItem?.subCartItems?.length &&
            !cartItem?.cartItemContracts?.length
        )
            return <View style={{height: 8}} />
        const filteredCartItems = cartItem?.subCartItems.filter(
            (element) => element.postType.code !== 'SUB_OPTION',
        )
        if (filteredCartItems.length === 0) return <View style={{height: 8}} />
        return (
            <View style={styles.viewListSub}>
                {filteredCartItems.map?.(renderSubItem)}
            </View>
        )
    }

    const titleBundle = useMemo(() => {
        let title = t('payment.selectBundle')
        let q = 0

        const listBundle = getListBundle(cartItem?.subCartItems)

        if (listBundle?.length > 0) {
            const quantityBundle = listBundle?.reduce?.((total, item) => {
                return (total +=
                    item?.subCartItems?.reduce?.(
                        (totalSub, itemSub) =>
                            (totalSub += itemSub?.postQuantity || 0),
                        0,
                    ) || 0)
            }, 0)

            q = quantityBundle

            quantityBundle > 0 &&
                (title = t('payment.selectedBundle').replace(
                    '{quantityBundle}',
                    quantityBundle,
                ))
        }

        return {title, q}
    }, [cartItem?.subCartItems])

    const changeQuantitySubPost = (cartItemId, quantity) => {
        onChangeQuantity?.({cartItemId, quantity})
    }

    const debounceChangeQuantitySubPost = useCallback(
        debounce(changeQuantitySubPost, 500),
        [],
    )

    const onPressBundleGroup = (item, index) => {
        if (cartItem.postType.code === 'GROUP') {
            navigator?.present?.({
                screen: CartItemBundleNew,
                options: {headerShown: false},
                params: {
                    item: cartItem,
                    groupSelectedIndex: index,
                },
            })
        }
    }

    const onPressBundle = () => {
        if (
            !cartItem?.subCartItems?.length &&
            !cartItem?.cartItemContracts?.length
        )
            return
        if (cartItem.postType.code !== 'GROUP') {
            navigator?.present?.({
                screen: CartItemBundleNew,
                options: {headerShown: false},
                params: {
                    item: cartItem,
                    subOptionItems: cartItem.subCartItems,
                },
            })
        }

        // showBottomPopup({
        //     propsContent: {style: styles.backgroundBottom},
        //     renderContent: () => (
        //         <BottomSubPost
        //             subPost={{subCartItems: cartItem?.subCartItems}}
        //             isEdit={isPostQuanEditable}
        //             onChangeQuantity={debounceChangeQuantitySubPost}
        //         />
        //     ),
        // })

        /*
        navigator?.present?.({
            screen: ProductConfirm,
            options: {title: t('confirm')},
            params: {
                typeScreen,
                cartItem: {cartItemId: cartItemIdUpdate},
                unitPrice: amountBottom,
                activePromotions: cartItem?.allPromotions,
                name: cartItem?.name,
                postQuantity: postQuantity,
                promotionSelected: validPromotions,
                maxQuantity,
                image: cartItem?.postAvatarImage?.url,
                postType: cartItem?.postType?.code,
            },
        })
        */
    }

    const renderBundle = () => {
        let listSubCarts = cartItem?.subCartItems
        if (cartItem?.postType?.code === PostTypeCode.GROUP)
            // listSubCarts = cartItem?.subCartItems?.[0]?.subCartItems
            return null
        if (!listSubCarts?.length) return null
        if (titleBundle.q === 0) return null
        return (
            <TouchableOpacity
                style={styles.btnShowModal}
                onPress={onPressBundle}
            >
                <Text numberOfLines={1} style={styles.textBundle}>
                    {titleBundle.title}
                </Text>
                <IconVector
                    color={Colors.black}
                    type="EvilIcons"
                    name="chevron-right"
                />
            </TouchableOpacity>
        )
    }

    const onPressPromotion = () => {
        // const isGroup = cartItem?.postType?.code === PostTypeCode.GROUP
        // const cartItemIdUpdate = isGroup
        //     ? cartItem?.subCartItems?.[0]?.cartItemId
        //     : cartItem?.cartItemId
        const cartItemIdUpdate = cartItem?.cartItemId
        // navigator?.push?.({
        //     screen: ProductConfirm,
        //     options: {title: t('confirm')},
        //     params: {
        //         typeScreen,
        //         cartItem: {cartItemId: cartItemIdUpdate},
        //         unitPrice: amountBottom,
        //         activePromotions: cartItem?.allPromotions,
        //         name: cartItem?.name,
        //         postQuantity: postQuantity,
        //         promotionSelected: validPromotions,
        //         maxQuantity,
        //         image: cartItem?.postAvatarImage?.url,
        //         postType: cartItem?.postType?.code,
        //     },
        // })
        startFeature({
            feature: 'SelectPromotion',
            params: {
                dataItemCart: cartItem,
                allCart: [],
                cartId: cartItemIdUpdate,
                isMainCart: true,
            },
        })
    }

    const renderButtonPromotion = () => {
        let hasPromotion = false

        // if (!cartItem?.allPromotions?.length) return null
        if (cartItem?.allPromotions?.length > 0) hasPromotion = true
        if (cartItem?.postType.code === 'GROUP') {
            const subItems = cartItem?.subCartItems ?? []
            subItems.forEach((element) => {
                if (
                    element.postType.code !== 'SUB_OPTION' &&
                    element.allPromotions?.length > 0
                )
                    hasPromotion = true
            })
        }

        if (!hasPromotion) return null

        let title = t('product.promotionPlaceholder').replace(
            '{number}',
            cartItem?.allPromotions?.length + '' || '0',
        )

        let title2 = 'Chọn CTKM'

        if (cartItem.promotionButtonTitle) {
            title2 = cartItem.promotionButtonTitle
        }

        if (validPromotions?.length) {
            const nameGift =
                validPromotions?.length === 1
                    ? validPromotions[0].title || ''
                    : `${validPromotions?.length + '' || '0'} KM`

            title = t('payment.promotionSelected').replace(
                '{promotion}',
                nameGift,
            )
        }

        return (
            <TouchableOpacity
                style={[styles.viewRow]}
                onPress={onPressPromotion}
            >
                {/* <IconVector color={Colors.red[400]} name="gift" /> */}
                <Text numberOfLines={1} style={styles.textPromotion}>
                    {title2}
                </Text>
                <IconVector
                    color={Colors.black}
                    type="EvilIcons"
                    name="chevron-right"
                />
            </TouchableOpacity>
        )
    }

    const renderRightActions = (_, dragX, swipeable) => {
        const scale = dragX.interpolate({
            inputRange: [-100, 0],
            outputRange: [1, 0],
            extrapolate: 'clamp',
        })

        return (
            <View style={styles.viewDelete}>
                <AnimatedVector
                    size={Sizes[12]}
                    color={Colors.white}
                    name={'delete'}
                    type={'AntDesign'}
                    onPress={() => {
                        deleteItem()
                        swipeableRef?.current?.close()
                    }}
                    style={{transform: [{scale}]}}
                />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {/* <Swipeable
                // enabled={!!deleteItem}
                renderRightActions={renderRightActions}
                ref={swipeableRef}
            > */}
            {renderHeader()}
            {renderListSub()}
            {/* </Swipeable> */}

            {renderBundle()}
            {renderButtonPromotion()}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing[2],
        marginVertical: Spacing[2],
        backgroundColor: Colors.gray[100],
    },
    styleHeader: {
        paddingHorizontal: 4,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    imageItem: {
        width: 64,
        height: 64,
        borderRadius: 4,
    },
    image: {
        marginHorizontal: 12,
    },
    combo: {
        paddingHorizontal: 4,
        backgroundColor: Colors.blue2,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        alignSelf: 'flex-start',
        borderRadius: 4,
    },
    txtCombo: {
        fontSize: 10,
        lineHeight: 15,
        fontWeight: '500',
        color: Colors.white,
        textAlign: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    txtName: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        color: Colors.text3,
    },
    btnAndPrice: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: 8,
    },
    txtSubName: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text3,
    },
    textAmount: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
    },
    viewListSub: {minHeight: 50, marginBottom: 20},
    containerSubItem: {
        alignItems: 'center',
        // marginVertical: Spacing[2],
        marginLeft: 40,
        // marginTop: 12,
    },
    iconSubPost: {
        width: 64,
        height: 64,
    },
    contentSubItem: {
        flex: 1,
        marginHorizontal: Spacing[2],
        paddingVertical: 12,
    },
    isCombo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageIsCombo: {
        marginHorizontal: 12,
        width: 64,
        marginLeft: 40,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    right: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    leftSub: {
        // flex: 1,
        height: 60,
    },
    icLine1: {
        width: 34,
        height: 40.35,
    },
    icLine2: {
        width: 34,
        height: 58,
        marginRight: 3,
    },
    txtNameSubItem: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text3,
        // paddingTop: 18,
    },
    txtPostQuantity: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    unitPrice: {
        // flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
    },
    txtUnitPrice: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.orange,
    },
    btnShowModal: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textBundle: {
        flex: 1,
        color: Colors.blue3,
        marginLeft: Spacing[2],
    },
    backgroundBottom: {
        backgroundColor: Colors.gray[200],
    },
    viewRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textPromotion: {
        flex: 1,
        color: Colors.red[400],
        marginLeft: Spacing[2],
    },
    viewDelete: {
        backgroundColor: Colors.red_12,
        marginLeft: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export const CartItemV2New = memo<Props>(forwardRef(CartItemNew))
