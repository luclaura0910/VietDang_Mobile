import {
    ic_arrow_down,
    ic_cart_detail,
    ic_refresh,
    ic_zoom,
    icInfo,
    icMinimize,
    line1,
    line2,
} from '@/assets'
import {Colors, formatCurrency, rootNavigation} from '@/common'
import {BaseImage, QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import Header from '@/screens/setting/components/Header'
import {INavigatorProps} from '@/types/navigatorProps'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {View, FlatList, StyleSheet, Text} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useDispatch, useSelector} from 'react-redux'
import SelectProductSheet from '../../components/SelectProductSheet'
import {saleDraftOrderActions} from '@/ducks'
import {searchProductDetailSale} from '../search/helper'

const SelectBundleScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {
        item: {id},
        subPost,
        cartId,
    } = params

    const [dataDetail, setDataDetail] = useState<any>()

    useEffect(() => {
        searchProductDetailSale(id).then((res) => {
            if (res.status && res.response) {
                setDataDetail(res.response)
            }
        })
    }, [id])

    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    const [isShowSelectProductSheet, setIsShowSelectProductSheet] =
        useState(false)
    const [selectedPost, setSelectedPost] = useState(null)
    const [customerCartPostRequestList, setCustomerCartPostRequestList] =
        useState<any>(null)
    const [collapsed, setCollapsed] = useState({})
    const dispatch = useDispatch()
    const [refreshKey, setRefreshKey] = useState(true)
    const updateSubPost = (value, data1, data2) => {
        if (value > data2.maximumQuantity) {
            setRefreshKey(!refreshKey)
        } else {
            const isSelect1 = data1.subPost.subOptionType?.id === 1 || false
            let newObj = JSON.parse(JSON.stringify(customerCartPostRequestList))
            if (dataDetail?.postType.code == 'GROUP') {
                const firstLevel = newObj.customerCartPostRequestList.find(
                    (i) => i.postId === selectedPost?.id,
                )
                if (firstLevel) {
                    const secondLevel =
                        firstLevel.customerCartPostRequestList.find(
                            (j) => j.postId === data1.subPost.id,
                        )
                    if (secondLevel) {
                        if (isSelect1) {
                            secondLevel.customerCartPostRequestList.forEach(
                                (itemData) => {
                                    if (itemData.postId === data2.subPost.id) {
                                        itemData.postQuantity = value
                                    } else {
                                        itemData.postQuantity = 0
                                    }
                                },
                            )
                        } else {
                            const thirdLevel =
                                secondLevel.customerCartPostRequestList.find(
                                    (k) => k.postId === data2.subPost.id,
                                )
                            if (thirdLevel) {
                                thirdLevel.postQuantity = value
                            }
                        }

                        if (
                            secondLevel.customerCartPostRequestList.some(
                                (i) => i.postQuantity > 0,
                            )
                        ) {
                            if (secondLevel.postQuantity == 0) {
                                secondLevel.postQuantity = 1
                            }
                        }

                        if (
                            firstLevel.customerCartPostRequestList.some(
                                (i) => i.postQuantity > 0,
                            )
                        ) {
                            if (firstLevel.postQuantity == 0) {
                                firstLevel.postQuantity = 1
                            }
                        }
                        setCustomerCartPostRequestList(newObj)
                    }
                }
            } else if (dataDetail?.postType.code == 'SINGLE') {
                const firstLevel = newObj.customerCartPostRequestList.find(
                    (i) => i.postId === data1.subPost.id,
                )
                if (firstLevel) {
                    if (isSelect1) {
                        firstLevel.customerCartPostRequestList.forEach(
                            (itemData) => {
                                if (itemData.postId === data2.subPost.id) {
                                    itemData.postQuantity = value
                                } else {
                                    itemData.postQuantity = 0
                                }
                            },
                        )
                    } else {
                        const secondLevel =
                            firstLevel.customerCartPostRequestList.find(
                                (j) => j.postId === data2.subPost.id,
                            )
                        if (secondLevel) {
                            secondLevel.postQuantity = value
                        }
                    }
                    if (
                        firstLevel.customerCartPostRequestList.every(
                            (i) => i.postQuantity === 0,
                        )
                    ) {
                        if (firstLevel.postQuantity > 0) {
                            firstLevel.postQuantity = 0
                        }
                    } else {
                        if (firstLevel.postQuantity == 0) {
                            firstLevel.postQuantity = 1
                        }
                    }
                    setCustomerCartPostRequestList(newObj)
                }
            } else {
                const firstLevel = newObj.customerCartPostRequestList.find(
                    (i) => i.postId === data1.subPost.id,
                )
                if (firstLevel) {
                    const secondLevel =
                        firstLevel.customerCartPostRequestList.find(
                            (j) => j.postId === data2.subPost.id,
                        )
                    if (isSelect1) {
                        firstLevel.customerCartPostRequestList.forEach(
                            (itemData) => {
                                if (itemData.postId === data2.subPost.id) {
                                    itemData.postQuantity = value
                                } else {
                                    itemData.postQuantity = 0
                                }
                            },
                        )
                    } else {
                        if (secondLevel) {
                            secondLevel.postQuantity = value
                        }
                    }
                    if (
                        firstLevel.customerCartPostRequestList.some(
                            (i) => i.postQuantity > 0,
                        )
                    ) {
                        if (firstLevel.postQuantity == 0) {
                            firstLevel.postQuantity = 1
                        }
                    }
                    setCustomerCartPostRequestList(newObj)
                }
            }
        }
    }

    const setupDefaultCustomerCartPostRequestList = (renew) => {
        const existingItem = dataSelected.find(
            (selectedItem) => selectedItem.postId === dataDetail?.id,
        )
        if (existingItem && !renew) {
            return existingItem
        }
        if (dataDetail && dataDetail?.postType.code === 'GROUP') {
            const postSubPosts = dataDetail?.postSubPosts || []
            const data = postSubPosts.map((post) => {
                const postType = post.subPost.postType.code
                //////////////////////////////////
                const postSubPosts = post.subPost.postSubPosts || []
                const data = postSubPosts.map((post1, index) => {
                    const subPostSubPosts1 = post1.subPost.postSubPosts || []
                    const data2 = subPostSubPosts1.map((post2, index2) => {
                        if (post1.isObligatory && index2 == 0) {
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
                                ? data2.some(
                                      (item) => dataDetail?.postQuantity > 0,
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
                return {
                    postId: post.subPost.id,
                    postQuantity: 0,
                    customerCartPostRequestList: data,
                    unitPrice: post.subPost.unitPrice || 0,
                }
                ////////////////////////////////
            })
            return {
                cartId: cartId,
                postId: dataDetail?.id,
                postQuantity: 1,
                customerCartPostRequestList: data,
            }
        } else {
            const postSubPosts = dataDetail?.postSubPosts || []
            const data = postSubPosts.map((post, index) => {
                const subPostSubPosts1 = post.subPost.postSubPosts || []
                const data2 = subPostSubPosts1.map((post2, index2) => {
                    if (post.isObligatory && index2 == 0) {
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
                        dataDetail?.postType.code === 'SINGLE'
                            ? data2.some((item) => item.postQuantity > 0)
                                ? 1
                                : 0
                            : post.isObligatory === null ||
                              post.isObligatory === true
                            ? 1
                            : data2.some((item) => item.postQuantity > 0)
                            ? 1
                            : 0,
                    unitPrice: post.subPost.unitPrice || 0,
                    customerCartPostRequestList: data2,
                    isObligatory: post.isObligatory,
                }
            })
            return {
                cartId: cartId,
                postId: dataDetail?.id,
                postQuantity: 1,
                customerCartPostRequestList: data,
            }
        }
    }

    // move position not change code
    useEffect(() => {
        let selectedId = null
        if (dataDetail) {
            const postType = dataDetail?.postType.code
            if (postType == 'COMBO' || postType == 'SINGLE') {
                setSelectedPost(dataDetail)
                selectedId = dataDetail?.id
            } else {
                if (subPost) {
                    setSelectedPost(subPost)
                    selectedId = subPost.id
                } else {
                    setSelectedPost(dataDetail?.postSubPosts[0].subPost)
                    selectedId = dataDetail?.postSubPosts[0].subPost.id
                }
            }
        }
        const data = setupDefaultCustomerCartPostRequestList(false)
        if (selectedId && dataDetail?.postType?.code == 'GROUP') {
            const index = data.customerCartPostRequestList.findIndex(
                (i) => i.postId == selectedId,
            )
            data.customerCartPostRequestList[index].postQuantity = 1
        }
        setCustomerCartPostRequestList(data)
    }, [dataDetail])

    if (!dataDetail) {
        return <View />
    }

    const renderSelectProductSheet = () => {
        return (
            <Actionsheet
                isOpen={isShowSelectProductSheet}
                onClose={() => {
                    setIsShowSelectProductSheet(false)
                }}
            >
                <SelectProductSheet
                    onSelect={(item) => {
                        setSelectedPost(item.subPost)
                        setIsShowSelectProductSheet(false)
                    }}
                    selected={selectedPost}
                    onClose={() => {
                        setIsShowSelectProductSheet(false)
                    }}
                    data={dataDetail?.postSubPosts}
                />
            </Actionsheet>
        )
    }

    const renderInfoType = (item) => {
        const isObligatory = item.isObligatory
        const isSelect1 = item.subPost.subOptionType?.id === 1 || false
        if (isObligatory) {
            return (
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                        marginLeft: 4,
                    }}
                >
                    Bắt buộc, {isSelect1 ? 'Mua 1' : 'Mua nhiều'}
                </Text>
            )
        } else {
            return (
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                        marginLeft: 4,
                    }}
                >
                    Không bắt buộc, {isSelect1 ? 'Mua 1' : 'Mua nhiều'}
                </Text>
            )
        }
    }
    const cacularMinSelect = (item, i, customerCartPostRequestList) => {
        const isObligatory = item.isObligatory
        const isSelect1 = item.subPost.subOptionType?.id === 1 || false
        const postSubPosts = item.subPost.postSubPosts || []
        if (isObligatory) {
            return customerCartPostRequestList?.customerCartPostRequestList
                .find((i) => i.postId === selectedPost?.id)
                ?.customerCartPostRequestList.find(
                    (j) => j.postId === item.subPost.id,
                )
                ?.customerCartPostRequestList.filter(
                    (k) => k.postId !== i.subPost.id,
                )
                .some((k) => k.postQuantity > 0)
                ? 0
                : 1
        }
        return 0
    }
    const cacularMaxSelect = (item, i, customerCartPostRequestList) => {
        const isObligatory = item.isObligatory
        const isSelect1 = item.subPost.subOptionType?.id === 1 || false
        const postSubPosts = item.subPost.postSubPosts || []
        const defaultMax = i.subPost?.productDetail?.inventoryNumber
        if (isObligatory) {
            if (isSelect1) {
                return customerCartPostRequestList?.customerCartPostRequestList
                    .find((i) => i.postId === selectedPost?.id)
                    ?.customerCartPostRequestList.find(
                        (j) => j.postId === item.subPost.id,
                    )
                    ?.customerCartPostRequestList.filter(
                        (k) => k.postId !== i.subPost.id,
                    )
                    .some((k) => k.postQuantity > 0)
                    ? 0
                    : defaultMax
            }
        }
        return defaultMax
    }
    const resetSelectedData = () => {
        const data = setupDefaultCustomerCartPostRequestList(true)

        setCustomerCartPostRequestList(data)
        let newObj = JSON.parse(JSON.stringify(customerCartPostRequestList))
        const index = newObj.customerCartPostRequestList.findIndex(
            (i) => i.postId == selectedPost?.id,
        )
        newObj.customerCartPostRequestList[index] =
            data.customerCartPostRequestList[index]
        if (dataDetail?.postType?.code == 'GROUP') {
            newObj.customerCartPostRequestList[index].postQuantity = 1
        }
    }
    const renderItem = ({item}) => {
        return (
            <View style={{marginTop: 12}}>
                <HStack
                    style={{
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                    }}
                >
                    <View
                        style={{
                            paddingHorizontal: 12,
                            paddingVertical: 8,
                            flex: 1,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '500',
                                color: Colors.text3,
                                marginLeft: 4,
                            }}
                        >
                            {item.subPost.name}
                        </Text>
                        <HStack style={{marginTop: 4}}>
                            <BaseIcon source={icInfo} size={12} />
                            {renderInfoType(item)}
                        </HStack>
                    </View>
                    <BaseTouchable
                        style={{padding: 12}}
                        onPress={() => {
                            setCollapsed({
                                ...collapsed,
                                [item.subPost.id]: !collapsed[item.subPost.id],
                            })
                        }}
                    >
                        <BaseIcon
                            size={20}
                            source={
                                !collapsed[item.subPost.id]
                                    ? icMinimize
                                    : ic_zoom
                            }
                        />
                    </BaseTouchable>
                </HStack>
                {!collapsed[item.subPost.id] && (
                    <View
                        style={{
                            backgroundColor: 'transparent',
                            paddingRight: 12,
                        }}
                    >
                        {item.subPost.postSubPosts?.map((i, index) => {
                            const newArr = [
                                ...(item.subPost.postSubPosts || []),
                            ]
                            const isLast =
                                newArr?.length === 1 ||
                                newArr?.length - 1 === index
                            const quantity =
                                dataDetail?.postType.code === 'GROUP'
                                    ? customerCartPostRequestList?.customerCartPostRequestList
                                          .find(
                                              (i) =>
                                                  i.postId == selectedPost?.id,
                                          )
                                          .customerCartPostRequestList.find(
                                              (j) =>
                                                  j.postId == item.subPost.id,
                                          )
                                          .customerCartPostRequestList.find(
                                              (k) => k.postId == i.subPost.id,
                                          )?.postQuantity || 0
                                    : customerCartPostRequestList?.customerCartPostRequestList
                                          .find(
                                              (i) =>
                                                  i.postId == item?.subPost?.id,
                                          )
                                          ?.customerCartPostRequestList.find(
                                              (j) => j.postId == i.subPost.id,
                                          ).postQuantity || 0

                            return (
                                <View
                                    key={index}
                                    style={{
                                        height: 64,
                                        flexDirection: 'row',
                                    }}
                                >
                                    <View
                                        style={{
                                            width: 64,
                                            height: 64,
                                            paddingLeft: 32,
                                        }}
                                    >
                                        <BaseImage
                                            source={isLast ? line1 : line2}
                                            style={{
                                                width: 34,
                                                height: isLast ? 40 : 65,
                                                marginLeft: isLast ? 2 : 0,
                                            }}
                                            resizeMode="cover"
                                        />
                                    </View>
                                    <HStack
                                        style={{
                                            justifyContent: 'space-between',
                                            flex: 1,
                                        }}
                                    >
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
                                                {i.subPost.name}
                                            </Text>
                                            <View
                                                style={{
                                                    marginTop: 4,
                                                    flexDirection: 'row',
                                                    width: '100%',
                                                    justifyContent:
                                                        'space-between',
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
                                                            style={
                                                                styles.txtTitleItem
                                                            }
                                                        >
                                                            Mã
                                                        </Text>
                                                        <Text
                                                            style={
                                                                styles.txtSubTitleItem
                                                            }
                                                        >
                                                            {i.subPost?.id}
                                                        </Text>
                                                    </View>
                                                    <View>
                                                        <Text
                                                            style={
                                                                styles.txtTitleItem
                                                            }
                                                        >
                                                            ĐVT
                                                        </Text>
                                                        <Text
                                                            style={
                                                                styles.txtSubTitleItem
                                                            }
                                                        >
                                                            {
                                                                i.subPost
                                                                    ?.productDetail
                                                                    ?.sellUnit
                                                                    ?.name
                                                            }
                                                        </Text>
                                                    </View>
                                                    <View>
                                                        <Text
                                                            style={
                                                                styles.txtTitleItem
                                                            }
                                                        >
                                                            Tồn
                                                        </Text>
                                                        <Text
                                                            style={
                                                                styles.txtSubTitleItem
                                                            }
                                                        >
                                                            {i.subPost
                                                                ?.productDetail
                                                                ?.inventoryNumber ||
                                                                'N/A'}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>
                                        <View
                                            style={{
                                                gap: 4,
                                                alignItems: 'flex-end',
                                                marginTop: 8,
                                            }}
                                        >
                                            <QuantityButton
                                                value={quantity}
                                                max={i.maximumQuantity}
                                                min={cacularMinSelect(
                                                    item,
                                                    i,
                                                    customerCartPostRequestList,
                                                )}
                                                onChange={(value) => {
                                                    updateSubPost(
                                                        value,
                                                        item,
                                                        i,
                                                    )
                                                }}
                                            />
                                            <Text style={styles.txtPrice}>
                                                {formatCurrency(
                                                    i.subPost?.unitPrice,
                                                )}
                                            </Text>
                                        </View>
                                    </HStack>
                                </View>
                            )
                        })}
                    </View>
                )}
                <View
                    style={{
                        height: 1,
                        backgroundColor: Colors.border2,
                        marginHorizontal: 12,
                        marginTop: 12,
                    }}
                />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Header
                title="Chọn sản phẩm mua kèm"
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
            />
            <HStack
                style={{
                    padding: 12,
                    paddingVertical: 0,
                    justifyContent: 'space-between',
                    marginTop: 12,
                }}
            >
                <BaseTouchable
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        height: 36,
                        flex: 1,
                        backgroundColor: Colors.white,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        paddingHorizontal: 12,
                    }}
                    onPress={() => {
                        setIsShowSelectProductSheet(true)
                    }}
                    disabled={
                        dataDetail?.postType?.code !== 'GROUP' ||
                        (dataDetail?.postType?.code !== 'GROUP' &&
                            dataDetail?.postSubPosts.length == 0)
                    }
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginRight: 12,
                        }}
                        numberOfLines={1}
                    >
                        {selectedPost?.name}
                    </Text>
                    {dataDetail?.postType?.code == 'GROUP' ? (
                        <BaseIcon source={ic_arrow_down} size={8} />
                    ) : null}
                </BaseTouchable>
                <BaseTouchable
                    style={{
                        alignItems: 'center',
                        height: 36,
                        paddingHorizontal: 12,
                        paddingRight: 0,
                    }}
                    onPress={() => {
                        resetSelectedData()
                    }}
                >
                    <BaseIcon source={ic_refresh} size={18} />
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '500',
                            color: Colors.orange,
                            marginTop: 2,
                        }}
                    >
                        Đặt lại
                    </Text>
                </BaseTouchable>
            </HStack>
            <FlatList
                data={(dataDetail?.postType?.code !== 'GROUP'
                    ? dataDetail?.postSubPosts || []
                    : dataDetail?.postSubPosts?.find(
                          (i) => i.subPost.id == selectedPost?.id,
                      )?.subPost.postSubPosts || []
                ).filter((i) => i?.subPost?.postType?.code == 'SUB_OPTION')}
                renderItem={renderItem}
                extraData={refreshKey}
            />
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    padding: 12,
                    justifyContent: 'space-between',
                    paddingBottom: useSafeAreaInsets().bottom + 12,
                }}
            >
                <BaseTouchable
                    style={[
                        styles.button,
                        {
                            backgroundColor: Colors.orange,
                            borderRadius: 12,
                            flexDirection: 'row',
                        },
                    ]}
                    onPress={() => {
                        dispatch(
                            saleDraftOrderActions.updateCart(
                                customerCartPostRequestList,
                            ),
                        )
                        rootNavigation.current?.goBack()
                    }}
                >
                    <Text
                        style={[
                            styles.confirmText,
                            {fontSize: 18, marginLeft: 8},
                        ]}
                    >
                        Chọn
                    </Text>
                </BaseTouchable>
            </HStack>
            {renderSelectProductSheet()}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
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
        color: Colors.white2,
        overflow: 'hidden',
    },
    txtItemTitle: {
        color: Colors.text3,
        fontSize: 12,
        fontWeight: '600',
    },
    oldPrice: {
        fontSize: 10,
        fontWeight: '400',
        color: 'gray',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
})

export default memo(SelectBundleScreen)
