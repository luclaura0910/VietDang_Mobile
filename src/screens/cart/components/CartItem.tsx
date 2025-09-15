import {
    Colors,
    FontSizes,
    Radius,
    Shadows,
    Sizes,
    Spacing,
    getImageSource,
    showBottomPopup,
} from '@/common'
import {IconVector, QuantityButton} from '@/components'
import {useTranslation} from '@/core'
import {debounce} from 'lodash'
import {Checkbox, HStack, Text, View} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useImperativeHandle,
    useMemo,
} from 'react'
import {Animated, StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import {Swipeable} from 'react-native-gesture-handler'
import BottomSubPost from '../BottomSubPost'
import {useCartItem} from '../hooks/useCartItem'
import {ICartItemProps} from '../types'

const AnimatedVector = Animated.createAnimatedComponent(IconVector)

const CartItem = (props: ICartItemProps, ref: any) => {
    const {
        cartItem,
        onChangeCheck,
        onChangeQuantity,
        onDelete,
        onPressPromotion,
    } = props
    const {t} = useTranslation()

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
        productTypeCode,
        amount,
        sumAmountSubPost,
        isSelected,
        allPromotions,
        validPromotions,
        totalQuantityCartItemCartItemContract,
    } = cartItemFormat

    const isShowQuantity = useMemo(
        () =>
            isPostQuanEditable &&
            !!onChangeQuantity &&
            !cartItem?.cartItemContracts?.length,
        [],
    )

    const changeQuantity = (quantity) => {
        const id = isGroup
            ? cartItem?.subCartItems?.[0]?.cartItemId
            : cartItemId
        onChangeQuantity?.({cartItemId: id, quantity})
    }

    const debounceChangeQuantity = useCallback(
        debounce(changeQuantity, 500),
        [],
    )

    const onPressDelete = () => {
        onDelete?.(cartItemId, productTypeCode)
    }

    const onChangeSelected = (value) => {
        onChangeCheck?.({
            cartItemId,
            cartItem: cartItemFormat,
            isSelected: value,
        })
    }

    const changeQuantitySubPost = (subPostId, quantity) => {
        onChangeQuantity?.({cartItemId: subPostId, quantity})
    }

    const onPressItem = () => {
        const {cartItemContracts, subCartItems} = cartItem || {}
        if (!subCartItems?.length && !cartItemContracts?.length) return

        showBottomPopup({
            propsContent: {style: styles.backgroundBottom},
            renderContent: () => (
                <BottomSubPost
                    subPost={cartItem}
                    postQuantity={postQuantity}
                    isEdit={isShowQuantity}
                    onChangeQuantity={changeQuantitySubPost}
                />
            ),
        })
    }

    const getTotalAmountItem = () => {
        return amount + sumAmountSubPost
    }

    useImperativeHandle(ref, () => ({getTotalAmountItem}))

    const onPressGift = () => {
        onPressPromotion?.(cartItemFormat)
    }

    const renderRightActions = (_, dragX) => {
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
                    onPress={onPressDelete}
                    style={{transform: [{scale}]}}
                />
            </View>
        )
    }

    const renderButtonPromotion = useCallback(() => {
        let title = t('product.promotionPlaceholder').replace(
            '{number}',
            allPromotions?.length + '' || '0',
        )

        if (validPromotions?.length) {
            title = t('payment.promotionSelected').replace(
                '{promotion}',
                `${validPromotions?.length + '' || '0'} KM`,
            )
        }

        return (
            <TouchableOpacity
                style={styles.viewButtonPromotion}
                onPress={onPressGift}
            >
                <Text numberOfLines={1} style={styles.textPromotion}>
                    {title}
                </Text>
                <IconVector color={Colors.white} name="chevron-right" />
            </TouchableOpacity>
        )
    }, [JSON.stringify(validPromotions)])

    return (
        <HStack style={styles.container}>
            {!!onChangeCheck && (
                <Checkbox
                    value={''}
                    accessibilityLabel={cartItemId + ''}
                    style={styles.checkbox}
                    isChecked={isSelected}
                    onChange={onChangeSelected}
                />
            )}
            <View style={styles.flex1}>
                {!!allPromotions?.length && renderButtonPromotion()}
                <Swipeable
                    enabled={!!onDelete}
                    containerStyle={styles.flex1}
                    renderRightActions={renderRightActions}
                >
                    <TouchableOpacity
                        onPress={onPressItem}
                        style={styles.containerCheckBox}
                    >
                        {!!isGroupOrCombo && (
                            <View
                                style={[
                                    styles.viewLeft,
                                    {backgroundColor: bgColorLeft},
                                ]}
                            >
                                <Text numberOfLines={1} style={styles.textLeft}>
                                    {postTypeCode}
                                </Text>
                            </View>
                        )}
                        <View style={styles.viewImage}>
                            <FastImage
                                style={styles.imageItem}
                                source={getImageSource(imageURL)}
                            />
                        </View>
                        <View style={styles.viewContent}>
                            <Text bold numberOfLines={2}>
                                {name}
                            </Text>
                            {isGroup && !!subName && <Text>{subName}</Text>}
                            <View style={styles.viewAmount}>
                                <View style={styles.viewTextAmount}>
                                    <View flex={1}>
                                        <Text color={textColor}>
                                            {textAmount}
                                        </Text>
                                    </View>
                                    {!!cartItem?.cartItemContracts?.length && (
                                        <Text style={styles.contract}>
                                            {t('product.haveContract')}
                                        </Text>
                                    )}
                                </View>
                                {isShowQuantity ? (
                                    <QuantityButton
                                        value={postQuantity}
                                        max={maxQuantity || 9999}
                                        onChange={debounceChangeQuantity}
                                    />
                                ) : (
                                    <Text>{`x${
                                        totalQuantityCartItemCartItemContract ||
                                        postQuantity
                                    }`}</Text>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                </Swipeable>
            </View>
        </HStack>
    )
}

export default memo(forwardRef(CartItem))

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    container: {
        padding: Spacing[1],
        marginVertical: Spacing[1],
        alignItems: 'center',
    },
    checkbox: {
        marginHorizontal: Spacing[1],
    },
    containerCheckBox: {
        backgroundColor: Colors.white,
        borderRadius: Radius.md,
        flexDirection: 'row',
        flex: 1,
        overflow: 'hidden',
        ...Shadows[2],
    },
    viewContent: {
        flex: 1,
        marginVertical: Spacing[2],
        marginRight: Spacing[2],
    },
    imageItem: {
        width: 50,
        height: 50,
    },
    viewAmount: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    viewImage: {
        alignSelf: 'center',
        padding: Spacing[1],
        borderWidth: 1,
        borderColor: Colors.gray[300],
        borderRadius: Radius.md,
        marginVertical: Spacing[2],
        marginLeft: Spacing[1],
        marginRight: Spacing[2],
    },
    viewLeft: {
        width: '8%',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: Radius.md,
        borderBottomLeftRadius: Radius.md,
    },
    textLeft: {
        fontSize: FontSizes.sm,
        fontWeight: 'bold',
        position: 'absolute',
        textAlign: 'center',
        width: 100,
        color: Colors.white,
        textTransform: 'uppercase',
        transform: [{rotate: '-90deg'}],
    },
    viewTextAmount: {
        flex: 1,
        flexWrap: 'wrap',
    },
    viewDelete: {
        backgroundColor: Colors.red_12,
        borderRadius: Radius.md,
        marginLeft: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backgroundBottom: {
        backgroundColor: Colors.gray[200],
    },
    viewButtonPromotion: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.red_12,
        borderRadius: Radius.md,
        marginBottom: Spacing[1],
        justifyContent: 'space-between',
    },
    textPromotion: {
        flex: 1,
        marginLeft: Spacing[2],
        fontWeight: 'bold',
        color: Colors.white,
    },
    contract: {
        color: Colors.white,
        backgroundColor: Colors.pink[300],
        marginVertical: Spacing[1],
        paddingHorizontal: Spacing[3],
        borderRadius: Radius.xl,
        overflow: 'hidden',
        fontSize: FontSizes.xs,
    },
})
