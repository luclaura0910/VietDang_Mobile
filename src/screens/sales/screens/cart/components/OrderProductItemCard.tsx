import {
    ic_arrow_right,
    ic_close_modal,
    ic_dot_slide,
    icMinimize,
    icSearchBottom,
    icTicketSale,
    line1,
    line2,
} from '@/assets'
import {Colors, formatCurrency, startFeature} from '@/common'
import {BaseImage, QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Authentication} from '@/core'
import {useCartItem} from '@/screens/cart/hooks/useCartItem'
import React, {FC, memo, useEffect, useState} from 'react'
import {View, Text, StyleSheet, Alert} from 'react-native'
import {updateQuantityItem} from '../helpers'

// Define proper TypeScript interfaces
interface SubCartItem {
    name: string
    productCode?: string
    postType: {code: string}
    totalPrice: number
    postQuantity: number
    productInventoryUnit?: {name: string}
    productInventoryNumber?: number
    subCartItems: SubCartItem[]
    postAvatarImage?: {url: string}
    finalPrice?: number
}

interface OrderProductItem {
    name?: string
    productName?: string
    productCode?: string
    postType: {code: string}
    totalPrice: number
    unitPrice: number
    postQuantity: number
    subCartItems: SubCartItem[]
    productInventoryUnit?: {name: string}
    productInventoryNumber?: number
    validPromotions?: any[]
    promotionButtonTitle?: string
}

interface OrderProductItemCardProps {
    item: OrderProductItem
    onPressAddition?(): void
    isPayment?: boolean
    gotoPromotion?: (item?: any) => void
    reload?: () => void
    isBuyNow?: boolean
    gotoSubpost?: () => void
    handleDeleteCartItem?: (item: OrderProductItem) => void
}

const OrderProductItemCard: FC<OrderProductItemCardProps> = (props) => {
    const {item, gotoPromotion, isBuyNow, isDisable} = props
    const isPayment = props?.isPayment || false
    const cartItemFormat = useCartItem(item)

    const [itemProducts, setItemProducts] = useState<SubCartItem[]>([])
    const [subOptionProducts, setSubOptionProducts] = useState<
        SubCartItem[] | null
    >(null)
    const [orderItemPrice, setOrderItemPrice] = useState<number>(0)
    const [groupTotal, setGroupTotal] = useState<number>(0)
    const [singleSuboptionPrice, setSingleSuboptionPrice] = useState<number>(0)

    useEffect(() => {
        processItemData()
    }, [item])

    // Process item data based on post type
    const processItemData = () => {
        const {postType} = item

        if (postType.code === 'COMBO') {
            processComboItem()
        } else if (postType.code === 'GROUP') {
            processGroupItem()
        } else if (postType.code === 'SINGLE') {
            processSingleItem()
        }
    }

    // Process combo type items
    const processComboItem = () => {
        const productList: SubCartItem[] = []
        const subOptionList: SubCartItem[] = []
        let price = 0

        item.subCartItems.forEach((i) => {
            if (i.postType.code === 'SUB_OPTION') {
                subOptionList.push(i)
            } else {
                productList.push(i)
            }
        })

        setItemProducts(productList)

        if (subOptionList.length > 0) {
            const subProductList: SubCartItem[] = []
            subOptionList.forEach((ii) => {
                ii.subCartItems.forEach((j) => {
                    subProductList.push(j)
                    price += j.totalPrice
                })
            })

            setSubOptionProducts(
                subProductList.length > 0 ? subProductList : null,
            )
            setSingleSuboptionPrice(price)
        } else {
            setSubOptionProducts(null)
            setSingleSuboptionPrice(0)
        }
    }

    // Process group type items
    const processGroupItem = () => {
        const productList: SubCartItem[] = []
        const subOptionList: SubCartItem[] = []
        let price = 0
        let total = 0

        try {
            item.subCartItems.forEach((i) => {
                total += i.postQuantity || 0
                productList.push(i)
                price += i.totalPrice

                // transform sub items of this product to subOption
                i.subCartItems?.forEach((j) => {
                    if (j.postType.code === 'SUB_OPTION') {
                        subOptionList.push(j)
                    }
                })
            })
        } catch (error) {
            console.log('ERROR', error)
        }

        setGroupTotal(total)
        setItemProducts(productList)
        setOrderItemPrice(price)

        // map subOptionList to sub-product list
        const subProductList: SubCartItem[] = []
        subOptionList.forEach((i) => {
            subProductList.push(...i.subCartItems)
        })

        setSubOptionProducts(subProductList.length > 0 ? subProductList : null)
    }

    // Process single type items
    const processSingleItem = () => {
        const subOptionList: SubCartItem[] = []
        let totalPrice = 0

        item.subCartItems.forEach((i) => {
            if (i.postType.code === 'SUB_OPTION') {
                subOptionList.push(i)
            }
        })

        if (subOptionList.length > 0) {
            const subProductList: SubCartItem[] = []
            subOptionList.forEach((ii) => {
                ii.subCartItems.forEach((j) => {
                    subProductList.push(j)
                    totalPrice += j.totalPrice
                })
            })

            setSubOptionProducts(
                subProductList.length > 0 ? subProductList : null,
            )
            setSingleSuboptionPrice(totalPrice)
        } else {
            setSubOptionProducts(null)
            setSingleSuboptionPrice(0)
        }
    }

    // Promotion selection component
    const PromotionSelector = () => {
        if (!item.allPromotions?.length) return null

        return (
            <BaseTouchable
                style={styles.promotionContainer}
                onPress={() => {
                    if (Authentication.getAuthn().accountType === 'CUSTOMER') {
                        gotoPromotion?.(cartItemFormat)
                    } else {
                        gotoPromotion?.()
                    }
                }}
            >
                <Text style={styles.promotionText} numberOfLines={1}>
                    {item?.promotionButtonTitle || 'Chọn CTKM'}
                </Text>
                <BaseIcon size={16} source={ic_arrow_right} />
            </BaseTouchable>
        )
    }

    // Product badge component
    const ProductBadge = ({type}: {type: string}) => {
        const badgeColor = type === 'COMBO' ? Colors.blue2 : Colors.orange
        const badgeText =
            type === 'COMBO' ? 'Combo' : type === 'GROUP' ? 'GROUP' : 'Single'

        return (
            <View
                style={[styles.badgeContainer, {backgroundColor: badgeColor}]}
            >
                <Text style={styles.txtBadge}>{badgeText}</Text>
            </View>
        )
    }

    // Product header info component
    const ProductHeader = ({
        title,
    }: {
        title: string
        quantity: number
        price: number
    }) => {
        return (
            <>
                <View style={{flexDirection: 'row'}}>
                    <Text
                        style={[styles.txtItemTitle, {flex: 1, marginTop: 2}]}
                        numberOfLines={2}
                    >
                        {title}
                    </Text>
                    {item.postType.code !== 'SINGLE' && (
                        <BaseTouchable>
                            <BaseIcon size={20} source={icMinimize} />
                        </BaseTouchable>
                    )}
                </View>
            </>
        )
    }

    // Product details component
    const ProductDetails = ({
        item,
        isCombo,
    }: {
        item: SubCartItem
        isCombo?: boolean
    }) => {
        return (
            <View style={styles.detailsContainer}>
                {isBuyNow && (
                    <View>
                        <Text style={styles.txtTitleItem}>SL</Text>
                        <Text style={styles.txtSubTitleItem}>
                            {item.postQuantity || 0}
                        </Text>
                    </View>
                )}
                <View style={{width: 70}}>
                    <Text style={styles.txtTitleItem}>Mã</Text>
                    <Text style={styles.txtSubTitleItem} numberOfLines={1}>
                        {item.productCode || 0}
                    </Text>
                </View>
                <View>
                    <Text style={styles.txtTitleItem}>{`ĐVT   `}</Text>
                    <Text style={styles.txtSubTitleItem}>
                        {item.productInventoryUnit?.name || 'Cái'}
                    </Text>
                </View>
                {isCombo && (
                    <View>
                        <Text style={styles.txtTitleItem}>{`SL`}</Text>
                        <Text style={styles.txtSubTitleItem}>
                            {item.postQuantity || 'N/A'}
                        </Text>
                    </View>
                )}
                {!isBuyNow && (
                    <View>
                        <Text style={styles.txtTitleItem}>Tồn</Text>
                        <Text style={styles.txtSubTitleItem}>
                            {item.productInventoryNumber || 'N/A'}
                        </Text>
                    </View>
                )}
            </View>
        )
    }

    // Sub-options link component
    const SubOptionsLink = ({
        count,
        price,
        onPress,
    }: {
        count: number
        price: number
        onPress: () => void
    }) => {
        return (
            <BaseTouchable
                onPress={onPress}
                style={styles.subOptionsLinkContainer}
            >
                <Text style={styles.subOptionsLinkText}>
                    {`Có ${count} sản phẩm mua kèm`}
                </Text>
                {!isBuyNow && (
                    <Text style={styles.subOptionsLinkPrice}>
                        {formatCurrency(price, 'đ', false)}
                    </Text>
                )}
                <BaseIcon source={ic_arrow_right} size={14} />
            </BaseTouchable>
        )
    }

    // Sub-option product item component
    const SubOptionProductItem = ({item}: {item: SubCartItem}) => {
        return (
            <View style={styles.subOptionItemContainer}>
                <BaseImage
                    style={styles.subOptionItemImage}
                    source={{uri: item.postAvatarImage?.url}}
                />
                <View style={styles.subOptionItemDetails}>
                    <Text style={styles.subOptionItemTitle} numberOfLines={1}>
                        {item.name || ''}
                    </Text>
                    <View style={styles.subOptionItemPriceRow}>
                        <Text style={styles.subOptionItemPrice}>
                            {formatCurrency(item.finalPrice || 0, 'đ', false)}
                        </Text>
                        <View style={styles.subOptionItemDot} />

                        <Text style={styles.subOptionItemQuantityLabel}>
                            SL:
                            <Text style={{color: Colors.text3}}>
                                {` ${item.postQuantity || 1}`}
                            </Text>
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    const handleQuantityChange = (
        id: string,
        value: string,
        postId: string,
    ) => {
        if (
            itemProducts.length === 1 &&
            value == '0' &&
            item.postType.code === 'GROUP' &&
            itemProducts[0].postQuantity == 1
        ) {
            Alert.alert(
                'Thông báo',
                'Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?',
                [
                    {
                        text: 'Hủy',
                        onPress: () => {
                            props.reload?.()
                        },
                        style: 'cancel',
                    },
                    {
                        text: 'Xóa',
                        onPress: () => {
                            props?.handleDeleteCartItem?.(item)
                        },
                    },
                ],
            )
        } else {
            const data = {postQuantity: value, cartItemId: id, postId}
            if (value == '0' && isPayment) {
                Alert.alert(
                    'Thông báo',
                    'Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?',
                    [
                        {
                            text: 'Hủy',
                            onPress: () => {
                                props.reload?.()
                            },
                            style: 'cancel',
                        },
                        {
                            text: 'Xóa',
                            onPress: () => {
                                props?.handleDeleteCartItem?.(data)
                            },
                        },
                    ],
                )
            } else {
                updateQuantityItem(id, {postQuantity: value}).finally(() => {
                    props.reload?.()
                })
            }
        }
    }

    // Render single item card
    const renderSingleItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <ProductBadge type="SINGLE" />
                    </View>
                    <View style={styles.descContainer}>
                        <ProductHeader
                            title={props.item?.productName || ''}
                            quantity={props?.item?.postQuantity || 0}
                            price={props?.item?.unitPrice || 0}
                        />
                    </View>
                </View>
                <View style={{paddingHorizontal: 12}}>
                    <View style={{flexGrow: 1, marginTop: 8}}>
                        <View style={styles.priceQuantityContainer}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    props?.item?.unitPrice || 0,
                                    'đ',
                                    false,
                                )}
                            </Text>
                            {!isBuyNow && (
                                <QuantityButton
                                    disabled={isDisable}
                                    value={item.postQuantity || 1}
                                    max={9999}
                                    onChange={(value) => {
                                        handleQuantityChange(
                                            item.cartItemId,
                                            value,
                                            item.postId,
                                        )
                                    }}
                                    onBlur={(value) => {
                                        handleQuantityChange(
                                            item.cartItemId,
                                            value,
                                            item.postId,
                                        )
                                    }}
                                />
                            )}
                            {/* <Text style={styles.quantityLabel}>
                                Tổng SL:
                                <Text style={{color: Colors.text3}}>
                                    {` ${props?.item?.postQuantity || 0}`}
                                </Text>
                            </Text> */}
                        </View>
                    </View>
                    <View style={{marginTop: 4}}>
                        <ProductDetails item={item} />
                    </View>
                </View>

                {props?.item.subCartItems &&
                    props?.item.subCartItems.length > 0 && (
                        <SubOptionsLink
                            count={
                                !isBuyNow
                                    ? props?.item.subCartItems.reduce(
                                          (acc, curr) => {
                                              return (
                                                  acc +
                                                  curr?.subCartItems?.reduce(
                                                      (acc, curr) =>
                                                          acc +
                                                          curr?.postQuantity,
                                                      0,
                                                  )
                                              )
                                          },
                                          0,
                                      )
                                    : props?.item.subCount || 0
                            }
                            price={singleSuboptionPrice}
                            onPress={() => {
                                if (!isBuyNow) {
                                    startFeature({
                                        feature: 'SaleCartBundleDetail',
                                        params: {
                                            item,
                                            subOptionItems:
                                                props?.item.subCartItems,
                                        },
                                    })
                                } else {
                                    props.gotoSubpost?.()
                                }
                            }}
                        />
                    )}

                <PromotionSelector />
            </View>
        )
    }

    // Render combo item card
    const renderComboItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <ProductBadge type="COMBO" />
                    </View>
                    <View style={styles.descContainer}>
                        <ProductHeader
                            title={item.name || ''}
                            quantity={props?.item?.postQuantity || 0}
                            price={props?.item?.unitPrice || 0}
                        />
                    </View>
                </View>
                <View style={{paddingHorizontal: 12}}>
                    <View style={{flexGrow: 1, marginTop: 8}}>
                        <View style={styles.priceQuantityContainer}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    props?.item?.unitPrice || 0,
                                    'đ',
                                    false,
                                )}
                            </Text>
                            <QuantityButton
                                disabled={isDisable}
                                value={item.postQuantity || 1}
                                max={9999}
                                onChange={(value) => {
                                    handleQuantityChange(
                                        item.cartItemId,
                                        value,
                                        item.postId,
                                    )
                                }}
                                onBlur={(value) => {
                                    handleQuantityChange(
                                        item.cartItemId,
                                        value,
                                        item.postId,
                                    )
                                }}
                            />
                            {/* <Text style={styles.quantityLabel}>
                                Tổng SL:
                                <Text style={{color: Colors.text3}}>
                                    {` ${props?.item?.postQuantity || 0}`}
                                </Text>
                            </Text> */}
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {itemProducts.map((product, index) => {
                        const isLast =
                            index === itemProducts.length - 1 ||
                            itemProducts.length === 1

                        return (
                            <View
                                key={`combo-product-${index}`}
                                style={{height: 64, flexDirection: 'row'}}
                            >
                                <View style={styles.comboProductContainer}>
                                    <Text
                                        style={styles.comboProductTitle}
                                        numberOfLines={1}
                                    >
                                        {product.name}
                                    </Text>
                                    <View style={styles.comboProductDetailsRow}>
                                        <ProductDetails
                                            item={product}
                                            isCombo
                                        />
                                        <View
                                            style={{justifyContent: 'flex-end'}}
                                        >
                                            <Text
                                                style={[
                                                    styles.txtPrice,
                                                    {textAlign: 'right'},
                                                ]}
                                            >
                                                {formatCurrency(
                                                    product.totalPrice || 0,
                                                    'đ',
                                                    false,
                                                )}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )
                    })}
                </View>

                {subOptionProducts && !isPayment && (
                    <>
                        <Text style={styles.subOptionsHeader}>
                            {`${subOptionProducts.length} sản phẩm mua kèm:`}
                        </Text>
                        <View style={styles.subOptionsContainer}>
                            {subOptionProducts.map((product, index) => (
                                <SubOptionProductItem
                                    key={`sub-option-${index}`}
                                    item={product}
                                />
                            ))}
                        </View>
                    </>
                )}

                {subOptionProducts && isPayment && (
                    <SubOptionsLink
                        count={
                            !isBuyNow
                                ? subOptionProducts.reduce(
                                      (acc, curr) => acc + curr.postQuantity,
                                      0,
                                  )
                                : props?.item.subCount || 0
                        }
                        price={singleSuboptionPrice}
                        onPress={() => {
                            startFeature({
                                feature: 'SaleCartBundleDetail',
                                params: {
                                    item,
                                    subOptionItems: item.subCartItems,
                                },
                            })
                        }}
                    />
                )}

                <PromotionSelector />
            </View>
        )
    }

    // Render group item card
    const renderGroupItem = () => {
        console.log('item', item)
        return (
            <>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <ProductBadge type="GROUP" />
                    </View>
                    <View style={styles.descContainer}>
                        <ProductHeader
                            title={item.name || ''}
                            quantity={groupTotal}
                            price={orderItemPrice}
                        />
                    </View>
                </View>
                <View style={{paddingHorizontal: 12}}>
                    <View style={{flexGrow: 1, marginTop: 8}}>
                        <View style={styles.priceQuantityContainer}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    itemProducts.reduce(
                                        (acc, curr) =>
                                            acc +
                                                curr.unitPrice *
                                                    curr.postQuantity +
                                                curr.subCartItems?.reduce(
                                                    (subAcc, subCurr) =>
                                                        subAcc +
                                                            subCurr.totalPrice ||
                                                        0 +
                                                            subCurr.subCartItems?.reduce(
                                                                (
                                                                    subSubAcc,
                                                                    subSubCurr,
                                                                ) =>
                                                                    subSubAcc +
                                                                        subSubCurr.totalPrice ||
                                                                    0,
                                                                0,
                                                            ) ||
                                                        0,
                                                    0,
                                                ) || 0,

                                        0,
                                    ),
                                    'đ',
                                    false,
                                )}
                            </Text>
                            <Text style={styles.quantityLabel}>
                                Tổng SL:
                                <Text style={{color: Colors.text3}}>
                                    {itemProducts.reduce(
                                        (acc, curr) => acc + curr.postQuantity,
                                        0,
                                    )}
                                </Text>
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {itemProducts.map((product, index) => {
                        const isLast =
                            index === itemProducts.length - 1 ||
                            itemProducts.length === 1

                        // Calculate sub-options information
                        let price = 0
                        let totalQuantity = 0
                        const subOptionItems = product.subCartItems || []

                        subOptionItems.forEach((element) => {
                            if (element.postType.code === 'SUB_OPTION') {
                                let subPrice = 0
                                let subQuantity = 0

                                element.subCartItems.forEach((j) => {
                                    subPrice += j.totalPrice
                                    subQuantity += j.postQuantity
                                })

                                price += subPrice
                                totalQuantity += subQuantity
                            }
                        })

                        return (
                            <View key={`group-product-${index}`}>
                                <View
                                    style={{height: 80, flexDirection: 'row'}}
                                >
                                    {/* <View style={styles.lineContainer}>
                                        {isLast ? (
                                            <BaseImage
                                                source={line1}
                                                style={styles.lineEndImage}
                                            />
                                        ) : (
                                            <BaseImage
                                                source={line2}
                                                style={styles.lineContinueImage}
                                            />
                                        )}
                                    </View> */}
                                    <View style={styles.groupProductContainer}>
                                        <Text
                                            style={styles.groupProductTitle}
                                            numberOfLines={1}
                                        >
                                            {product.name}
                                        </Text>
                                        <View
                                            style={
                                                styles.groupProductDetailsRow
                                            }
                                        >
                                            <ProductDetails item={product} />
                                            <View
                                                style={{
                                                    justifyContent: 'flex-end',
                                                }}
                                            >
                                                <QuantityButton
                                                    disabled={isDisable}
                                                    value={
                                                        product.postQuantity ||
                                                        0
                                                    }
                                                    max={9999}
                                                    onChange={(value) => {
                                                        handleQuantityChange(
                                                            product.cartItemId,
                                                            value,
                                                            product.postId,
                                                        )
                                                    }}
                                                    onBlur={(value) => {
                                                        handleQuantityChange(
                                                            product.cartItemId,
                                                            value,
                                                            product.postId,
                                                        )
                                                    }}
                                                    min={0}
                                                />
                                                <Text
                                                    style={[
                                                        styles.txtPrice,
                                                        {textAlign: 'right'},
                                                    ]}
                                                >
                                                    {formatCurrency(
                                                        product.unitPrice || 0,
                                                        'đ',
                                                        false,
                                                    )}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                {totalQuantity > 0 && (
                                    <SubOptionsLink
                                        count={
                                            !isBuyNow
                                                ? totalQuantity
                                                : props?.item.subCount || 0
                                        }
                                        price={price}
                                        onPress={() => {
                                            startFeature({
                                                feature: 'SaleCartBundleDetail',
                                                params: {
                                                    item,
                                                    groupSelectedIndex: index,
                                                },
                                            })
                                        }}
                                    />
                                )}
                            </View>
                        )
                    })}
                </View>

                <PromotionSelector />
            </>
        )
    }

    // Render product item based on type
    const renderProductItem = () => {
        const type = item.postType?.code || ''

        if (type === 'SINGLE') {
            return renderSingleItem()
        } else if (type === 'COMBO') {
            return renderComboItem()
        } else if (type === 'GROUP') {
            return renderGroupItem()
        }

        return null
    }

    return (
        <BaseTouchable style={{alignSelf: 'stretch'}} activeOpacity={1}>
            <View style={styles.container}>{renderProductItem()}</View>
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white,
        marginVertical: 0,
        padding: 12,
        borderRadius: 12,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1,
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    imageContainer: {
        width: 64,
        height: 20,
        borderRadius: 4,
        overflow: 'hidden',
    },
    verticalLine: {
        height: 64,
        width: 2,
        left: 33.5,
        backgroundColor: Colors.border2,
        borderRadius: 2,
    },
    badgeContainer: {
        position: 'absolute',
        top: 0,
        right: 6,
        height: 20,
        width: 48,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.white,
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'flex-start',
    },
    priceQuantityContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityLabel: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
    },
    detailsContainer: {
        flexDirection: 'row',
        gap: 16,
    },
    promotionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 0,
        paddingVertical: 8,
        paddingTop: 16,
        paddingBottom: 0,
        backgroundColor: Colors.white,
    },
    promotionText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.orange,
        flex: 1,
    },
    subOptionsLinkContainer: {
        marginTop: 4,
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
        marginBottom: 4,
        marginLeft: 12,
    },
    subOptionsLinkText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.blue3,
        flexGrow: 1,
    },
    subOptionsLinkPrice: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.orange,
    },
    subOptionsHeader: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.blue3,
        marginTop: 8,
        marginLeft: 8,
    },
    subOptionsContainer: {
        flexDirection: 'column',
        gap: 12,
        padding: 8,
    },
    subOptionItemContainer: {
        flexDirection: 'row',
    },
    subOptionItemImage: {
        height: 40,
        width: 40,
        borderRadius: 4,
    },
    subOptionItemDetails: {
        marginLeft: 12,
        height: 40,
        justifyContent: 'center',
        flexShrink: 1,
    },
    subOptionItemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text3,
    },
    subOptionItemPriceRow: {
        flexDirection: 'row',
        marginTop: 4,
        alignItems: 'center',
    },
    subOptionItemPrice: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.orange,
    },
    subOptionItemDot: {
        height: 3,
        width: 3,
        borderRadius: 3,
        backgroundColor: Colors.text2,
        marginHorizontal: 4,
    },
    subOptionItemQuantityLabel: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
    },
    lineContainer: {
        width: 64,
        height: 64,
        paddingLeft: 32,
        overflow: 'hidden',
    },
    lineEndImage: {
        width: 34,
        height: 40,
        marginLeft: 2,
    },
    lineContinueImage: {
        width: 34,
        height: 65,
        marginRight: 0,
    },
    comboProductContainer: {
        flexDirection: 'column',
        flexShrink: 1,
        justifyContent: 'center',
        gap: 4,
        paddingHorizontal: 8,
    },
    comboProductTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text3,
    },
    comboProductDetailsRow: {
        marginTop: 4,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    groupProductContainer: {
        flexDirection: 'column',
        flexShrink: 1,
        justifyContent: 'center',
        gap: 4,
        paddingHorizontal: 12,
    },
    groupProductTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text3,
    },
    groupProductDetailsRow: {
        marginTop: 4,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    txtTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '500',
    },
    txtTitleItem: {
        color: Colors.text2,
        fontSize: 12,
        fontWeight: '400',
    },
    txtSubTitleItem: {
        color: Colors.text3,
        fontSize: 12,
        fontWeight: '400',
        marginTop: 2,
    },
    txtBadge: {
        fontSize: 10,
        fontWeight: '500',
        color: Colors.white2,
        overflow: 'hidden',
    },
    txtItemTitle: {
        color: Colors.text3,
        fontSize: 12,
        fontWeight: '600',
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
    },
})

export default memo(OrderProductItemCard)
