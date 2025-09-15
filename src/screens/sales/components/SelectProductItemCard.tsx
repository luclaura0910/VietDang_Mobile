/* eslint-disable react/jsx-key */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-native/no-inline-styles  */

import {
    ic_arrow_right,
    ic_checkbox,
    ic_un_checkbox,
    icMinimize,
    ic_maximize,
    line1,
    line2,
} from '@/assets'
import {Colors, formatCurrency} from '@/common'
import {BaseImage, QuantityButton, QuantityButtonRef} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {saleDraftOrderActions} from '@/ducks'
import {HStack} from 'native-base'
import React, {useState, useCallback, useMemo, useRef, useEffect} from 'react'
import {View, Text, StyleSheet, Alert} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import {checkValidPromotion} from '../screens/orders/helpers'
import {getDetailPost, getDetailPostAll, getDetailPostSubpost} from '../helper'

// Define proper types
interface Post {
    id: string
    name: string
    postType: {
        code: 'SINGLE' | 'GROUP' | 'COMBO' | 'SUB_OPTION'
    }
    postStatus?: string
    customerVisible?: boolean
    preDiscountPricePost?: number
    unitPrice?: number
    maxQuantity?: number
    productCodes?: string
    inventoryUnit?: {
        name: string
    }
    category?: any
    inventoryNumber?: number
    postSubPosts?: PostSubPost[]
    hasPromotion?: boolean
}

interface PostSubPost {
    subPost: Post
    isObligatory?: boolean
    maxQuantity?: number
    subPostQuantity?: number
}

interface CartPostRequest {
    postId: string
    postQuantity: number
    unitPrice: number
    customerCartPostRequestList: CartPostRequest[]
    isObligatory?: boolean
    promotionRequests?: any[]
}

interface CustomerCartRequest {
    cartId: string
    postId: string
    postQuantity: number
    customerCartPostRequestList: CartPostRequest[]
    promotionRequests?: any[]
}

interface SelectProductItemCardProps {
    item: Post
    onPressAddition?(): void
    showAdditonal: any
    onPressBundle: (subPost: Post | null) => void
    dataSelected: CustomerCartRequest[]
    cartId: string
    gotoPromotion?: (data: any) => void
    filter?: {
        q: string
        categoryIds: string
        sortPreDiscountPricePost: string
        inventoryStatus: string
        warehouseCode: string
    }
    isBuyNow?: boolean
}

interface RootState {
    saleDraftOrder: {
        customer: {
            customerId: string
        }
    }
}

// Helper components
const ProductBadge = ({type}: {type: 'SINGLE' | 'GROUP' | 'COMBO'}) => {
    const backgroundColor =
        type === 'COMBO'
            ? '#0D6EFD'
            : type === 'GROUP'
            ? '#FFC107'
            : Colors.orange

    return (
        <View style={[styles.badgeContainer, {backgroundColor}]}>
            <Text style={[styles.txtBadge, {color: Colors.white}]}>
                {type === 'COMBO'
                    ? 'Combo'
                    : type === 'GROUP'
                    ? 'Group'
                    : 'Single'}
            </Text>
        </View>
    )
}

const ProductInfoRow = ({
    label,
    value,
    onPress,
}: {
    label: string
    value: string | number | undefined
    onPress?: () => void
}) => {
    const content = (
        <Text style={styles.txtSubTitleItem} numberOfLines={1}>
            {value === 0 ? 'N/A' : value ?? 'N/A'}
        </Text>
    )

    return (
        <View
            style={{
                width:
                    label === 'Mã'
                        ? 115
                        : label === 'ĐVT'
                        ? 30
                        : label === 'Tồn'
                        ? 30
                        : 56,
            }}
        >
            <Text style={styles.txtTitleItem}>{label}</Text>
            {onPress ? (
                <BaseTouchable onPress={onPress}>{content}</BaseTouchable>
            ) : (
                content
            )}
        </View>
    )
}

const PromotionButton = ({
    hasSelectedPromotions,
    promotionCount,
    onPress,
}: {
    hasSelectedPromotions: boolean
    promotionCount: number
    onPress: () => void
}) => (
    <BaseTouchable style={styles.promotionButton} onPress={onPress}>
        <Text style={styles.promotionText} numberOfLines={1}>
            {hasSelectedPromotions
                ? `Đã chọn ${promotionCount} CTKM`
                : 'Chọn CTKM'}
        </Text>
        <BaseIcon size={16} source={ic_arrow_right} />
    </BaseTouchable>
)

const AdditionalProductsButton = ({
    hasAdditionalProducts,
    additionalProductCount,
    totalPrice,
    onPress,
}: {
    hasAdditionalProducts: boolean
    additionalProductCount: number
    totalPrice: number
    onPress: () => void
}) => (
    <BaseTouchable style={styles.additionalProductsButton} onPress={onPress}>
        <Text style={styles.additionalProductsText}>
            {hasAdditionalProducts
                ? `Có ${additionalProductCount} sản phẩm mua kèm`
                : 'Chọn sản phẩm mua kèm'}
        </Text>
        <View style={{flexDirection: 'row', gap: 8}}>
            <Text style={[styles.txtPrice, {fontSize: 12}]}>
                {formatCurrency(totalPrice)}
            </Text>
            <BaseIcon size={16} source={ic_arrow_right} />
        </View>
    </BaseTouchable>
)

// Main component
const SelectProductItemCard = React.memo(
    (props: SelectProductItemCardProps) => {
        const {item, cartId, gotoPromotion, onPressBundle, filter, isBuyNow} =
            props
        const dataSelected = useSelector(
            (state: RootState) => state.saleDraftOrder.carts,
        )
        const dispatch = useDispatch()
        const customer = useSelector(
            (state: RootState) => state.saleDraftOrder.customer,
        )

        const [postQuantity, setPostQuantity] = useState<number>(0)
        const [postSubPosts, setPostSubPosts] = useState<PostSubPost[]>(
            item.postSubPosts || [],
        )
        const [showSubPost, setShowSubPost] = useState<boolean>(false)

        // Find the current item in the cart
        const customerCartPostRequestList = useMemo(
            () => dataSelected.find((data) => data.postId === item.id),
            [dataSelected, item.id],
        )

        // Check if the item is selected
        const isSelected = useMemo(
            () => dataSelected.some((data) => data.postId === item.id),
            [dataSelected, item.id],
        )
        const QuantityButtonRefs = useRef<Array<QuantityButtonRef | null>>([])

        // Determine the type of product
        const isCombo = item.postType.code === 'COMBO'
        const isGroup = item.postType.code === 'GROUP'
        const isSingle = item.postType.code === 'SINGLE'

        const [isLoadFull, setIsLoadFull] = useState<boolean>(false)

        // Filter items with zero quantity
        const filterItemsWithZeroQuantity = useCallback(
            (items: CartPostRequest[]) => {
                return items
                    .filter((item) => {
                        if (
                            item.postQuantity === 0 ||
                            (item.isObligatory &&
                                (!item.customerCartPostRequestList ||
                                    item.customerCartPostRequestList.length ===
                                        0))
                        ) {
                            return false
                        }
                        return true
                    })
                    .map((item) => {
                        const filteredSubPosts = filterItemsWithZeroQuantity(
                            item.customerCartPostRequestList || [],
                        )
                        return {
                            ...item,
                            customerCartPostRequestList: filteredSubPosts,
                        }
                    })
                    .filter((item) => {
                        if (
                            item.postQuantity === 0 ||
                            (item.isObligatory &&
                                (!item.customerCartPostRequestList ||
                                    item.customerCartPostRequestList.length ===
                                        0))
                        ) {
                            return false
                        }
                        return true
                    })
            },
            [],
        )

        const [page, setPage] = useState(0)
        const [hasLoadMore, setHasLoadMore] = useState<boolean>(true)
        const orderSubItem = useSelector(
            (state: RootState) => state.saleDraftOrder.orderSubItem,
        )

        const getDetail = () => {
            if (!isLoadFull && item.postType.code === 'COMBO') {
                getDetailPostAll(item.id).then((res) => {
                    if (res.response && res.response.postSubPosts) {
                        setPostSubPosts(res.response.postSubPosts)
                    }
                    setIsLoadFull(true)
                })
            } else if (item.postType.code === 'GROUP') {
                loadMoreDetail()
            }
        }

        useEffect(() => {
            if (item?.subPostSubQuantityFiltered < 4) {
                setHasLoadMore(false)
            }
            if (isBuyNow && item.postType.code === 'GROUP') {
                progressPostsubPostForBuyNow()
            }
        }, [])

        const progressPostsubPostForBuyNow = () => {
            setPostSubPosts(
                item.postSubPosts?.filter((post) => {
                    return customerCartPostRequestList.customerCartPostRequestList.some(
                        (post1) => {
                            return post1.postId === post.subPost.id
                        },
                    )
                }),
            )
        }

        const loadMoreDetail = () => {
            if (!hasLoadMore) return
            const subPostSubQuantityFiltered =
                item.subPostSubQuantityFiltered || 0
            let currentSize = 3 + (page + 1) * 10
            if (currentSize > subPostSubQuantityFiltered) {
                setHasLoadMore(false)
            }
            getDetailPostSubpost(item.id, {
                ...filter,
                page: 0,
                size: currentSize,
            }).then((res) => {
                if (res && res.response && res.response.items) {
                    setPostSubPosts(res.response.items || [])
                }
                setPage(page + 1)
            })
        }

        // Setup default cart structure
        const setupDefaultCustomerCartPostRequestList = useCallback(
            (isSelected = false, dataPostSubPost = null) => {
                const existingItem = dataSelected.find(
                    (selectedItem) => selectedItem.postId === item.id,
                )
                if (existingItem) {
                    return existingItem
                }

                if (item.postType.code === 'GROUP') {
                    const data = (dataPostSubPost || postSubPosts).map(
                        (post) => {
                            const postType = post.subPost.postType.code
                            const postSubPosts = post.subPost.postSubPosts || []
                            const data = postSubPosts.map((post1) => {
                                const subPostSubPosts1 =
                                    post1.subPost.postSubPosts || []
                                const data2 = subPostSubPosts1.map(
                                    (post2, index2) => {
                                        if (
                                            post1.isObligatory &&
                                            index2 === 0
                                        ) {
                                            return {
                                                postId: post2.subPost.id,
                                                postQuantity: 1,
                                                unitPrice:
                                                    post2.subPost.unitPrice ||
                                                    0,
                                                isObligatory:
                                                    post2.isObligatory,
                                            }
                                        }
                                        return {
                                            postId: post2.subPost.id,
                                            postQuantity: 0,
                                            unitPrice:
                                                post2.subPost.unitPrice || 0,
                                            isObligatory: post2.isObligatory,
                                        }
                                    },
                                )
                                return {
                                    postId: post1.subPost.id,
                                    postQuantity:
                                        postType === 'SINGLE'
                                            ? data2.some(
                                                  (item) =>
                                                      item.postQuantity > 0,
                                              )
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
                            if (isSelected) {
                                dispatch(
                                    saleDraftOrderActions.addSubItem(
                                        post.subPost.id,
                                    ),
                                )
                            }
                            return {
                                postId: post.subPost.id,
                                postQuantity: isSelected ? 1 : 0,
                                customerCartPostRequestList: data,
                                unitPrice: post.subPost.unitPrice || 0,
                            }
                        },
                    )
                    return {
                        cartId: cartId,
                        postId: item.id,
                        postQuantity: 0,
                        customerCartPostRequestList: data,
                        categoryId: item.category?.id || null,
                        warehouseCode: filter?.warehouseCode || null,
                        postType: item.postType.code,
                    }
                } else {
                    const data = (dataPostSubPost || postSubPosts).map(
                        (post) => {
                            const subPostSubPosts1 =
                                post.subPost.postSubPosts || []

                            dispatch(
                                saleDraftOrderActions.addSubItem(
                                    post.subPost.id,
                                ),
                            )
                            const data2 = subPostSubPosts1.map(
                                (post2, index2) => {
                                    if (post.isObligatory && index2 === 0) {
                                        return {
                                            postId: post2.subPost.id,
                                            postQuantity: 1,
                                            unitPrice:
                                                post2.subPost.unitPrice || 0,
                                            isObligatory: post2.isObligatory,
                                        }
                                    }
                                    return {
                                        postId: post2.subPost.id,
                                        postQuantity: 0,
                                        unitPrice: post2.subPost.unitPrice || 0,
                                        isObligatory: post2.isObligatory,
                                    }
                                },
                            )
                            return {
                                postId: post.subPost.id,
                                postQuantity:
                                    item.postType.code === 'SINGLE'
                                        ? data2.some(
                                              (item) => item.postQuantity > 0,
                                          )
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
                        },
                    )
                    return {
                        cartId: cartId,
                        postId: item.id,
                        postQuantity: 0,
                        customerCartPostRequestList: data,
                        categoryId: item.category?.id || null,
                        warehouseCode: filter?.warehouseCode || null,
                        postType: item.postType.code,
                    }
                }
            },
            [dataSelected, item, cartId, postSubPosts, filter?.warehouseCode],
        )

        // Handle selecting an item
        const handleSelectItem = useCallback(async () => {
            let data = null
            if (postSubPosts.length == 0) {
                const res = await getDetailPostAll(item.id)
                if (res.response && res.response.postSubPosts) {
                    setPostSubPosts(res.response.postSubPosts)
                    data = res.response.postSubPosts
                }
            }
            if (item?.postType?.code === 'COMBO') {
                const res = await getDetailPostAll(item.id)
                setPostSubPosts(res.response.postSubPosts)
                data = res.response.postSubPosts
            }
            const newObj = await setupDefaultCustomerCartPostRequestList(
                true,
                data,
            )
            if (item?.postType?.code === 'GROUP') {
                newObj.customerCartPostRequestList[0].postQuantity = 1
            }
            const itemSelected = {
                ...newObj,
                postQuantity: postQuantity !== 0 ? postQuantity : 1,
            }
            handleSelectData(itemSelected)
        }, [
            setupDefaultCustomerCartPostRequestList,
            postQuantity,
            item?.postType?.code,
        ])

        const handleSelectData = useCallback(
            (item: any) => {
                const isItemExist = dataSelected.some(
                    (cartItem) => cartItem.postId === item.postId,
                )
                if (!isItemExist) {
                    dispatch(saleDraftOrderActions.addToCart(item))
                } else {
                    dispatch(saleDraftOrderActions.removeFromCart(item.postId))
                    if (item.customerCartPostRequestList.length > 0) {
                        dispatch(
                            saleDraftOrderActions.removeSubItems(
                                item.customerCartPostRequestList.map(
                                    (i) => i.postId,
                                ),
                            ),
                        )
                    }
                }
            },
            [dataSelected, dispatch],
        )

        const handleUpdateSubpost = async (
            value: number,
            item2: PostSubPost,
        ) => {
            let newObj
            if (customerCartPostRequestList) {
                newObj = JSON.parse(JSON.stringify(customerCartPostRequestList))
            } else {
                const data = setupDefaultCustomerCartPostRequestList()
                newObj = {
                    ...data,
                    postQuantity: 1,
                }
            }
            const firstLevel = newObj.customerCartPostRequestList.find(
                (i) => i.postId === item2.subPost.id,
            )

            if (firstLevel) {
                firstLevel.postQuantity = value
                dispatch(saleDraftOrderActions.updateCart(newObj))
            } else {
                const dataSub = {
                    postId: item2.subPost.id,
                    postQuantity: value,
                    customerCartPostRequestList: [],
                    unitPrice: item2.subPost.unitPrice,
                }

                newObj.customerCartPostRequestList.push(dataSub)
                dispatch(saleDraftOrderActions.updateCart(newObj))
            }
            if (value === 0) {
                dispatch(saleDraftOrderActions.removeSubItem(item2.subPost.id))
            } else {
                dispatch(saleDraftOrderActions.addSubItem(item2.subPost.id))
            }
            if (
                value === 0 &&
                !newObj.customerCartPostRequestList.some(
                    (i) => i.postQuantity > 0,
                )
            ) {
                dispatch(saleDraftOrderActions.removeFromCart(newObj.postId))
            }
        }
        const handleCheckValidPromotion = (value, item2, prevValue) => {
            const itemSelected = dataSelected.find(
                (data) => data.postId === item.id,
            )
            const promotionRequests = itemSelected?.promotionRequests || []
            let quantity =
                dataSelected.find((data) => data.postId === item.id)
                    ?.postQuantity || 0
            const promotionGiftRequests =
                dataSelected.find((e) => e.postId === item.id)
                    ?.promotionRequests || []
            if (item?.postType?.code === 'GROUP') {
                quantity = itemSelected.customerCartPostRequestList.reduce(
                    (acc, cur) => {
                        if (cur.postId === item2.subPost.id) {
                            return acc + value
                        } else {
                            return acc + cur.postQuantity
                        }
                    },
                    0,
                )
            }
            let payload = {
                postId: item.id,
                quantity: quantity,
                customerId: customer.customerId,
                promotionRequests: promotionGiftRequests,
                promotionIds: promotionGiftRequests.map((e) => e.promotionId),
                warehouseCode: filter?.warehouseCode,
            }
            if (item?.postType?.code === 'GROUP') {
                const customerCartList =
                    dataSelected.find((e) => e.postId === item.id)
                        ?.customerCartPostRequestList || []

                const postSubPostPromotions = customerCartList
                    .filter((item) => item.postQuantity > 0)
                    .map((item) => {
                        if (item.postId === item2.subPost.id) {
                            return {
                                quantity: value,
                                postId: item.postId,
                            }
                        } else {
                            return {
                                quantity: item.postQuantity,
                                postId: item.postId,
                            }
                        }
                    })
                payload = {
                    ...payload,
                    postSubPostPromotions: postSubPostPromotions,
                }
            }
            checkValidPromotion(item.id, payload)
                .then((res) => {
                    if (res.status === 200) {
                        // const response = res.response || []
                        // const isValid = promotionRequests.map((e) => {
                        //     return response.some((r) => {
                        //         return (
                        //             r.id === e.promotionId &&
                        //             r.isPromotionAvailable === true
                        //         )
                        //     })
                        // })
                        // if (isValid.some((e) => e === false)) {
                        //     QuantityButtonRefs.current[item2.subPost.id]?.reset()
                        // } else {
                        //     handleUpdateSubpost(value, item2)
                        // }
                        handleUpdateSubpost(value, item2)
                    } else {
                        Alert.alert(
                            'Thông báo',
                            'Không đủ số lượng để áp dụng CTKM',
                        )
                        QuantityButtonRefs.current[item2.subPost.id]?.reset()
                    }
                })
                .catch((err) => {
                    Alert.alert('Thông báo', err.error_message)
                    QuantityButtonRefs.current[item2.subPost.id]?.reset()
                })
        }

        // Update quantity for a sub-post
        const updateSubPost = useCallback(
            (value: number, item2: PostSubPost) => {
                if (!customerCartPostRequestList) {
                    handleUpdateSubpost(value, item2)
                    dispatch(saleDraftOrderActions.addSubItem(item2.subPost.id))
                } else {
                    const newObj = JSON.parse(
                        JSON.stringify(customerCartPostRequestList),
                    )
                    const firstLevel = newObj.customerCartPostRequestList.find(
                        (i) => i.postId === item2.subPost.id,
                    )

                    const prevValue = firstLevel?.postQuantity || 0
                    if (prevValue > value) {
                        handleCheckValidPromotion(value, item2, prevValue)
                    } else {
                        handleUpdateSubpost(value, item2)
                    }
                }
            },
            [
                customerCartPostRequestList,
                dispatch,
                setupDefaultCustomerCartPostRequestList,
                QuantityButtonRefs,
            ],
        )

        // Update the main product quantity
        const updateMainQuantity = useCallback(
            async (value: number) => {
                setPostQuantity(value)
                if (value === 0) {
                    if (customerCartPostRequestList?.postId) {
                        dispatch(
                            saleDraftOrderActions.removeFromCart(
                                customerCartPostRequestList.postId,
                            ),
                        )
                    }
                } else {
                    console.log('valuedsdsadasdsad', value, postSubPosts.length)
                    let data = null
                    if (value > 0 && postSubPosts.length == 0) {
                        const res = await getDetailPostAll(item.id)
                        if (res.response && res.response.postSubPosts) {
                            setPostSubPosts(res.response.postSubPosts)
                            data = res.response.postSubPosts
                        }
                    }
                    if (dataSelected.some((data) => data.postId === item.id)) {
                        const prevValue =
                            dataSelected.find((data) => data.postId === item.id)
                                ?.postQuantity || 0
                        if (prevValue > value) {
                            const newObj = JSON.parse(
                                JSON.stringify(customerCartPostRequestList),
                            )
                            newObj.promotionRequests = []
                            dispatch(
                                saleDraftOrderActions.updateCart({
                                    ...newObj,
                                    postQuantity: value,
                                }),
                            )
                        } else {
                            dispatch(
                                saleDraftOrderActions.updateCart({
                                    ...customerCartPostRequestList,
                                    postQuantity: value,
                                }),
                            )
                        }
                    } else {
                        const newObj = setupDefaultCustomerCartPostRequestList(
                            false,
                            data,
                        )
                        dispatch(
                            saleDraftOrderActions.updateCart({
                                ...newObj,
                                postQuantity: value,
                            }),
                        )
                    }
                }
            },
            [
                customerCartPostRequestList,
                dataSelected,
                dispatch,
                item.id,
                setupDefaultCustomerCartPostRequestList,
            ],
        )

        // Handle promotion selection
        const handlePromotionSelect = useCallback(() => {
            if (isSelected) {
                const itemSelected = dataSelected.find(
                    (data) => data.postId === item.id,
                )
                let quantity =
                    dataSelected.find((data) => data.postId === item.id)
                        ?.postQuantity || 0
                const promotionGiftRequests =
                    dataSelected.find((e) => e.postId === item.id)
                        ?.promotionRequests || []
                if (item?.postType?.code === 'GROUP') {
                    quantity = itemSelected.customerCartPostRequestList.reduce(
                        (acc, cur) => acc + cur.postQuantity,
                        0,
                    )
                }
                let payload = {
                    postId: item.id,
                    quantity: quantity,
                    customerId: customer.customerId,
                    promotionRequests: promotionGiftRequests,
                    promotionIds: promotionGiftRequests.map(
                        (e) => e.promotionId,
                    ),
                    warehouseCode: filter?.warehouseCode,
                }
                if (item?.postType?.code === 'GROUP') {
                    const customerCartList =
                        dataSelected.find((e) => e.postId === item.id)
                            ?.customerCartPostRequestList || []

                    const postSubPostPromotions = customerCartList
                        .filter((item) => item.postQuantity > 0)
                        .map((item) => ({
                            quantity: item.postQuantity,
                            postId: item.postId,
                        }))
                    payload = {
                        ...payload,
                        postSubPostPromotions: postSubPostPromotions,
                    }
                }
                checkValidPromotion(item.id, payload)
                    .then((res) => {
                        if (res.status === 200) {
                            const data = {
                                dataItemCart: {
                                    ...item,
                                    allPromotions: res.response,
                                },
                                validPromotion: res.response,
                                productId: item.id,
                                productQuantity: quantity,
                            }
                            gotoPromotion?.(data)
                        }
                    })
                    .catch(() => {
                        const data = {
                            dataItemCart: {...item},
                            validPromotion: [],
                        }
                        gotoPromotion?.(data)
                    })
            } else {
                Alert.alert('Thông báo', 'Vui lòng chọn sản phẩm')
            }
        }, [isSelected, dataSelected, item, customer.customerId, gotoPromotion])

        // Calculate additional products info
        const additionalProductsInfo = useMemo(() => {
            const filteredData = filterItemsWithZeroQuantity(dataSelected)
            const selectedItem = filteredData.find(
                (data) => data.postId === item.id,
            )

            if (!selectedItem) {
                return {
                    hasAdditionalProducts: false,
                    count: 0,
                    totalPrice: 0,
                }
            }

            let count = 0
            let totalPrice = 0

            if (isGroup) {
                // For GROUP type, calculate from subPosts
                selectedItem.customerCartPostRequestList.forEach((subPost) => {
                    if (subPost.customerCartPostRequestList) {
                        subPost.customerCartPostRequestList.forEach(
                            (subSubPost) => {
                                if (subSubPost.customerCartPostRequestList) {
                                    count +=
                                        subSubPost.customerCartPostRequestList.reduce(
                                            (acc, curr) =>
                                                acc + curr.postQuantity,
                                            0,
                                        )
                                    totalPrice +=
                                        subSubPost.customerCartPostRequestList.reduce(
                                            (acc, curr) =>
                                                acc +
                                                curr.postQuantity *
                                                    curr.unitPrice,
                                            0,
                                        )
                                }
                            },
                        )
                    }
                })
            } else {
                // For SINGLE or COMBO type
                selectedItem.customerCartPostRequestList.forEach((subPost) => {
                    if (subPost.customerCartPostRequestList) {
                        count += subPost.customerCartPostRequestList.reduce(
                            (acc, curr) => acc + curr.postQuantity,
                            0,
                        )
                        totalPrice +=
                            subPost.customerCartPostRequestList.reduce(
                                (acc, curr) =>
                                    acc + curr.postQuantity * curr.unitPrice,
                                0,
                            )
                    }
                })
            }

            return {
                hasAdditionalProducts: count > 0,
                count,
                totalPrice,
            }
        }, [dataSelected, filterItemsWithZeroQuantity, isGroup, item.id])

        const renderMainProduct = () => {
            return (
                <View
                    style={[
                        styles.containerItem,
                        {
                            opacity: !isBuyNow
                                ? item.postStatus === 'INACTIVE' ||
                                  !item.customerVisible
                                    ? 0.5
                                    : 1
                                : 1,
                        },
                    ]}
                >
                    <View style={{flex: 1}}>
                        {/* Header section with checkbox, badge and title */}
                        <View style={[styles.bodyContainer, {height: 30}]}>
                            {!isBuyNow && (
                                <BaseTouchable
                                    style={styles.checkbox}
                                    onPress={handleSelectItem}
                                    disabled={
                                        item.postStatus === 'INACTIVE' ||
                                        !item.customerVisible
                                    }
                                >
                                    <BaseIcon
                                        size={16}
                                        source={
                                            isSelected
                                                ? ic_checkbox
                                                : ic_un_checkbox
                                        }
                                    />
                                </BaseTouchable>
                            )}

                            <View style={styles.imageContainer}>
                                <ProductBadge
                                    type={
                                        item.postType.code as
                                            | 'SINGLE'
                                            | 'GROUP'
                                            | 'COMBO'
                                    }
                                />
                            </View>

                            <View style={styles.descContainer}>
                                <View style={{flexDirection: 'row'}}>
                                    <Text
                                        style={[styles.txtItemTitle, {flex: 1}]}
                                        numberOfLines={2}
                                    >
                                        {item?.name}
                                    </Text>
                                    {!isSingle && (
                                        <BaseTouchable
                                            onPress={() => {
                                                if (!showSubPost) {
                                                    getDetail()
                                                }
                                                setShowSubPost(!showSubPost)
                                            }}
                                        >
                                            <BaseIcon
                                                size={20}
                                                source={
                                                    showSubPost
                                                        ? icMinimize
                                                        : ic_maximize
                                                }
                                            />
                                        </BaseTouchable>
                                    )}
                                </View>
                            </View>
                        </View>

                        {/* Price and quantity section */}
                        <View style={{flex: 1, paddingHorizontal: 8}}>
                            <View style={{flexGrow: 1, marginTop: 8}}>
                                <View style={styles.priceContainer}>
                                    <Text style={styles.txtPrice}>
                                        {formatCurrency(
                                            isGroup
                                                ? dataSelected
                                                      .find(
                                                          (data) =>
                                                              data.postId ===
                                                              item.id,
                                                      )
                                                      ?.customerCartPostRequestList.reduce(
                                                          (acc, curr) => {
                                                              const quantity =
                                                                  Number(
                                                                      curr.postQuantity,
                                                                  ) || 0
                                                              const price =
                                                                  Number(
                                                                      curr.unitPrice,
                                                                  ) || 0
                                                              return (
                                                                  acc +
                                                                  quantity *
                                                                      price +
                                                                  curr.customerCartPostRequestList.reduce(
                                                                      (
                                                                          subAcc,
                                                                          subCurr,
                                                                      ) =>
                                                                          subAcc +
                                                                          subCurr.unitPrice *
                                                                              subCurr.postQuantity +
                                                                          subCurr.customerCartPostRequestList.reduce(
                                                                              (
                                                                                  subSubAcc,
                                                                                  subSubCurr,
                                                                              ) =>
                                                                                  subSubAcc +
                                                                                  subSubCurr.unitPrice *
                                                                                      subSubCurr.postQuantity,
                                                                              0,
                                                                          ),
                                                                      0,
                                                                  )
                                                              )
                                                          },
                                                          0,
                                                      ) || 0
                                                : isBuyNow
                                                ? item?.unitPrice || 0
                                                : item?.preDiscountPricePost ||
                                                  0,
                                            'đ',
                                            false,
                                        )}
                                    </Text>
                                    {isGroup ? (
                                        <Text style={styles.totalQuantityText}>
                                            Tổng SL:
                                            <Text style={{color: Colors.text3}}>
                                                {dataSelected
                                                    .find(
                                                        (data) =>
                                                            data.postId ===
                                                            item.id,
                                                    )
                                                    ?.customerCartPostRequestList.reduce(
                                                        (acc, curr) =>
                                                            acc +
                                                            curr.postQuantity,
                                                        0,
                                                    ) || 0}
                                            </Text>
                                        </Text>
                                    ) : (
                                        <>
                                            {!isBuyNow && (
                                                <QuantityButton
                                                    value={
                                                        dataSelected.find(
                                                            (data) =>
                                                                data.postId ===
                                                                item.id,
                                                        )?.postQuantity || 0
                                                    }
                                                    min={0}
                                                    max={
                                                        item.maxQuantity || 9999
                                                    }
                                                    onChange={
                                                        updateMainQuantity
                                                    }
                                                />
                                            )}
                                        </>
                                    )}
                                </View>
                            </View>

                            {/* Product details for SINGLE type */}
                            {isSingle && (
                                <View style={styles.productDetailsContainer}>
                                    <View style={styles.productDetailsRow}>
                                        {isBuyNow && (
                                            <ProductInfoRow
                                                label="SL"
                                                value={
                                                    dataSelected.find(
                                                        (data) =>
                                                            data.postId ===
                                                            item.id,
                                                    )?.postQuantity || 0
                                                }
                                            />
                                        )}
                                        <ProductInfoRow
                                            label="Mã"
                                            value={item.productCodes}
                                            onPress={() => {
                                                Alert.alert(
                                                    'Mã sản phẩm',
                                                    item.productCodes || 'N/A',
                                                )
                                            }}
                                        />
                                        <ProductInfoRow
                                            label="ĐVT"
                                            value={item.inventoryUnit?.name}
                                        />
                                        {!isBuyNow && (
                                            <ProductInfoRow
                                                label="Tồn"
                                                value={item.inventoryNumber}
                                            />
                                        )}
                                    </View>
                                </View>
                            )}
                        </View>

                        {/* Sub-posts section for COMBO or GROUP */}
                        {(isCombo || isGroup) &&
                            ((showSubPost && isLoadFull) ||
                                (postSubPosts.length > 0 && !isLoadFull)) && (
                                <View style={styles.subPostsContainer}>
                                    {postSubPosts
                                        ?.filter(
                                            (i) =>
                                                i.subPost?.postType?.code !==
                                                'SUB_OPTION',
                                        )
                                        .map((subPost, index) => {
                                            const filteredSubPosts =
                                                postSubPosts?.filter(
                                                    (i) =>
                                                        i.subPost?.postType
                                                            ?.code !==
                                                        'SUB_OPTION',
                                                ) || []
                                            const isLast =
                                                filteredSubPosts.length === 1 ||
                                                filteredSubPosts.length - 1 ===
                                                    index

                                            return (
                                                <React.Fragment
                                                    key={subPost.subPost.id}
                                                >
                                                    <View
                                                        style={
                                                            styles.subPostItem
                                                        }
                                                    >
                                                        <HStack
                                                            style={{
                                                                justifyContent:
                                                                    'space-between',
                                                                flex: 1,
                                                            }}
                                                        >
                                                            <View
                                                                style={
                                                                    styles.subPostContent
                                                                }
                                                            >
                                                                {/* Sub-post title and price */}
                                                                <View
                                                                    style={
                                                                        styles.subPostHeader
                                                                    }
                                                                >
                                                                    <Text
                                                                        style={
                                                                            styles.subPostTitle
                                                                        }
                                                                        numberOfLines={
                                                                            1
                                                                        }
                                                                    >
                                                                        {
                                                                            subPost
                                                                                .subPost
                                                                                .name
                                                                        }
                                                                    </Text>
                                                                    <View
                                                                        style={
                                                                            styles.subPostPriceContainer
                                                                        }
                                                                    >
                                                                        {isGroup && (
                                                                            <QuantityButton
                                                                                onChange={(
                                                                                    value,
                                                                                ) => {
                                                                                    updateSubPost(
                                                                                        value,
                                                                                        subPost,
                                                                                    )
                                                                                }}
                                                                                ref={(
                                                                                    ref,
                                                                                ) =>
                                                                                    (QuantityButtonRefs.current[
                                                                                        subPost.subPost.id
                                                                                    ] =
                                                                                        ref)
                                                                                }
                                                                                min={
                                                                                    0
                                                                                }
                                                                                max={
                                                                                    subPost.maxQuantity ||
                                                                                    9999
                                                                                }
                                                                                value={
                                                                                    customerCartPostRequestList?.customerCartPostRequestList.find(
                                                                                        (
                                                                                            k,
                                                                                        ) =>
                                                                                            k.postId ===
                                                                                            subPost
                                                                                                .subPost
                                                                                                .id,
                                                                                    )
                                                                                        ?.postQuantity ||
                                                                                    0
                                                                                }
                                                                            />
                                                                        )}
                                                                        <Text
                                                                            style={
                                                                                styles.txtPrice
                                                                            }
                                                                        >
                                                                            {formatCurrency(
                                                                                subPost
                                                                                    .subPost
                                                                                    ?.unitPrice ||
                                                                                    0,
                                                                            )}
                                                                        </Text>
                                                                    </View>
                                                                </View>

                                                                {/* Sub-post details */}
                                                                <View
                                                                    style={[
                                                                        styles.subPostDetails,
                                                                        {
                                                                            marginTop:
                                                                                isGroup
                                                                                    ? -32
                                                                                    : 4,
                                                                        },
                                                                    ]}
                                                                >
                                                                    <View
                                                                        style={
                                                                            styles.productDetailsRow
                                                                        }
                                                                    >
                                                                        <ProductInfoRow
                                                                            label="Mã"
                                                                            value={
                                                                                subPost
                                                                                    .subPost
                                                                                    ?.productDetail
                                                                                    ?.code
                                                                            }
                                                                            onPress={() => {
                                                                                Alert.alert(
                                                                                    'Mã sản phẩm',
                                                                                    subPost
                                                                                        .subPost
                                                                                        ?.productDetail
                                                                                        ?.code ||
                                                                                        'N/A',
                                                                                )
                                                                            }}
                                                                        />
                                                                        <ProductInfoRow
                                                                            label="ĐVT"
                                                                            value={
                                                                                subPost
                                                                                    .subPost
                                                                                    ?.productDetail
                                                                                    ?.sellUnit
                                                                                    ?.name
                                                                            }
                                                                        />
                                                                        {!isBuyNow && (
                                                                            <ProductInfoRow
                                                                                label="Tồn"
                                                                                value={
                                                                                    subPost
                                                                                        .subPost
                                                                                        ?.productDetail
                                                                                        ?.inventoryNumber
                                                                                }
                                                                            />
                                                                        )}

                                                                        {isCombo && (
                                                                            <ProductInfoRow
                                                                                label="Số lượng"
                                                                                value={
                                                                                    subPost.subPostQuantity
                                                                                }
                                                                            />
                                                                        )}
                                                                    </View>
                                                                </View>
                                                            </View>
                                                        </HStack>
                                                    </View>

                                                    {/* Sub-post additional products button */}
                                                    {isGroup &&
                                                        subPost.subPost
                                                            .postSubPosts &&
                                                        subPost.subPost
                                                            .postSubPosts
                                                            .length > 0 && (
                                                            <BaseTouchable
                                                                style={
                                                                    styles.btnPost
                                                                }
                                                                onPress={() =>
                                                                    onPressBundle(
                                                                        subPost.subPost,
                                                                    )
                                                                }
                                                            >
                                                                <Text
                                                                    style={
                                                                        styles.additionalProductsText
                                                                    }
                                                                >
                                                                    {renderSubPostAdditionalText(
                                                                        subPost,
                                                                    )}
                                                                </Text>
                                                                <View
                                                                    style={{
                                                                        flexDirection:
                                                                            'row',
                                                                        gap: 8,
                                                                    }}
                                                                >
                                                                    <Text
                                                                        style={[
                                                                            styles.txtPrice,
                                                                            {
                                                                                fontSize: 12,
                                                                            },
                                                                        ]}
                                                                    >
                                                                        {formatCurrency(
                                                                            calculateSubPostAdditionalPrice(
                                                                                subPost,
                                                                            ),
                                                                        )}
                                                                    </Text>
                                                                    <BaseIcon
                                                                        size={
                                                                            16
                                                                        }
                                                                        source={
                                                                            ic_arrow_right
                                                                        }
                                                                    />
                                                                </View>
                                                            </BaseTouchable>
                                                        )}
                                                </React.Fragment>
                                            )
                                        })}
                                    {!isLoadFull &&
                                        hasLoadMore &&
                                        !isBuyNow && (
                                            <BaseTouchable
                                                style={{
                                                    padding: 12,
                                                    width: '100%',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}
                                                onPress={() => loadMoreDetail()}
                                            >
                                                <Text style={styles.txtPrice}>
                                                    Xem thêm
                                                </Text>
                                            </BaseTouchable>
                                        )}
                                </View>
                            )}
                    </View>
                </View>
            )
        }

        // Helper function to render sub-post additional text
        const renderSubPostAdditionalText = (subPost: PostSubPost) => {
            const filteredData = filterItemsWithZeroQuantity(dataSelected)
            const selectedItem = filteredData.find(
                (data) => data.postId === item.id,
            )

            if (!selectedItem) return 'Chọn sản phẩm mua kèm'

            const subPostData = selectedItem.customerCartPostRequestList.find(
                (data) => data.postId === subPost.subPost.id,
            )

            if (!subPostData) return 'Chọn sản phẩm mua kèm'

            const count = subPostData.customerCartPostRequestList.reduce(
                (acc, curr) =>
                    acc +
                    curr.customerCartPostRequestList.reduce(
                        (acc1, curr1) => acc1 + curr1.postQuantity,
                        0,
                    ),
                0,
            )

            return count > 0
                ? `Có ${count} sản phẩm mua kèm`
                : 'Chọn sản phẩm mua kèm'
        }

        // Helper function to calculate sub-post additional price
        const calculateSubPostAdditionalPrice = (subPost: PostSubPost) => {
            const filteredData = filterItemsWithZeroQuantity(dataSelected)
            const selectedItem = filteredData.find(
                (data) => data.postId === item.id,
            )

            if (!selectedItem) return 0

            const subPostData = selectedItem.customerCartPostRequestList.find(
                (data) => data.postId === subPost.subPost.id,
            )

            if (!subPostData) return 0

            return subPostData.customerCartPostRequestList.reduce(
                (acc, curr) =>
                    acc +
                    curr.customerCartPostRequestList.reduce(
                        (acc1, curr1) =>
                            acc1 + curr1.postQuantity * curr1.unitPrice,
                        0,
                    ),
                0,
            )
        }
        return (
            <View style={{alignSelf: 'stretch'}}>
                <View style={styles.container}>
                    {/* Main product */}
                    {renderMainProduct()}

                    {/* Additional products button for SINGLE and COMBO */}
                    {(isSingle || isCombo) && item.hasSupOption && (
                        <AdditionalProductsButton
                            hasAdditionalProducts={
                                additionalProductsInfo.hasAdditionalProducts
                            }
                            additionalProductCount={
                                additionalProductsInfo.count
                            }
                            totalPrice={additionalProductsInfo.totalPrice}
                            onPress={() => onPressBundle(null)}
                        />
                    )}

                    {/* Promotion selection button */}
                    {item.hasPromotion && (
                        <PromotionButton
                            hasSelectedPromotions={
                                !!customerCartPostRequestList?.promotionRequests
                                    ?.length
                            }
                            promotionCount={
                                customerCartPostRequestList?.promotionRequests
                                    ?.length || 0
                            }
                            onPress={handlePromotionSelect}
                        />
                    )}
                </View>
            </View>
        )
    },
)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.backgroundColor4,
        marginVertical: 0,
    },
    containerItem: {
        padding: 12,
        flexDirection: 'row',
        borderRadius: 8,
        backgroundColor: Colors.white,
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    checkbox: {
        padding: 10,
        paddingTop: 0,
        marginTop: 1,
        minWidth: 36,
        minHeight: 36,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    imageContainer: {
        width: 68,
        height: 68,
        maxWidth: 68,
        maxHeight: 68,
        borderRadius: 4,
        overflow: 'hidden',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    badgeContainer: {
        position: 'absolute',
        top: 3,
        width: 44,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'flex-start',
    },
    priceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
    productDetailsContainer: {
        marginTop: 4,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    productDetailsRow: {
        flexDirection: 'row',
        gap: 16,
    },
    subPostsContainer: {
        backgroundColor: 'transparent',
        marginTop: 16,
    },
    subPostItem: {
        height: 64,
        flexDirection: 'row',
    },
    subPostContent: {
        flexDirection: 'column',
        flexShrink: 1,
        justifyContent: 'center',
        gap: 4,
        paddingHorizontal: 8,
    },
    subPostHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%',
        gap: 8,
    },
    subPostTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text3,
        flex: 1,
    },
    subPostPriceContainer: {
        gap: 4,
        alignItems: 'flex-end',
    },
    subPostDetails: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    btnPost: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 8,
        paddingTop: 8,
        backgroundColor: Colors.white,
        paddingLeft: 72,
    },
    promotionButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: Colors.white,
    },
    promotionText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.orange,
        flex: 1,
    },
    additionalProductsButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 8,
        paddingTop: 0,
        backgroundColor: Colors.white,
    },
    additionalProductsText: {
        fontSize: 12,
        fontWeight: '400',
        color: '#0989A3',
    },
    totalQuantityText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
    },
    last: {
        height: 36,
        width: 2.5,
        top: 0,
        left: 33.5,
        backgroundColor: Colors.border2,
        borderRadius: 2,
        position: 'absolute',
    },
    line: {
        height: 64,
        width: 2,
        left: 33.5,
        backgroundColor: Colors.border2,
        borderRadius: 2,
    },
})

export default SelectProductItemCard
