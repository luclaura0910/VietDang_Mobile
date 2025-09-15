import {
    Colors,
    Spacing,
    formatCurrency,
    getImageSource,
    showBottomPopup,
} from '@/common'
import {BaseImage, IconVector, QuantityButton} from '@/components'
import {PostTypeCode, useNavigator, useTranslation} from '@/core'
import {cartCheckoutAction, selectCartCheckoutListItem} from '@/ducks'
import ProductConfirm from '@/screens/product/ProductConfirm'
import {debounce} from 'lodash'
import {Checkbox, HStack, Text, View} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import BottomSubPost from '../BottomSubPost'
import {useCartItem} from '../hooks/useCartItem'
import {getListBundle} from '../hooks/useListBundle'
import ContractSection from './ContractSection'
import {line1, line2} from '@/assets'
interface Props {
    cartItem?: any
    onChangeQuantity?: any
    typeScreen?: 'view' | 'update'
    [key: string]: any
}

const {updateItemCheckout} = cartCheckoutAction

const CartItem = (props: Props, ref: any) => {
    const {cartItem, onChangeQuantity, typeScreen = 'update'} = props

    const {navigator} = useNavigator()

    const dispatch = useDispatch()

    const {t} = useTranslation()

    const {listItemSelected} = useSelector(selectCartCheckoutListItem)

    const cartItemFormat = useCartItem(cartItem)

    const {
        name,
        isGroup,
        cartItemId,
        isGroupOrCombo,
        textAmount,
        textColor,
        subName,
        bgColorLeft,
        postQuantity,
        postTypeCode,
        isPostQuanEditable,
        imageURL,
        maxQuantity,
        amount,
        postType,
        postAvatarImage,
        subCartItems,
        allPromotions,
        validPromotions,
        unitPrice,
        cartItemContracts,
        totalQuantityCartItemCartItemContract,
        isCombo,
        textDiscount,
    } = cartItemFormat
    // console.log('amount', amount, amountDiscount, postQuantity, sumAmountSubPost);

    const isSelected = useMemo(() => {
        return !!listItemSelected?.find?.(
            (item) => item?.cartItemId === cartItemId,
        )
    }, [listItemSelected])

    useEffect(() => {
        if (!isSelected) return
        console.log('cartItemFormat', cartItemFormat)
        dispatch(updateItemCheckout(cartItemFormat, isSelected))
    }, [JSON.stringify(cartItemFormat), isSelected])

    const titleBundle = useMemo(() => {
        let title = t('payment.selectBundle')

        const listBundle = getListBundle(subCartItems)

        if (listBundle?.length > 0) {
            const quantityBundle = listBundle?.reduce?.((total, item) => {
                return (total +=
                    item?.subCartItems?.reduce?.(
                        (totalSub, itemSub) =>
                            (totalSub += itemSub?.postQuantity || 0),
                        0,
                    ) || 0)
            }, 0)

            quantityBundle > 0 &&
                (title = t('payment.selectedBundle').replace(
                    '{quantityBundle}',
                    quantityBundle,
                ))
        }

        return title
    }, [cartItemFormat])

    const canChangeQuantity = useMemo(
        () =>
            isPostQuanEditable &&
            !!onChangeQuantity &&
            !cartItemContracts?.length,
        [],
    )

    const changeQuantity = useCallback((quantity) => {
        const id = isGroup ? subCartItems?.[0]?.cartItemId : cartItemId
        onChangeQuantity?.({cartItemId: id, quantity})
    }, [])

    const debounceChangeQuantity = useCallback(
        debounce(changeQuantity, 500),
        [],
    )

    const changeQuantitySubPost = (cartItemId, quantity) => {
        onChangeQuantity?.({cartItemId, quantity})
    }

    const debounceChangeQuantitySubPost = useCallback(
        debounce(changeQuantitySubPost, 500),
        [],
    )

    const onPressPromotion = () => {
        // const isGroup = postType?.code === PostTypeCode.GROUP
        // const cartItemIdUpdate = isGroup
        //     ? subCartItems?.[0]?.cartItemId
        //     : cartItemId
        const cartItemIdUpdate = cartItemId
        navigator?.push?.({
            screen: ProductConfirm,
            options: {title: t('confirm')},
            params: {
                typeScreen,
                cartItem: {cartItemId: cartItemIdUpdate},
                unitPrice: amount,
                activePromotions: allPromotions,
                name,
                postQuantity: postQuantity,
                promotionSelected: validPromotions,
                maxQuantity,
                image: postAvatarImage?.url,
                postType: postType?.code,
            },
        })
    }

    const onPressBundle = () => {
        if (!subCartItems?.length && !cartItemContracts?.length) return

        showBottomPopup({
            propsContent: {style: styles.backgroundBottom},
            renderContent: () => (
                <BottomSubPost
                    subPost={cartItemFormat}
                    isEdit={isPostQuanEditable}
                    onChangeQuantity={debounceChangeQuantitySubPost}
                />
            ),
        })
    }

    const onChangeCheck = (isSelected) => {
        dispatch(updateItemCheckout(cartItemFormat, isSelected))
    }

    const onPressContract = () => {
        showBottomPopup({
            renderContent: ContractSection,
            cartItemId,
            name,
            unitPrice,
            icon: postAvatarImage?.url,
            cartItemContracts,
            postQuantity,
        })
    }

    useImperativeHandle(ref, () => ({onChangeCheck}))

    const renderTitle = () => {
        return (
            <HStack flex={1}>
                {!!isGroupOrCombo && (
                    <Text
                        style={[
                            {backgroundColor: bgColorLeft},
                            styles.textGroup,
                        ]}
                    >
                        {postTypeCode}
                    </Text>
                )}
                <Text flex={1} bold numberOfLines={1}>
                    {name}
                </Text>
            </HStack>
        )
    }

    const renderContractButton = () => {
        if (!cartItemContracts?.length) return null

        let title = t('payment.contractNotSelected').replace(
            '{quantity}',
            +cartItemContracts.length + '',
        )

        if (totalQuantityCartItemCartItemContract || 0 > 0) {
            title = t('payment.contractSelected')
                .replace('{quantity}', +cartItemContracts.length + '')
                .replace(
                    '{quantitySelected}',
                    (totalQuantityCartItemCartItemContract || 0) + '',
                )
        }

        return (
            <TouchableOpacity onPress={onPressContract}>
                <Text color={Colors.purple[400]}>{title}</Text>
            </TouchableOpacity>
        )
    }

    const renderHeaderQuantity = () => {
        if (isGroup) return null
        if (canChangeQuantity) {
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
                totalQuantityCartItemCartItemContract || postQuantity
            }`}</Text>
        )
    }

    const renderAmountHeader = () => {
        return (
            <HStack>
                {textDiscount && (
                    <Text strikeThrough mr={'2'}>
                        {textAmount}
                    </Text>
                )}
                <Text style={[styles.textAmount, {color: textColor}]}>
                    {textDiscount ? textDiscount : textAmount}
                </Text>
            </HStack>
        )
    }

    const renderHeader = () => {
        return (
            // <HStack flex={1}>
            //     {typeScreen === 'update' && (
            //         <Checkbox
            //             value=""
            //             aria-label={name}
            //             isChecked={isSelected}
            //             onChange={onChangeCheck}
            //         />
            //     )}
            //     <BaseImage
            //         source={getImageSource(imageURL)}
            //         style={styles.imageItem}
            //     />
            //     <View flex={1} alignSelf={'flex-start'}>
            //         {renderTitle()}
            //         {isGroup && !!subName && (
            //             <Text numberOfLines={1}>{subName}</Text>
            //         )}
            //         {renderAmountHeader()}
            //         {renderHeaderQuantity()}
            //         {renderContractButton()}
            //     </View>
            // </HStack>

            <View style={styles.styleHeader}>
                {typeScreen === 'update' && (
                    <Checkbox
                        value=""
                        aria-label={name}
                        isChecked={isSelected}
                        onChange={onChangeCheck}
                    />
                )}
                <View style={styles.image}>
                    <BaseImage
                        source={getImageSource(imageURL)}
                        style={styles.imageItem}
                    />
                    {!!isGroupOrCombo && (
                        <View style={styles.combo}>
                            <Text style={styles.txtCombo}>{postTypeCode}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.content}>
                    <Text numberOfLines={1} style={styles.txtName}>
                        {name}
                    </Text>
                    {isGroup && !!subName && (
                        <Text numberOfLines={1} style={styles.txtSubName}>
                            {subName}
                        </Text>
                    )}
                    <View style={styles.btnAndPrice}>
                        {renderHeaderQuantity()}
                        <Text style={[styles.textAmount]}>
                            {textDiscount ? textDiscount : textAmount}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    const renderLine = (index: number) => {
        const newArr = [...(subCartItems || [])]
        if (newArr?.length === 0) return
        if (newArr?.length === 1 || newArr?.length - 1 === index) {
            return <BaseImage source={line1} style={styles.icLine1} />
        }

        return <BaseImage source={line2} style={styles.icLine2} />
    }

    const renderSubItem = (item, index) => {
        if (!subCartItems?.length && !cartItemContracts?.length) return null
        const {imageUrl, unitPrice, name: nameSubItem} = item || {}
        if (isPostQuanEditable && !isCombo) {
            return (
                <HStack key={`SubPost${index}`} style={styles.containerSubItem}>
                    <BaseImage
                        source={getImageSource(imageUrl)}
                        style={styles.iconSubPost}
                    />
                    <View style={styles.contentSubItem}>
                        <Text bold numberOfLines={1}>
                            {nameSubItem}
                        </Text>
                        <Text marginTop={1} marginBottom={1}>
                            {formatCurrency(unitPrice)}
                        </Text>
                        {isPostQuanEditable && !isCombo ? (
                            <QuantityButton
                                value={postQuantity}
                                max={maxQuantity || 9999}
                                onChange={debounceChangeQuantity}
                            />
                        ) : (
                            <Text>{`x${postQuantity}`}</Text>
                        )}
                    </View>
                </HStack>
            )
        }

        return (
            <View style={styles.isCombo}>
                <View style={styles.imageIsCombo}>{renderLine(index)}</View>
                <View style={styles.right}>
                    <View style={styles.leftSub}>
                        <Text numberOfLines={1} style={styles.txtNameSubItem}>
                            {nameSubItem}
                        </Text>
                        <Text
                            style={styles.txtPostQuantity}
                        >{`SL: ${postQuantity}`}</Text>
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
        if (!subCartItems?.length && !cartItemContracts?.length) return null

        return (
            <View style={styles.viewListSub}>
                {subCartItems?.map?.(renderSubItem)}
            </View>
        )
    }

    const renderButtonPromotion = () => {
        if (!allPromotions?.length) return null

        let title = t('product.promotionPlaceholder').replace(
            '{number}',
            allPromotions?.length + '' || '0',
        )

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
            <TouchableOpacity style={styles.viewRow} onPress={onPressPromotion}>
                <IconVector color={Colors.red[400]} name="gift" />
                <Text numberOfLines={1} style={styles.textPromotion}>
                    {title}
                </Text>
                <IconVector
                    color={Colors.black}
                    type="EvilIcons"
                    name="chevron-right"
                />
            </TouchableOpacity>
        )
    }

    const renderBundle = () => {
        let listSubCarts = subCartItems
        if (isGroup) listSubCarts = subCartItems?.[0]?.subCartItems
        if (!listSubCarts?.length) return null
        return (
            <TouchableOpacity
                style={styles.btnShowModal}
                onPress={onPressBundle}
            >
                <Text numberOfLines={1} style={styles.textBundle}>
                    {titleBundle}
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            {renderHeader()}
            {renderListSub()}
            {renderBundle()}
            {renderButtonPromotion()}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing[2],
        marginVertical: Spacing[2],
    },
    imageItem: {
        width: 64,
        height: 64,
        borderRadius: 4,
    },
    imageIsCombo: {
        marginHorizontal: 12,
        width: 64,
        marginLeft: 48,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    image: {
        marginHorizontal: 12,
    },
    textGroup: {
        color: 'white',
        paddingHorizontal: Spacing[1],
        marginRight: Spacing[1],
    },
    containerSubItem: {
        alignItems: 'center',
        // marginVertical: Spacing[2],
        marginLeft: 58,
        marginTop: 12,
    },
    iconSubPost: {
        width: 50,
        height: 50,
    },
    contentSubItem: {
        flex: 1,
        marginHorizontal: Spacing[2],
    },
    viewRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnShowModal: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textPromotion: {
        flex: 1,
        color: Colors.red[400],
        marginLeft: Spacing[2],
    },
    textBundle: {
        flex: 1,
        color: Colors.blue3,
        marginLeft: Spacing[2],
    },
    textAmount: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
    },
    backgroundBottom: {
        backgroundColor: Colors.gray[200],
    },
    viewListSub: {minHeight: 50, marginBottom: 20},
    styleHeader: {
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    combo: {
        paddingHorizontal: 4,
        backgroundColor: Colors.blue2,
        position: 'absolute',
        top: 0,
        right: 0,
        alignSelf: 'flex-start',
        borderTopRightRadius: 4,
        borderBottomLeftRadius: 4,
    },
    txtCombo: {
        fontSize: 10,
        lineHeight: 15,
        fontWeight: '500',
        color: Colors.white,
    },
    content: {
        flex: 1,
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
        marginTop: 12,
    },
    txtSubName: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text3,
    },
    isCombo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtNameSubItem: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '600',
        color: Colors.text3,
        paddingTop: 18,
    },
    txtPostQuantity: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    unitPrice: {
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
    },
    txtUnitPrice: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
    },
    right: {
        flex: 1,
        flexDirection: 'row',
    },
    leftSub: {
        flex: 1,
        height: 40,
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
})

export const CartItemV2 = memo<Props>(forwardRef(CartItem))
