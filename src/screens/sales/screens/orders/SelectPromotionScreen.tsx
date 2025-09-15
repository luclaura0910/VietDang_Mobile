import {
    Colors,
    DATE_FORMAT,
    formatCurrency,
    formatDate,
    rootNavigation,
} from '@/common'
import React, {
    FC,
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Alert,
    TouchableOpacity,
} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import Header, {HeaderText} from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import {Actionsheet, FlatList, HStack, Icon} from 'native-base'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {getAllCartFromBE} from '@/screens/cart/helper'
import {
    ic_arrow_down,
    ic_arrow_down2,
    ic_checkbox,
    ic_plus,
    ic_un_checkbox,
    icArrowLeft,
    icFilter,
    icGift,
    icInfo,
    icSearchTab,
} from '@/assets'
import {BaseImage, QuantityButton} from '@/components'
import PromotionProductSheet from '../../components/PromotionProductSheet'
import SelectPromotionTypeSheet from '../../components/SelectPromotionTypeSheet'
import {
    deleteAllPromotion,
    pickPromotion,
    pickPromotionMain,
    removePromotion,
    updatePromotionGift,
} from './helpers'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks/SaleDraftOrder/reducer'
import {getPickCartDetail} from '../cart/helpers'
import {RootState} from '@/types'
import {Authentication} from '@/core'
interface PromotionGiftRequest {
    giftId: string
    giftIsChosen: boolean
    giftQuantity: number
    promotionGiftId: string
    promotionGiftRequests?: PromotionGiftRequest[]
}

const SelectPromotionScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {dataItemCart, allCart, cartId, disableEdit, isMainCart} = params
    const [dataCart, setDataCart] = useState<any>(allCart)
    const [selectedItem, setSelectedItem] = useState<any>(null)
    const [showPromotionProduct, setShowPromotionProduct] = useState(false)
    const [dataPromotion, setDataPromotion] = useState<any[]>([])
    const [searchText, setSearchText] = useState('')
    const [showPromotionType, setShowPromotionType] = useState(false)
    const [selectedPromotionType, setSelectedPromotionType] = useState<any>({
        code: '',
        name: 'Tất cả',
    })
    const [refreshKey, setRefreshKey] = useState(true)
    const dispatch = useDispatch()
    const [collapses, setCollapses] = useState([])
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    useEffect(() => {
        if (dataItemCart?.postType?.code === 'SINGLE') {
            setSelectedItem(dataItemCart)
            if (!disableEdit) {
                setDataPromotion(dataItemCart?.allPromotions || [])
            } else {
                setDataPromotion(dataItemCart?.validPromotions || [])
            }
        } else {
            setSelectedItem(dataItemCart)
            if (!disableEdit) {
                setDataPromotion(dataItemCart?.allPromotions || [])
            } else {
                setDataPromotion(dataItemCart?.validPromotions || [])
            }
        }
    }, [dataItemCart])

    useEffect(() => {
        // Get the initial promotions data
        const filteredData = selectedItem
            ? selectedItem?.allPromotions || []
            : dataItemCart?.allPromotions || []

        // Create a deep copy of the data to avoid mutating the original
        let deepCopyData = JSON.parse(JSON.stringify(filteredData))
        let newFilteredData: typeof filteredData = []

        // Filter by search text
        if (searchText.trim() !== '') {
            // First filter: Find promotions that match the search criteria
            deepCopyData.forEach((promotion) => {
                // Check if promotion title includes search text
                const titleMatch = promotion.title
                    ?.toLowerCase()
                    .includes(searchText.toLowerCase())

                // Check if any promotionGifts have matching subPost.id in subGiftInfos
                let hasMatchingSubPostId = false
                if (
                    promotion.promotionGifts &&
                    promotion.promotionGifts.length > 0
                ) {
                    for (const gift of promotion.promotionGifts) {
                        if (
                            gift.giftInfo.code
                                ?.toLowerCase()
                                .includes(searchText.toLowerCase())
                        ) {
                            hasMatchingSubPostId = true
                        }
                        if (
                            gift.giftInfo &&
                            gift.giftInfo.subGiftInfos &&
                            gift.giftInfo.subGiftInfos.length > 0
                        ) {
                            for (const subGift of gift.giftInfo.subGiftInfos) {
                                if (
                                    subGift.subPost &&
                                    subGift.subPost.code &&
                                    (subGift.subPost.code
                                        .toLowerCase()
                                        .includes(searchText.toLowerCase()) ||
                                        subGift.subPost.name
                                            .toLowerCase()
                                            .includes(searchText.toLowerCase()))
                                ) {
                                    hasMatchingSubPostId = true
                                    break
                                }
                            }
                            if (hasMatchingSubPostId) break
                        }
                    }
                }

                // Add to filtered data if either condition matches
                if (titleMatch || hasMatchingSubPostId) {
                    // Second filter: For matching promotions, filter subGiftInfos to only keep matching ones
                    if (
                        promotion.promotionGifts &&
                        promotion.promotionGifts.length > 0
                    ) {
                        // Create a copy of promotionGifts with filtered subGiftInfos
                        const updatedPromotionGifts =
                            promotion.promotionGifts.map((gift) => {
                                if (
                                    !gift.giftInfo ||
                                    !gift.giftInfo.subGiftInfos ||
                                    gift.giftInfo.subGiftInfos.length === 0 ||
                                    gift.giftInfo.code
                                        ?.toLowerCase()
                                        .includes(searchText.toLowerCase()) ||
                                    promotion.title
                                        ?.toLowerCase()
                                        .includes(searchText.toLowerCase())
                                ) {
                                    return gift
                                }

                                // If we're searching and this is a GROUP type gift with subGiftInfos
                                if (gift.giftInfo.postType?.code === 'GROUP') {
                                    // Filter subGiftInfos to only keep those that match the search
                                    const filteredSubGiftInfos =
                                        gift.giftInfo.subGiftInfos.filter(
                                            (subGift) => {
                                                return (
                                                    subGift.subPost &&
                                                    subGift.subPost.code &&
                                                    (subGift.subPost.code
                                                        .toLowerCase()
                                                        .includes(
                                                            searchText.toLowerCase(),
                                                        ) ||
                                                        subGift.subPost.name
                                                            .toLowerCase()
                                                            .includes(
                                                                searchText.toLowerCase(),
                                                            ))
                                                )
                                            },
                                        )

                                    // Create a new gift object with filtered subGiftInfos
                                    return {
                                        ...gift,
                                        giftInfo: {
                                            ...gift.giftInfo,
                                            subGiftInfos: filteredSubGiftInfos,
                                        },
                                    }
                                }
                                return gift
                            })

                        // Add the promotion with filtered subGiftInfos
                        newFilteredData.push({
                            ...promotion,
                            promotionGifts: updatedPromotionGifts,
                        })
                    } else {
                        newFilteredData.push({
                            ...promotion,
                        })
                    }
                }
            })
        } else {
            newFilteredData = deepCopyData // No search text, use the unfiltered data
        }

        // Filter by selected promotion type if needed
        if (selectedPromotionType.code !== '') {
            newFilteredData = newFilteredData.filter(
                (promotion) =>
                    promotion.promotionType?.code ===
                    selectedPromotionType.code,
            )
        }

        if (!disableEdit) {
            setDataPromotion(newFilteredData)
        } else {
            setDataPromotion(dataItemCart?.validPromotions || [])
        }
        handleRefresh()
    }, [searchText, selectedPromotionType, dataItemCart, selectedItem])

    const renderPromotionProductSheet = () => {
        return (
            <Actionsheet
                isOpen={showPromotionProduct}
                onClose={() => {
                    setShowPromotionProduct(false)
                }}
            >
                <PromotionProductSheet />
            </Actionsheet>
        )
    }

    const renderSelectPromotionTypeSheet = () => {
        return (
            <Actionsheet
                isOpen={showPromotionType}
                onClose={() => {
                    setShowPromotionType(false)
                }}
            >
                <SelectPromotionTypeSheet
                    onSelect={(item) => {
                        setSelectedPromotionType(item)
                        setShowPromotionType(false)
                    }}
                    selected={selectedPromotionType}
                    onClose={() => {
                        setShowPromotionType(false)
                    }}
                />
            </Actionsheet>
        )
    }

    const renderSubPromotionProduct = (
        item,
        index,
        isSelected,
        itemPromotion,
        validPromotion,
    ) => {
        const subItemPromotion = itemPromotion?.giftInfo?.subGiftInfos?.find(
            (promotion) => promotion.subPost.id === item.subPost.id,
        )
        const isSelectedPromotion = subItemPromotion?.subPost?.isChosenGift
        return (
            <View style={{marginLeft: 24}}>
                <HStack style={{marginTop: 12}}>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '500',
                            color: Colors.text3,
                            marginRight: 8,
                            flex: 1,
                        }}
                        numberOfLines={3}
                    >
                        {item?.subPost?.code}_{item?.subPost?.name}
                    </Text>

                    <QuantityButton
                        disabled={!isSelected || disableEdit}
                        value={subItemPromotion?.subPost?.chosenQuantity || 0}
                        // max={subItemPromotion?.subPost?.quantity}
                        onChange={(value) => {
                            changeValueSubPromotion(value, item, validPromotion)
                        }}
                    />
                </HStack>
                <HStack
                    style={{
                        marginTop: 8,
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                    }}
                >
                    <View style={{flex: 1}}>
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '600',
                                color: Colors.orange,
                            }}
                        >
                            {formatCurrency(item?.subPost?.unitPrice)}
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                marginTop: 4,
                                alignItems: 'center',
                            }}
                        >
                            <TouchableOpacity
                                onPress={() => {
                                    Alert.alert(
                                        'Mã sản phẩm',
                                        item?.subPost?.code,
                                    )
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                        width: 150,
                                    }}
                                    numberOfLines={1}
                                >
                                    Mã: {item?.subPost?.code || 'N/A'}
                                </Text>
                            </TouchableOpacity>
                            <View
                                style={{
                                    height: 3,
                                    width: 3,
                                    borderRadius: 3,
                                    backgroundColor: 'transparent',
                                    marginHorizontal: 4,
                                }}
                            />
                            {Authentication.getAuthn().accountType !==
                                'CUSTOMER' && (
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                    }}
                                >
                                    Tồn kho:{' '}
                                    {item?.subPost?.giftInventoryNumber ||
                                        'N/A'}
                                </Text>
                            )}
                            <View
                                style={{
                                    height: 3,
                                    width: 3,
                                    borderRadius: 3,
                                    backgroundColor: Colors.text2,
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
                                ĐVT: {item?.subPost?.unit?.name}
                            </Text>
                        </View>
                    </View>
                </HStack>
            </View>
        )
    }

    const renderTitle = (promotionType) => {
        return (
            <View
                style={{
                    height: 16,
                    paddingHorizontal: 5,
                    backgroundColor:
                        promotionType.code == 'DISCOUNT'
                            ? '#1BA97F'
                            : '#DC3545',
                    borderRadius: 8,
                    alignItems: 'center',
                    flexDirection: 'row',
                    width: promotionType.code == 'DISCOUNT' ? 115 : 105,
                }}
            >
                <BaseIcon size={10} source={icGift} />
                <Text
                    style={{
                        fontSize: 10,
                        fontWeight: '500',
                        color: Colors.white,
                        marginLeft: 4,
                    }}
                >
                    {promotionType.name}
                </Text>
            </View>
        )
    }
    const renderPromotionProduct = (
        item,
        index,
        isSelected,
        validPromotion,
    ) => {
        const itemPromotion = validPromotion?.promotionGifts?.find(
            (promotion) => promotion.id === item.id,
        )
        const isSelectedPromotion = itemPromotion?.giftInfo?.isChosenGift
        return (
            <>
                <HStack style={{marginTop: 12}}>
                    <BaseTouchable
                        style={{
                            paddingTop: 0,
                            marginTop: 1,
                            minWidth: 24,
                            minHeight: 34,
                            justifyContent: 'center',
                            alignItems: 'flex-start',
                        }}
                        disabled={!isSelected}
                        onPress={() => {
                            if (!disableEdit) {
                                selectPromotion(item, validPromotion)
                            }
                        }}
                    >
                        <BaseIcon
                            size={20}
                            source={
                                isSelectedPromotion
                                    ? ic_checkbox
                                    : ic_un_checkbox
                            }
                        />
                    </BaseTouchable>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '500',
                            color: Colors.text3,
                            flex: 1,
                        }}
                        numberOfLines={2}
                    >
                        {item?.giftCode ? `${item?.giftCode}_` : ''}
                        {item?.giftName}
                    </Text>
                    {item?.giftInfo?.postType?.code === 'SINGLE' && (
                        <QuantityButton
                            disabled={!isSelected || disableEdit}
                            value={itemPromotion?.giftInfo?.chosenQuantity || 0}
                            // max={itemPromotion?.giftQuantity}
                            onChange={(value) => {
                                changeValuePromotion(
                                    value,
                                    item,
                                    validPromotion,
                                )
                            }}
                        />
                    )}
                </HStack>
                {item?.giftInfo?.postType?.code === 'SINGLE' && (
                    <HStack
                        style={{
                            marginTop: 8,
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                        }}
                    >
                        <View style={{flex: 1}}>
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: '600',
                                    color: Colors.orange,
                                }}
                            >
                                {formatCurrency(item?.giftPrice)}
                            </Text>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    marginTop: 4,
                                    alignItems: 'center',
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => {
                                        Alert.alert(
                                            'Mã sản phẩm',
                                            item?.giftCode,
                                        )
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '400',
                                            color: Colors.text2,
                                            width: 150,
                                        }}
                                        numberOfLines={1}
                                    >
                                        Mã: {item?.giftCode || 'N/A'}
                                    </Text>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 3,
                                        width: 3,
                                        borderRadius: 3,
                                        backgroundColor: 'transparent',
                                        marginHorizontal: 4,
                                    }}
                                />
                                {Authentication.getAuthn().accountType !==
                                    'CUSTOMER' && (
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '400',
                                            color: Colors.text2,
                                        }}
                                    >
                                        Tồn kho:{' '}
                                        {item?.giftInventoryNumber || 'N/A'}
                                    </Text>
                                )}
                                <View
                                    style={{
                                        height: 3,
                                        width: 3,
                                        borderRadius: 3,
                                        backgroundColor: Colors.text2,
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
                                    ĐVT: {item?.unit?.name}
                                </Text>
                            </View>
                        </View>
                    </HStack>
                )}
                {item?.giftInfo?.postType?.code === 'GROUP' &&
                    item?.giftInfo?.subGiftInfos?.length > 0 && (
                        <FlatList
                            data={item?.giftInfo?.subGiftInfos}
                            renderItem={({item, index}) =>
                                renderSubPromotionProduct(
                                    item,
                                    index,
                                    isSelected,
                                    itemPromotion,
                                    validPromotion,
                                )
                            }
                            keyExtractor={(item, index) =>
                                `${index.toString()}-subpost`
                            }
                            scrollEnabled={false}
                            style={{marginTop: 8}}
                        />
                    )}
            </>
        )
    }
    const selectParentPromotion = (item) => {
        const productId = dataItemCart.postId
        let promotionGiftRequests =
            dataSelected.find((e) => e.postId === productId)
                ?.promotionRequests || []

        if (
            promotionGiftRequests.length > 0 &&
            promotionGiftRequests.find((e) => e.promotionId === item.id)
        ) {
            promotionGiftRequests = promotionGiftRequests.filter(
                (e) => e.promotionId !== item.id,
            )
        } else {
            let promotionGiftRequestsSub: PromotionGiftRequest[] = []
            item.promotionGifts.forEach((promotion) => {
                if (promotion.giftInfo.postType.code === 'SINGLE') {
                    promotionGiftRequestsSub.push({
                        giftId: promotion.giftId,
                        giftIsChosen: true,
                        giftQuantity: 1,
                        promotionGiftId: promotion.id,
                        promotionGiftRequests: [],
                    })
                }
            })
            const newPromotionRequest = {
                promotionId: item.id,
                promotionGiftRequests: promotionGiftRequestsSub,
            }
            promotionGiftRequests = [
                ...promotionGiftRequests,
                newPromotionRequest,
            ]
        }

        if (isMainCart) {
            pickPromotionMain({
                cartItemId: dataItemCart.cartItemId,
                promotionId: item.id,
            })
                .then((res) => {
                    reloadData(res.response, item.id)
                })
                .catch((err) => {
                    console.log('err', err)
                    Alert.alert('Thông báo', err.message)
                })
        } else {
            pickPromotion({
                cartItemId: dataItemCart.cartItemId,
                promotionId: item.id,
            })
                .then((res) => {
                    reloadData(res.response, item.id)
                    dispatch(
                        saleDraftOrderActions.updatePromotion({
                            postId: productId,
                            promotionRequests: promotionGiftRequests,
                        }),
                    )
                })
                .catch((err) => {
                    console.log('err', err)
                    Alert.alert('Thông báo', err.message)
                })
        }
    }
    const selectPromotion = (item, validPromotion) => {
        const idSelectedPromotion = item.id
        const promotionGiftRequests =
            validPromotion?.promotionGifts?.map((promotion) => {
                return {
                    giftId: promotion.giftInfo.id,
                    giftIsChosen:
                        idSelectedPromotion === promotion.id
                            ? !promotion.giftInfo.isChosenGift
                            : promotion.giftInfo.isChosenGift,
                    giftQuantity:
                        idSelectedPromotion === promotion.id
                            ? !promotion.giftInfo.isChosenGift
                                ? 1
                                : 0
                            : promotion.giftInfo.chosenQuantity || 0,
                    promotionGiftRequests: promotion.giftInfo.subGiftInfos.map(
                        (subGiftInfo) => {
                            return {
                                giftId: subGiftInfo.subPost.id,
                                giftIsChosen:
                                    idSelectedPromotion === promotion.id
                                        ? !promotion.giftInfo.isChosenGift
                                        : promotion.giftInfo.isChosenGift,
                                giftQuantity:
                                    idSelectedPromotion === promotion.id
                                        ? !promotion.giftInfo.isChosenGift
                                            ? 1
                                            : 0
                                        : subGiftInfo.subPost.chosenQuantity ||
                                          0,
                            }
                        },
                    ),
                }
            }) || []
        const dataRequest = {
            cartItemId: dataItemCart.cartItemId,
            promotionId: validPromotion.id,
            promotionGiftRequests: promotionGiftRequests.filter(
                (item) => item !== null,
            ),
        }
        updatePromotionGift(dataRequest)
            .then((res) => {
                reloadData(res.response, item.id)
            })
            .catch((err) => {
                console.log('err', err)
                Alert.alert('Thông báo', err.error_message)
                handleRefresh()
            })
    }
    const changeValuePromotion = (value, item, validPromotion) => {
        const idSelectedPromotion = item.id
        const dataRequest = {
            cartItemId: dataItemCart.cartItemId,
            promotionId: validPromotion.id,
            promotionGiftRequests:
                validPromotion?.promotionGifts?.map((promotion) => {
                    return {
                        giftId: promotion.giftInfo.id,
                        giftIsChosen:
                            idSelectedPromotion === promotion.id
                                ? value > 0
                                    ? true
                                    : false
                                : promotion.giftInfo.isChosenGift,
                        giftQuantity:
                            idSelectedPromotion === promotion.id
                                ? value
                                : promotion.giftInfo.chosenQuantity || 0,
                        promotionGiftRequests:
                            promotion.giftInfo.subGiftInfos.map(
                                (subGiftInfo) => {
                                    return {
                                        giftId: subGiftInfo.subPost.id,
                                        giftIsChosen:
                                            subGiftInfo.subPost.isChosenGift,
                                        giftQuantity:
                                            subGiftInfo.subPost
                                                .chosenQuantity || 0,
                                    }
                                },
                            ),
                    }
                }) || [],
        }
        updatePromotionGift(dataRequest)
            .then((res) => {
                reloadData(res.response, item.id)
            })
            .catch((err) => {
                console.log('err', err)
                Alert.alert('Thông báo', err.error_message)
                handleRefresh()
            })
    }
    const handleRefresh = () => {
        setRefreshKey((prevKey) => !prevKey)
    }
    const selectSubPromotion = (item, validPromotion) => {
        const idSelectedPromotion = item.subPost.id
        const dataRequest = {
            cartItemId: dataItemCart.cartItemId,
            promotionId: validPromotion.id,
            promotionGiftRequests:
                validPromotion?.promotionGifts?.map((promotion) => {
                    return {
                        giftId: promotion.giftInfo.id,
                        giftIsChosen: promotion.giftInfo.isChosenGift,
                        giftQuantity: promotion.giftInfo.chosenQuantity || 0,
                        promotionGiftRequests:
                            promotion.giftInfo.subGiftInfos.map(
                                (subGiftInfo) => {
                                    return {
                                        giftId: subGiftInfo.subPost.id,
                                        giftIsChosen:
                                            idSelectedPromotion ===
                                            subGiftInfo.subPost.id
                                                ? !subGiftInfo.subPost
                                                      .isChosenGift
                                                : subGiftInfo.subPost
                                                      .isChosenGift,
                                        giftQuantity:
                                            idSelectedPromotion ===
                                            subGiftInfo.subPost.id
                                                ? !subGiftInfo.subPost
                                                      .isChosenGift
                                                    ? 1
                                                    : 0
                                                : subGiftInfo.subPost
                                                      .chosenQuantity || 0,
                                    }
                                },
                            ),
                    }
                }) || [],
        }
        updatePromotionGift(dataRequest)
            .then((res) => {
                reloadData(res.response, item.id)
            })
            .catch((err) => {
                console.log('err', err)
                Alert.alert('Thông báo', err.error_message)
                handleRefresh()
            })
    }
    const changeValueSubPromotion = (value, item, validPromotion) => {
        const idSelectedPromotion = item.subPost.id
        const dataRequest = {
            cartItemId: dataItemCart.cartItemId,
            promotionId: validPromotion.id,
            promotionGiftRequests:
                validPromotion?.promotionGifts?.map((promotion) => {
                    return {
                        giftId: promotion.giftInfo.id,
                        giftIsChosen: promotion.giftInfo.isChosenGift,
                        giftQuantity: promotion.giftInfo.chosenQuantity || 0,
                        promotionGiftRequests:
                            promotion.giftInfo.subGiftInfos.map(
                                (subGiftInfo) => {
                                    return {
                                        giftId: subGiftInfo.subPost.id,
                                        giftIsChosen:
                                            idSelectedPromotion ===
                                            subGiftInfo.subPost.id
                                                ? value > 0
                                                    ? true
                                                    : false
                                                : subGiftInfo.subPost
                                                      .isChosenGift,
                                        giftQuantity:
                                            idSelectedPromotion ===
                                            subGiftInfo.subPost.id
                                                ? value
                                                : subGiftInfo.subPost
                                                      .chosenQuantity || 0,
                                    }
                                },
                            ),
                    }
                }) || [],
        }
        updatePromotionGift(dataRequest)
            .then((res) => {
                reloadData(res.response, item.id)
            })
            .catch((err) => {
                console.log('err', err)
                Alert.alert('Thông báo', err.error_message)
                handleRefresh()
            })
    }
    const deletePromotion = (item) => {
        const productId = dataItemCart.postId
        let promotionGiftRequests =
            dataSelected.find((e) => e.postId === productId)
                ?.promotionRequests || []

        if (
            promotionGiftRequests.length > 0 &&
            promotionGiftRequests.find((e) => e.promotionId === item.id)
        ) {
            promotionGiftRequests = promotionGiftRequests.filter(
                (e) => e.promotionId !== item.id,
            )
        } else {
            let promotionGiftRequestsSub: PromotionGiftRequest[] = []
            item.promotionGifts.forEach((promotion) => {
                if (promotion.giftInfo.postType.code === 'SINGLE') {
                    promotionGiftRequestsSub.push({
                        giftId: promotion.giftId,
                        giftIsChosen: true,
                        giftQuantity: 1,
                        promotionGiftId: promotion.id,
                        promotionGiftRequests: [],
                    })
                }
            })
            const newPromotionRequest = {
                promotionId: item.id,
                promotionGiftRequests: promotionGiftRequestsSub,
            }
            promotionGiftRequests = [
                ...promotionGiftRequests,
                newPromotionRequest,
            ]
        }
        removePromotion({
            cartItemId: dataItemCart.cartItemId,
            promotionId: item.id,
        })
            .then((res) => {
                reloadData(res.response, item.id)
                dispatch(
                    saleDraftOrderActions.updatePromotion({
                        postId: productId,
                        promotionRequests: promotionGiftRequests,
                    }),
                )
            })
            .catch((err) => {
                console.log('err', err)
                Alert.alert('Thông báo', err.message)
            })
    }
    const reloadData = (res, id) => {
        if (isMainCart) {
            getAllCartFromBE((response) => {
                setDataCart(response)
                const selectedId = selectedItem?.cartItemId
                const dataSelectedItem = response.cartItems.find(
                    (data) => data.cartItemId === selectedId,
                )
                setSelectedItem(dataSelectedItem)

                let filteredData = dataSelectedItem
                    ? dataSelectedItem?.allPromotions || []
                    : dataItemCart?.allPromotions || []
                let newFilteredData: typeof filteredData = []
                if (searchText.trim() !== '') {
                    filteredData.forEach((promotion) => {
                        if (
                            // newPromotionGifts.length > 0 ||
                            promotion.title
                                ?.toLowerCase()
                                .includes(searchText.toLowerCase())
                        ) {
                            newFilteredData.push({
                                ...promotion,
                                // promotionGifts: newPromotionGifts, // Replace with filtered gifts
                            })
                        }
                    })
                } else {
                    newFilteredData = filteredData // No search text, use the unfiltered data
                }

                if (selectedPromotionType.code !== '') {
                    newFilteredData = newFilteredData.filter(
                        (promotion) =>
                            promotion.promotionType?.code ===
                            selectedPromotionType.code,
                    )
                }

                setDataPromotion(newFilteredData)
                handleRefresh()
            })
        } else {
            getPickCartDetail(cartId, true)
                .then(({response}) => {
                    setDataCart(response)
                    const selectedId = selectedItem?.cartItemId
                    const dataSelectedItem = response.cartItems.find(
                        (data) => data.cartItemId === selectedId,
                    )
                    setSelectedItem(dataSelectedItem)

                    let filteredData = dataSelectedItem
                        ? dataSelectedItem?.allPromotions || []
                        : dataItemCart?.allPromotions || []
                    let newFilteredData: typeof filteredData = []
                    if (searchText.trim() !== '') {
                        filteredData.forEach((promotion) => {
                            if (
                                // newPromotionGifts.length > 0 ||
                                promotion.title
                                    ?.toLowerCase()
                                    .includes(searchText.toLowerCase())
                            ) {
                                newFilteredData.push({
                                    ...promotion,
                                    // promotionGifts: newPromotionGifts, // Replace with filtered gifts
                                })
                            }
                        })
                    } else {
                        newFilteredData = filteredData // No search text, use the unfiltered data
                    }

                    if (selectedPromotionType.code !== '') {
                        newFilteredData = newFilteredData.filter(
                            (promotion) =>
                                promotion.promotionType?.code ===
                                selectedPromotionType.code,
                        )
                    }

                    setDataPromotion(newFilteredData)
                    handleRefresh()
                })
                .catch(() => {
                    // setLoading(false)
                })
        }
    }
    const renderItem = ({item, index}) => {
        const isSelected = selectedItem?.validPromotions?.find(
            (promotion) => promotion.id === item.id,
        )
        const validPromotions = selectedItem?.validPromotions || []
        const validPromotion = validPromotions.find(
            (promotion) => promotion.id === item.id,
        )
        const dataPromotion = selectedItem?.allPromotions?.find(
            (promotion) => promotion.id === item.id,
        )

        return (
            <View
                style={{
                    padding: 12,
                    backgroundColor: Colors.white,
                    borderRadius: 12,
                    marginTop: 12,
                    opacity: item.isPromotionAvailable || disableEdit ? 1 : 0.5,
                }}
            >
                <TouchableOpacity
                    style={{alignItems: 'flex-start', flexDirection: 'row'}}
                    disabled={!item.isPromotionAvailable || disableEdit}
                    onPress={() => {
                        if (!disableEdit) {
                            if (isSelected) {
                                deletePromotion(item)
                            } else {
                                selectParentPromotion(item)
                            }
                        }
                    }}
                >
                    <HStack style={{flex: 1}}>
                        <View
                            style={{
                                padding: 8,
                                paddingLeft: 0,
                                justifyContent: 'space-between',
                                gap: 8,
                            }}
                        >
                            <Text style={{fontSize: 14, fontWeight: '600'}}>
                                {item?.title}
                            </Text>
                            {renderTitle(item?.promotionType)}
                            <HStack style={{alignItems: 'center'}}>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                        marginRight: 4,
                                    }}
                                >
                                    {`HSD: ${formatDate(
                                        item?.expirationDate ?? '',
                                        DATE_FORMAT.normal,
                                    ).toUpperCase()}`}
                                </Text>
                                <BaseIcon source={icInfo} size={12} />
                            </HStack>
                            {item?.promotionType.code !== 'DISCOUNT' && (
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                    }}
                                >
                                    Đã sử dụng: {item?.promotionUsedQuantity}
                                </Text>
                            )}
                        </View>
                    </HStack>
                    <View
                        style={{
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                        }}
                    >
                        <View
                            style={{
                                height: 17,
                                width: 17,
                                borderRadius: 9,
                                overflow: 'hidden',
                                marginTop: 4,
                                borderWidth: 1,
                                borderColor: isSelected
                                    ? Colors.orange
                                    : Colors.border2,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            {isSelected && (
                                <BaseIcon size={18} source={ic_checkbox} />
                            )}
                        </View>
                        {item?.promotionType.code !== 'DISCOUNT' && (
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                    marginTop: 56,
                                }}
                            >
                                Đã chọn:{' '}
                                <Text style={{color: Colors.orange}}>
                                    {validPromotion?.promotionGifts?.reduce(
                                        (acc, curr) =>
                                            acc +
                                            (curr?.giftInfo?.isChosenGift
                                                ? 1
                                                : 0),
                                        0,
                                    ) || 0}
                                </Text>
                                /{dataPromotion?.promotionGifts?.length}
                            </Text>
                        )}
                        {item?.promotionType.code === 'DISCOUNT' && (
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                    marginTop: 32,
                                    marginBottom: 4,
                                }}
                            >
                                Đã sử dụng: {item?.promotionUsedQuantity}
                            </Text>
                        )}
                    </View>
                </TouchableOpacity>

                {item?.promotionType.code !== 'DISCOUNT' && (
                    <BaseTouchable
                        style={{width: '100%', alignItems: 'center'}}
                        onPress={() => {
                            setCollapses({
                                ...collapses,
                                [`${index}`]: !collapses[`${index}`],
                            })
                        }}
                    >
                        <BaseIcon
                            size={16}
                            source={icArrowLeft}
                            customStyle={{
                                transform: [
                                    {
                                        rotate: !collapses[`${index}`]
                                            ? '-90deg'
                                            : '90deg',
                                    },
                                ],
                            }}
                        />
                    </BaseTouchable>
                )}
                {!collapses[`${index}`] && (
                    <FlatList
                        data={item?.promotionGifts}
                        renderItem={({item, index}) =>
                            renderPromotionProduct(
                                item,
                                index,
                                isSelected,
                                validPromotion,
                            )
                        }
                        keyExtractor={(item, index) => index.toString()}
                        scrollEnabled={false}
                    />
                )}
            </View>
        )
    }
    const promotionSelected = selectedItem?.validPromotions || []
    const productId = dataItemCart.postId
    const cartItemId = dataItemCart.cartItemId
    return (
        <SafeAreaView style={styles.container}>
            <Header
                onPressGoBack={() => {
                    rootNavigation.current?.goBack?.()
                    dispatch(saleDraftOrderActions.setFlagReload())
                }}
                // icRight={disableEdit ? null : ic_plus}
                title={disableEdit ? 'CTKM' : 'Chọn CTKM'}
            />
            {!disableEdit && (
                <View
                    style={{
                        paddingHorizontal: 12,
                        marginTop: 8,
                    }}
                >
                    <HStack
                        style={{
                            height: 32, // Increased container height
                            borderRadius: 16,
                            backgroundColor: Colors.backgroundColor2,
                            paddingHorizontal: 12,
                            alignItems: 'center', // Center items vertically
                        }}
                    >
                        <BaseIcon
                            size={16}
                            source={icSearchTab}
                            tintColor={Colors.text3}
                        />
                        <TextInput
                            style={{
                                fontSize: 11,
                                fontWeight: '400',
                                color: Colors.text3,
                                flex: 1,
                                marginLeft: 12,
                                height: 32,
                                textAlignVertical: 'center', // Center text vertically
                            }}
                            placeholder="Tìm kiếm"
                            placeholderTextColor={Colors.text5}
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                    </HStack>
                    <HStack style={{marginTop: 12, gap: 12}}>
                        <BaseTouchable
                            style={{
                                height: 36,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: Colors.border2,
                                marginTop: 4,
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingHorizontal: 12,
                                flex: 1,
                            }}
                            onPress={() => {
                                // setShowPromotionProduct(true)
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '400',
                                    color: Colors.text3,
                                }}
                                numberOfLines={1}
                            >
                                {selectedItem?.name || 'Tất cả'}
                            </Text>
                            {selectedItem?.postType?.code !== 'SINGLE' && (
                                <BaseIcon size={12} source={ic_arrow_down} />
                            )}
                        </BaseTouchable>
                        <BaseTouchable
                            onPress={() => {
                                if (!disableEdit) {
                                    setShowPromotionType(true)
                                }
                            }}
                        >
                            <BaseIcon size={36} source={icFilter} />
                        </BaseTouchable>
                    </HStack>
                </View>
            )}
            <FlatList
                style={{flex: 1, paddingHorizontal: 12}}
                data={dataPromotion}
                renderItem={renderItem}
                keyExtractor={(item, index) => `${index.toString()}-sub`}
                extraData={refreshKey}
            />
            {!disableEdit && (
                <View
                    style={{
                        backgroundColor: Colors.white,
                        paddingTop: 0,
                        borderTopWidth: 1,
                        borderColor: Colors.border2,
                        height: 84,
                        width: '100%',
                        paddingHorizontal: 8,
                    }}
                >
                    <HStack
                        style={{
                            paddingVertical: 12,
                        }}
                    >
                        <BaseIcon size={16} source={ic_checkbox} />
                        <Text
                            style={{
                                paddingHorizontal: 4,
                                color: Colors.text3,
                                fontSize: 12,
                                fontWeight: '400',
                            }}
                        >
                            Áp dụng cho những SP đã được chọn và đạt đủ ĐK
                        </Text>
                    </HStack>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <BaseTouchable
                            style={[
                                styles.button,
                                {
                                    backgroundColor: Colors.orange,
                                    borderRadius: 12,
                                },
                            ]}
                            onPress={() => {
                                if (!disableEdit) {
                                    rootNavigation.current?.goBack?.()
                                    dispatch(
                                        saleDraftOrderActions.setFlagReload(),
                                    )
                                }
                            }}
                        >
                            <Text style={styles.confirmText}>Chọn</Text>
                        </BaseTouchable>
                        <BaseTouchable
                            style={[
                                styles.button,
                                {
                                    backgroundColor: `rgba(255, 0, 0, ${
                                        promotionSelected.length === 0 ? 0.5 : 1
                                    })`,
                                    borderRadius: 12,
                                },
                            ]}
                            disabled={promotionSelected.length === 0}
                            onPress={() => {
                                deleteAllPromotion(cartItemId)
                                    .then((res) => {
                                        reloadData(res, null)
                                        dispatch(
                                            saleDraftOrderActions.updatePromotion(
                                                {
                                                    postId: productId,
                                                    promotionRequests: [],
                                                },
                                            ),
                                        )
                                    })
                                    .catch((err) => {
                                        console.log('DASDSDSADSADSADSAd', err)
                                    })
                            }}
                        >
                            <Text style={styles.confirmText}>Bỏ chọn CTKM</Text>
                        </BaseTouchable>
                    </View>
                </View>
            )}
            {renderPromotionProductSheet()}
            {renderSelectPromotionTypeSheet()}
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    bottomWhiteBackground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40, // You can adjust this height based on your UI
        backgroundColor: '#FFFFFF', // White background at the bottom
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
    container: {
        flex: 1,
    },
})
export default memo(SelectPromotionScreen)
