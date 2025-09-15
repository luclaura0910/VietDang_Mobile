/* eslint-disable react/jsx-key */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-native/no-inline-styles  */
// eslint-disable-next-line react/jsx-key

import {
    ic_arrow_right,
    ic_bin,
    ic_checkbox,
    ic_checkbox_disabled,
    ic_close_modal,
    ic_dot_slide,
    ic_un_checkbox,
    icMinimize,
    icPhone,
    icSearchBottom,
    icTicketSale,
    line1,
    line2,
} from '@/assets'
import {
    Colors,
    formatCurrency,
    showToast,
    Spacing,
    startFeature,
} from '@/common'
import {BaseImage, QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, Checkbox, HStack} from 'native-base'
import {useCallback, useEffect, useState} from 'react'
import {View, Text, StyleSheet, ActivityIndicator, Alert} from 'react-native'
import {
    cartUpdateItemQuantity,
    deleteCartItem,
    getPickCartDetail,
} from '../screens/cart/helpers'
import {SwipeListView} from 'react-native-swipe-list-view'
import {debounce} from 'lodash'

interface CartItemCardProps {
    cart: any
    onPressAddition?(): void
    onChangeCheck?(check: boolean, cart: any): void
    onChangeProductList?(cart: any): void
    checkEnabled: boolean
}

const CartItemCard = (props: CartItemCardProps) => {
    const {
        cart,
        onPressAddition,
        onChangeCheck,
        onChangeProductList,
        checkEnabled,
    } = props

    const [loading, setLoading] = useState<boolean>(true)
    const [cartItems, setCartItems] = useState<any[]>([])
    const [customer, setCustomer] = useState(cart.customer)

    const [checked, setChecked] = useState(false)
    const [cartData, setCartData] = useState(cart)

    useEffect(() => {
        console.log('useEffect checked', cart.cartItemId)
        onChangeCheck?.(checked, cartData)
    }, [checked])

    const loadCartDetail = (loading: boolean = true) => {
        getPickCartDetail(cart.id, loading)
            .then(({response}) => {
                setLoading(false)

                const {cartItems, customer} = response || {}
                const newList = cartItems.map((i) => {
                    return {...i, ...{key: `${i.cartItemId}`}}
                })
                setCartItems(newList || [])
                setCustomer(customer)
                setCartData(response)
            })
            .catch(() => {
                setLoading(false)
            })
    }

    useEffect(() => {
        loadCartDetail(false)
    }, [cart])

    useEffect(() => {
        onChangeProductList?.(cartData)
    }, [cartData])

    const [confirmingItem, setConfirmingItem] = useState<any | null>(null)
    const agreeDeleteCallback = () => {
        setShowDeleteConfirmation(false)

        if (confirmingItem) {
            debounceDelete(confirmingItem)
        }
    }

    const disagreeDeleteCallback = () => {
        setShowDeleteConfirmation(false)

        setConfirmingItem(null)
        loadCartDetail()
    }

    const updateSingleItemQuantity = (item, newQuantity) => {
        if (newQuantity == 0) {
            setConfirmingItem(item)
            setShowDeleteConfirmation(true)
            // onChangeProductList?.(cart)

            return
        }
        cartUpdateItemQuantity(item.cartItemId, newQuantity)
            .then(() => {
                loadCartDetail()
                // onChangeProductList?.(cart)
            })
            .catch(() => {
                loadCartDetail()
            })
    }

    const renderSingleItem = (item, index) => {
        return (
            <View
                style={{backgroundColor: Colors.backgroundColor4, padding: 12}}
            >
                <View style={styles.bodyContainer}>
                    <BaseTouchable style={{marginTop: 2}} activeOpacity={1}>
                        <BaseIcon
                            size={16}
                            source={
                                checkEnabled
                                    ? checked
                                        ? ic_checkbox
                                        : ic_un_checkbox
                                    : ic_checkbox_disabled
                            }
                        />
                    </BaseTouchable>
                    <View style={styles.imageContainer}>
                        <View
                            style={[
                                styles.badgeContainer,
                                {backgroundColor: Colors.orange},
                            ]}
                        >
                            <Text style={styles.txtBadge}>Single</Text>
                        </View>
                    </View>
                    <View style={styles.descContainer}>
                        <View style={{flexDirection: 'row'}}>
                            <Text
                                style={[styles.txtItemTitle, {flex: 1}]}
                                numberOfLines={2}
                            >
                                {item.name}
                            </Text>
                        </View>
                        <View style={{flexGrow: 1, marginTop: 8}}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={styles.txtPrice}>
                                    {formatCurrency(item?.totalPrice || 0)}
                                </Text>
                                <QuantityButton
                                    value={item.postQuantity}
                                    max={10}
                                    disabled={!checkEnabled}
                                    onChange={(value, type) => {
                                        updateSingleItemQuantity(item, value)
                                    }}
                                />
                            </View>
                        </View>
                        <View
                            style={{
                                marginTop: 4,
                                flexDirection: 'row',
                                width: '100%',
                                justifyContent: 'space-between',
                            }}
                        >
                            <View
                                style={{
                                    flexDirection: 'row',
                                    gap: 16,
                                }}
                            >
                                <View style={{width: 70}}>
                                    <Text style={styles.txtTitleItem}>Mã</Text>
                                    <Text style={styles.txtSubTitleItem}>
                                        {item.cartItemId || 0}
                                    </Text>
                                </View>
                                <View>
                                    <Text style={styles.txtTitleItem}>
                                        {`ĐVT   `}
                                    </Text>
                                    <Text style={styles.txtSubTitleItem}>
                                        {item.productInventoryUnit?.name ||
                                            'Cái'}
                                    </Text>
                                </View>
                                <View>
                                    <Text style={styles.txtTitleItem}>Tồn</Text>
                                    <Text style={styles.txtSubTitleItem}>
                                        {item.productInventoryNumber || '0'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        )
    }

    const updateComboItemQuantity = (item, newQuantity) => {
        if (newQuantity == 0) {
            setConfirmingItem(item)
            setShowDeleteConfirmation(true)
            onChangeProductList?.(cart)

            return
        }

        cartUpdateItemQuantity(item.cartItemId, newQuantity)
            .then(() => {
                loadCartDetail()
                onChangeProductList?.(cart)
            })
            .catch(() => {
                loadCartDetail()
            })
    }
    const renderComboItem = (item, index) => {
        return (
            <ComboItem
                item={item}
                index={index}
                checked={checked}
                checkEnabled={checkEnabled}
                quantityCallback={updateComboItemQuantity}
            />
        )
    }

    const updateGroupItemQuantity = (item, newQuantity) => {
        if (newQuantity == 0) {
            setConfirmingItem(item)
            setShowDeleteConfirmation(true)
            onChangeProductList?.(cart)

            return
        }

        cartUpdateItemQuantity(item.cartItemId, newQuantity)
            .then(() => {
                loadCartDetail()
                onChangeProductList?.(cart)
            })
            .catch(() => {
                loadCartDetail()
            })
    }
    const renderGroupItem = (item, index) => {
        return (
            <GroupItem
                item={item}
                index={index}
                checked={checked}
                checkEnabled={checkEnabled}
                quantityCallback={updateGroupItemQuantity}
            />
        )
    }

    const renderProductItem = ({item, index}) => {
        if (item.postType.code === 'SINGLE') {
            return renderSingleItem(item, index)
        } else if (item.postType.code === 'COMBO') {
            return renderComboItem(item, index)
        } else if (item.postType.code === 'GROUP') {
            return renderGroupItem(item, index)
        }
        return (
            <View
                style={{
                    height: 50,
                    padding: 12,
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    backgroundColor: Colors.backgroundColor4,
                }}
            >
                <Text>{item.postType.code}</Text>
            </View>
        )
    }

    const closeRow = (rowMap, rowKey) => {
        if (rowMap[rowKey]) {
            rowMap[rowKey].closeRow()
        }
    }

    const deleteItem = (item) => {
        deleteCartItem(item.cartItemId)
            .then(() => {
                showToast({
                    description: 'Xoá khỏi giỏ hàng thành công',
                    status: 'success',
                })
                loadCartDetail()
            })
            .catch(() => {
                showToast({description: 'Có lỗi xảy ra', status: 'error'})
                loadCartDetail()
            })
    }
    const debounceDelete = useCallback(debounce(deleteItem, 300), [])

    const renderHiddenItem = (data, rowMap) => {
        return (
            <BaseTouchable
                style={{
                    flex: 1,
                    alignSelf: 'flex-end',
                    width: 40,
                    flexDirection: 'row',
                    backgroundColor: '#DC3545',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginVertical: 2,
                    flexGrow: 1,
                }}
                onPress={() => {
                    Alert.alert('Thông báo', 'Tính năng đang phát triển')
                    closeRow(rowMap, data.item.key)
                    // if (rowMap[data.item.key]) {
                    //     closeRow(rowMap, data.item.key)
                    //     debounceDelete(data.item)
                    // }
                }}
            >
                <BaseIcon source={ic_bin} size={24} />
            </BaseTouchable>
        )
    }

    const renderDetail = () => {
        return (
            <View
                style={{
                    minHeight: 50,
                    justifyContent: 'center',
                    backgroundColor: Colors.backgroundColor4,
                }}
            >
                {loading && (
                    <View
                        style={[
                            {
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                bottom: 0,
                                right: 0,
                            },
                            {
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: Colors.backgroundColor4,
                            },
                        ]}
                    >
                        <ActivityIndicator />
                    </View>
                )}
                <>
                    {cartItems.length > 0 && !loading ? (
                        <SwipeListView
                            useFlatList={true}
                            data={cartItems}
                            renderItem={renderProductItem}
                            renderHiddenItem={renderHiddenItem}
                            rightOpenValue={-40}
                            previewOpenValue={-10}
                            previewRowKey={'0'}
                            swipeToOpenPercent={5}
                            ItemSeparatorComponent={() => {
                                return (
                                    <View
                                        style={{
                                            height: 1,
                                            backgroundColor:
                                                Colors.backgroundColor2,
                                            marginLeft: 20,
                                        }}
                                    />
                                )
                            }}
                            recalculateHiddenLayout={true}
                        />
                    ) : (
                        <View
                            style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontWeight: '500',
                                    color: Colors.text3,
                                }}
                            >
                                Không có sản phẩm nào trong giỏ hàng
                            </Text>
                        </View>
                    )}
                </>
            </View>
        )
    }

    const onChangeInfo = () => {
        loadCartDetail()
    }

    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)

    const renderDeleteConfirmationSheet = () => {
        return (
            <Actionsheet
                isOpen={showDeleteConfirmation}
                onClose={() => {
                    setShowDeleteConfirmation(false)
                    disagreeDeleteCallback?.()
                }}
            >
                <Actionsheet.Content>
                    <View style={{padding: 12, gap: 20, alignItems: 'center'}}>
                        <BaseIcon
                            source={ic_bin}
                            size={40}
                            tintColor={'#DC3545'}
                        />
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '600',
                                color: Colors.text3,
                                textAlign: 'center',
                            }}
                            numberOfLines={2}
                        >
                            {'Bạn có chắc chắn muốn bỏ\nsản phẩm này không?'}
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                width: '100%',
                                gap: 16,
                                justifyContent: 'space-evenly',
                            }}
                        >
                            <BaseTouchable
                                style={{
                                    height: 44,
                                    flex: 1,
                                    backgroundColor: Colors.backgroundColor2,
                                    borderRadius: 12,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                                onPress={() => disagreeDeleteCallback?.()}
                            >
                                <Text
                                    style={{
                                        fontSize: 16,
                                        fontWeight: '500',
                                        color: Colors.text3,
                                        textAlign: 'center',
                                    }}
                                >
                                    Không
                                </Text>
                            </BaseTouchable>
                            <BaseTouchable
                                style={{
                                    height: 44,
                                    flex: 1,
                                    backgroundColor: '#DC3545',
                                    borderRadius: 12,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                                onPress={() => agreeDeleteCallback?.()}
                            >
                                <Text
                                    style={{
                                        fontSize: 16,
                                        fontWeight: '500',
                                        color: Colors.white,
                                        textAlign: 'center',
                                    }}
                                >
                                    Đồng ý
                                </Text>
                            </BaseTouchable>
                        </View>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    return (
        <View style={{alignSelf: 'stretch'}}>
            <View style={styles.container}>
                <HStack
                    style={{
                        justifyContent: 'space-between',
                        paddingTop: 16,
                        paddingBottom: 8,
                        paddingHorizontal: 12,
                        borderBottomColor: Colors.backgroundColor2,
                        borderBottomWidth: 1,
                    }}
                >
                    <HStack style={{gap: 4, flexShrink: 1}}>
                        <BaseTouchable
                            onPress={() => {
                                if (checkEnabled) {
                                    setChecked(!checked)
                                }
                            }}
                        >
                            <BaseIcon
                                size={16}
                                source={
                                    checkEnabled
                                        ? checked
                                            ? ic_checkbox
                                            : ic_un_checkbox
                                        : ic_checkbox_disabled
                                }
                            />
                        </BaseTouchable>
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '600',
                                color: Colors.text3,
                                flexWrap: 'wrap',
                                flexShrink: 1,
                            }}
                            numberOfLines={1}
                        >
                            {customer.name}
                        </Text>
                        <HStack>
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                }}
                            >{`(`}</Text>
                            <BaseIcon source={icPhone} size={16} />
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                }}
                            >{`${
                                customer.phoneNumber1 ||
                                customer.phoneNumber2 ||
                                ''
                            })`}</Text>
                        </HStack>
                    </HStack>
                    <BaseTouchable
                        style={{marginLeft: 12}}
                        onPress={() => {
                            startFeature({
                                feature: 'SaleChaneInfo',
                                params: {
                                    customer: cart.customer,
                                    deliveryAddress: cart.deliveryAddress,
                                    deleveryPhoneNumber:
                                        cart.deliveryPhoneNumber,
                                    cart: cart,
                                    callback: onChangeInfo,
                                },
                            })
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: '500',
                                color: Colors.orange,
                            }}
                        >
                            Thay đổi
                        </Text>
                    </BaseTouchable>
                </HStack>
                {renderDetail()}
            </View>
            {renderDeleteConfirmationSheet()}
        </View>
    )
}

interface ComboItemProps {
    item: any
    index: number
    checked: boolean
    checkEnabled: boolean
    quantityCallback(item: any, index: number): void
}

const ComboItem = (props: ComboItemProps) => {
    const {item, index, checked, checkEnabled, quantityCallback} = props

    const [itemProducts, setItemProducts] = useState<any[]>([])
    const [subOptionProducts, setSubOptionProducts] = useState<any[] | null>(
        null,
    )

    useEffect(() => {
        // do stuff to get sub-option products and order product
        if (item.postType.code === 'COMBO') {
            const productList: any[] = []
            const subOptionList: any[] = []
            item.subCartItems.forEach((i) => {
                if (i.postType.code === 'SUB_OPTION') {
                    subOptionList.push(i)
                } else {
                    productList.push(i)
                }
            })
            setItemProducts(productList)
            if (subOptionList.length > 0) {
                const subProductList: any[] = []
                subOptionList.forEach((ii) => {
                    ii.subCartItems.forEach((j) => {
                        subProductList.push(j)
                    })
                })
                setSubOptionProducts(
                    subProductList.length > 0 ? subProductList : null,
                )
            } else {
                setSubOptionProducts(null)
            }
        }
    }, [item])

    return (
        <View style={{backgroundColor: Colors.backgroundColor4, padding: 12}}>
            <View style={styles.bodyContainer}>
                <BaseTouchable style={{marginTop: 2}} activeOpacity={1}>
                    <BaseIcon
                        size={16}
                        source={
                            checkEnabled
                                ? checked
                                    ? ic_checkbox
                                    : ic_un_checkbox
                                : ic_checkbox_disabled
                        }
                    />
                </BaseTouchable>
                <View style={styles.imageContainer}>
                    <View
                        style={{
                            height: 64,
                            width: 2,
                            left: 33.5,
                            backgroundColor: Colors.border2,
                            borderRadius: 2,
                        }}
                    />
                    <View
                        style={[
                            styles.badgeContainer,
                            {backgroundColor: Colors.blue2},
                        ]}
                    >
                        <Text style={styles.txtBadge}>Combo</Text>
                    </View>
                </View>
                <View style={styles.descContainer}>
                    <View style={{flexDirection: 'row'}}>
                        <Text
                            style={[styles.txtItemTitle, {flex: 1}]}
                            numberOfLines={2}
                        >
                            {item.name || ''}
                        </Text>
                        {/* <BaseTouchable>
                            <BaseIcon size={20} source={icMinimize} />
                        </BaseTouchable> */}
                    </View>
                    <View style={{flexGrow: 1, marginTop: 8}}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <Text style={styles.txtPrice}>
                                {formatCurrency(item.totalPrice)}
                            </Text>
                            <QuantityButton
                                value={item.postQuantity}
                                max={10}
                                disabled={!checkEnabled}
                                onChange={(value, type) => {
                                    quantityCallback(item, value)
                                }}
                            />
                        </View>
                    </View>
                </View>
            </View>
            <View style={{backgroundColor: 'transparent', marginLeft: 16}}>
                {itemProducts.map((i, index) => {
                    const newArr = [...(itemProducts || [])]
                    var isLast = false
                    if (newArr?.length === 0) return
                    if (newArr?.length === 1 || newArr?.length - 1 === index) {
                        // return <BaseImage source={line1} style={{width: 34, height: 40}} />
                        isLast = true
                    }
                    return (
                        <View style={{height: 64, flexDirection: 'row'}}>
                            <View
                                style={{
                                    width: 64,
                                    height: 64,
                                    paddingLeft: 32,
                                }}
                            >
                                {isLast ? (
                                    <BaseImage
                                        source={line1}
                                        style={{
                                            width: 34,
                                            height: 40,
                                            marginLeft: 2,
                                        }}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <BaseImage
                                        source={line2}
                                        style={{
                                            width: 34,
                                            height: 65,
                                            marginRight: 0,
                                        }}
                                        resizeMode="cover"
                                    />
                                )}
                            </View>
                            <View
                                style={{
                                    flexDirection: 'column',
                                    flexShrink: 1,
                                    justifyContent: 'center',
                                    gap: 4,
                                    paddingHorizontal: 8,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '600',
                                        color: Colors.text3,
                                    }}
                                    numberOfLines={1}
                                >
                                    {i.name}
                                </Text>
                                <View
                                    style={{
                                        marginTop: 4,
                                        flexDirection: 'row',
                                        width: '100%',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            gap: 16,
                                        }}
                                    >
                                        <View style={{width: 70}}>
                                            <Text style={styles.txtTitleItem}>
                                                Mã
                                            </Text>
                                            <Text
                                                style={styles.txtSubTitleItem}
                                            >
                                                {i.cartItemId}
                                            </Text>
                                        </View>
                                        <View>
                                            <Text style={styles.txtTitleItem}>
                                                {`ĐVT   `}
                                            </Text>
                                            <Text
                                                style={styles.txtSubTitleItem}
                                            >
                                                {i.productInventoryUnit?.name ||
                                                    'Cái'}
                                            </Text>
                                        </View>
                                        <View>
                                            <Text style={styles.txtTitleItem}>
                                                Tồn
                                            </Text>
                                            <Text
                                                style={styles.txtSubTitleItem}
                                            >
                                                {i.productInventoryNumber ||
                                                    '0'}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{justifyContent: 'flex-end'}}>
                                        <Text
                                            style={[
                                                styles.txtPrice,
                                                {textAlign: 'right'},
                                            ]}
                                        >
                                            {formatCurrency(i.totalPrice || 0)}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    )
                })}
            </View>
            {subOptionProducts && (
                <>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.blue3,
                            marginTop: 8,
                            marginLeft: 8,
                        }}
                    >
                        {`${subOptionProducts.length} sản phẩm mua kèm:`}
                    </Text>
                    <View
                        style={{
                            flexDirection: 'column',
                            gap: 12,
                            padding: 8,
                        }}
                    >
                        {subOptionProducts.map((i) => {
                            return (
                                <View style={{flexDirection: 'row'}}>
                                    <BaseImage
                                        style={{
                                            height: 40,
                                            width: 40,
                                            borderRadius: 4,
                                        }}
                                        source={{uri: i.postAvatarImage.url}}
                                    />
                                    <View
                                        style={{
                                            marginLeft: 12,
                                            height: 40,
                                            justifyContent: 'center',
                                            flexShrink: 1,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '600',
                                                color: Colors.text3,
                                            }}
                                            numberOfLines={1}
                                        >
                                            {i.name || ''}
                                        </Text>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                marginTop: 4,
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    fontSize: 12,
                                                    fontWeight: '500',
                                                    color: Colors.orange,
                                                }}
                                            >
                                                {formatCurrency(
                                                    i.finalPrice || 0,
                                                )}
                                            </Text>
                                            <View
                                                style={{
                                                    height: 3,
                                                    width: 3,
                                                    borderRadius: 3,
                                                    backgroundColor:
                                                        Colors.text2,
                                                    marginHorizontal: 4,
                                                }}
                                            />
                                            <Text
                                                style={{
                                                    fontSize: 12,
                                                    fontWeight: '400',
                                                    color: Colors.text2,
                                                }}
                                            >
                                                SL:
                                                <Text
                                                    style={{
                                                        color: Colors.text3,
                                                    }}
                                                >
                                                    {` ${i.postQuantity || 1}`}
                                                </Text>
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                </>
            )}
        </View>
    )
}

interface GroupItemProps {
    item: any
    index: number
    checked: boolean
    checkEnabled: boolean
    quantityCallback(item: any, index: number): void
}

const GroupItem = (props: GroupItemProps) => {
    const {item, index, checked, checkEnabled, quantityCallback} = props

    const [itemProducts, setItemProducts] = useState<any[]>([])
    const [subOptionProducts, setSubOptionProducts] = useState<any[] | null>(
        null,
    )
    const [orderItemPrice, setOrderItemPrice] = useState<number>(0)
    const [groupTotal, setGroupTotal] = useState<number>(0)

    useEffect(() => {
        // do stuff to get sub-option products and order product
        if (item.postType.code === 'GROUP') {
            const productList: any[] = []
            const subOptionList: any[] = []
            var price = 0
            var total = 0
            item.subCartItems.forEach((i) => {
                total += i.postQuantity
                productList.push(i)
                price += i.finalPrice
                // transform sub items of this product to subOption
                i.subCartItems.forEach((j) => {
                    if (j.postType.code === 'SUB_OPTION') {
                        subOptionList.push(j)
                    }
                })
            })
            setGroupTotal(total)
            setItemProducts(productList)
            setOrderItemPrice(price)

            // map subOptionList to sub-product list
            const subProductList: any[] = []
            subOptionList.forEach((i) => {
                console.log(i.subCartItems)
                subProductList.push(...i.subCartItems)
            })
            setSubOptionProducts(
                subProductList.length > 0 ? subProductList : null,
            )
        }
    }, [item])

    return (
        <View style={{backgroundColor: Colors.backgroundColor4, padding: 12}}>
            <View style={styles.bodyContainer}>
                <BaseTouchable style={{marginTop: 2}} activeOpacity={1}>
                    <BaseIcon
                        size={16}
                        source={
                            checkEnabled
                                ? checked
                                    ? ic_checkbox
                                    : ic_un_checkbox
                                : ic_checkbox_disabled
                        }
                    />
                </BaseTouchable>
                <View style={styles.imageContainer}>
                    <View
                        style={{
                            height: 64,
                            width: 2,
                            left: 33.5,
                            backgroundColor: Colors.border2,
                            borderRadius: 2,
                        }}
                    />
                    <View
                        style={[
                            styles.badgeContainer,
                            {backgroundColor: '#FFC107'},
                        ]}
                    >
                        <Text style={styles.txtBadge}>Group</Text>
                    </View>
                </View>
                <View style={styles.descContainer}>
                    <View style={{flexDirection: 'row'}}>
                        <Text
                            style={[styles.txtItemTitle, {flex: 1}]}
                            numberOfLines={2}
                        >
                            {item.name || ''}
                        </Text>
                        {/* <BaseTouchable>
                            <BaseIcon size={20} source={icMinimize} />
                        </BaseTouchable> */}
                    </View>
                    <View style={{flexGrow: 1, marginTop: 8}}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <Text style={styles.txtPrice}>
                                {formatCurrency(orderItemPrice)}
                            </Text>
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                }}
                            >
                                Tổng SL:
                                <Text style={{color: Colors.text3}}>
                                    {` ${groupTotal || 0}`}
                                </Text>
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={{backgroundColor: 'transparent', marginLeft: 16}}>
                {itemProducts.map((i, index) => {
                    const newArr = [...(itemProducts || [])]
                    var isLast = false
                    if (newArr?.length === 0) return
                    if (newArr?.length === 1 || newArr?.length - 1 === index) {
                        // return <BaseImage source={line1} style={{width: 34, height: 40}} />
                        isLast = true
                    }
                    return (
                        <View style={{height: 64, flexDirection: 'row'}}>
                            <View
                                style={{
                                    width: 64,
                                    height: 64,
                                    paddingLeft: 32,
                                }}
                            >
                                {isLast ? (
                                    <BaseImage
                                        source={line1}
                                        style={{
                                            width: 34,
                                            height: 40,
                                            marginLeft: 2,
                                        }}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <BaseImage
                                        source={line2}
                                        style={{
                                            width: 34,
                                            height: 65,
                                            marginRight: 0,
                                        }}
                                        resizeMode="cover"
                                    />
                                )}
                            </View>
                            <View style={{flexDirection: 'row', flexShrink: 1}}>
                                <View
                                    style={{
                                        flexDirection: 'column',
                                        flexShrink: 1,
                                        justifyContent: 'center',
                                        gap: 4,
                                        paddingHorizontal: 8,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '600',
                                            color: Colors.text3,
                                        }}
                                        numberOfLines={1}
                                    >
                                        {i.name}
                                    </Text>
                                    <View
                                        style={{
                                            marginTop: 4,
                                            flexDirection: 'row',
                                            width: '100%',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                gap: 16,
                                            }}
                                        >
                                            <View style={{width: 70}}>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    Mã
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    {i.cartItemId}
                                                </Text>
                                            </View>
                                            <View>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    {`ĐVT   `}
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    {i.productInventoryUnit
                                                        ?.name || 'Cái'}
                                                </Text>
                                            </View>
                                            <View>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    Tồn
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    {i.productInventoryNumber ||
                                                        '0'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                <View
                                    style={{
                                        justifyContent: 'space-between',
                                        marginBottom: 6,
                                    }}
                                >
                                    <QuantityButton
                                        value={i.postQuantity}
                                        max={10}
                                        disabled={!checkEnabled}
                                        onChange={(value, type) => {
                                            quantityCallback(i, value)
                                        }}
                                    />
                                    <Text
                                        style={[
                                            styles.txtPrice,
                                            {textAlign: 'right'},
                                        ]}
                                    >
                                        {formatCurrency(i.totalPrice || 0)}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    )
                })}
            </View>
            {subOptionProducts && (
                <>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.blue3,
                            marginTop: 8,
                            marginLeft: 8,
                        }}
                    >
                        {`${subOptionProducts.length} sản phẩm mua kèm:`}
                    </Text>
                    <View
                        style={{
                            flexDirection: 'column',
                            gap: 12,
                            padding: 8,
                        }}
                    >
                        {subOptionProducts.map((i) => {
                            return (
                                <View style={{flexDirection: 'row'}}>
                                    <BaseImage
                                        style={{
                                            height: 40,
                                            width: 40,
                                            borderRadius: 4,
                                        }}
                                        source={{uri: i.postAvatarImage.url}}
                                    />
                                    <View
                                        style={{
                                            marginLeft: 12,
                                            height: 40,
                                            justifyContent: 'center',
                                            flexShrink: 1,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '600',
                                                color: Colors.text3,
                                            }}
                                            numberOfLines={1}
                                        >
                                            {i.name || ''}
                                        </Text>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                marginTop: 4,
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    fontSize: 12,
                                                    fontWeight: '500',
                                                    color: Colors.orange,
                                                }}
                                            >
                                                {formatCurrency(
                                                    i.finalPrice || 0,
                                                )}
                                            </Text>
                                            <View
                                                style={{
                                                    height: 3,
                                                    width: 3,
                                                    borderRadius: 3,
                                                    backgroundColor:
                                                        Colors.text2,
                                                    marginHorizontal: 4,
                                                }}
                                            />
                                            <Text
                                                style={{
                                                    fontSize: 12,
                                                    fontWeight: '400',
                                                    color: Colors.text2,
                                                }}
                                            >
                                                SL:
                                                <Text
                                                    style={{
                                                        color: Colors.text3,
                                                    }}
                                                >
                                                    {` ${i.postQuantity || 1}`}
                                                </Text>
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                </>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.backgroundColor4,
        marginVertical: 0,
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 0,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        // marginTop: 20,
        // backgroundColor: 'red'
    },
    imageContainer: {
        width: 64,
        height: 64,
        maxWidth: 64,
        maxHeight: 64,
        borderRadius: 4,
        overflow: 'hidden',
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
        color: Colors.white,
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
    oldPrice: {
        fontSize: 10,
        fontWeight: '400',
        color: 'gray',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
})

export default CartItemCard
