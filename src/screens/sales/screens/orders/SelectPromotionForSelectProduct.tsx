import {
    Colors,
    DATE_FORMAT,
    formatCurrency,
    formatDate,
    rootNavigation,
} from '@/common'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Alert,
    TouchableOpacity,
} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import Header from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import {Actionsheet, FlatList, HStack} from 'native-base'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    ic_arrow_down,
    ic_checkbox,
    ic_un_checkbox,
    icArrowLeft,
    icFilter,
    icGift,
    icInfo,
    icSearchTab,
} from '@/assets'
import {QuantityButton} from '@/components'
import PromotionProductSheet from '../../components/PromotionProductSheet'
import SelectPromotionTypeSheet from '../../components/SelectPromotionTypeSheet'
import {checkValidPromotion} from './helpers'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks/SaleDraftOrder/reducer'
import {RootState} from '@/types' // Added missing import
import {Authentication} from '@/core'

// Types
interface PromotionType {
    code: string
    name: string
}

interface SubGiftInfo {
    subPost: {
        id: string
        name: string
        unitPrice: number
        giftInventoryNumber: number
        unit: {name: string}
        isChosenGift: boolean
        chosenQuantity: number
        quantity: number
    }
}

interface GiftInfo {
    id: string
    postType: {code: string}
    isChosenGift: boolean
    chosenQuantity: number
    subGiftInfos: SubGiftInfo[]
}

interface PromotionGift {
    id: string
    giftId: string
    giftName: string
    giftPrice: number
    giftInventoryNumber: number
    unit: {name: string}
    giftInfo: GiftInfo
    giftQuantity: number
}

interface Promotion {
    id: string
    title: string
    expirationDate: string
    promotionType: PromotionType
    promotionUsedQuantity: number
    promotionGifts: PromotionGift[]
    isPromotionAvailable?: boolean
    allPromotions?: any[]
}

interface PromotionGiftRequest {
    giftId: string
    giftIsChosen: boolean
    giftQuantity: number
    promotionGiftId: string
    promotionGiftRequests?: PromotionGiftRequest[]
}

interface PromotionRequest {
    promotionId: string
    promotionGiftRequests: PromotionGiftRequest[]
}

interface CartItem {
    postId: string
    promotionRequests: PromotionRequest[]
}

// Extracted components
const SearchBar = memo(({searchText, setSearchText, onSearch}) => (
    <HStack
        style={{
            height: 32,
            borderRadius: 16,
            backgroundColor: Colors.backgroundColor2,
            paddingHorizontal: 12,
            alignItems: 'center',
        }}
    >
        <BaseIcon size={16} source={icSearchTab} tintColor={Colors.text3} />
        <TextInput
            style={{
                fontSize: 10,
                fontWeight: '400',
                color: Colors.text3,
                flex: 1,
                marginLeft: 12,
                height: 32,
            }}
            placeholder="Tìm kiếm"
            placeholderTextColor={Colors.text5}
            value={searchText}
            onSubmitEditing={onSearch}
            onChangeText={setSearchText}
        />
    </HStack>
))

const FilterBar = memo(({selectedItem, setShowPromotionType}) => (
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
        </BaseTouchable>
        <BaseTouchable onPress={() => setShowPromotionType(true)}>
            <BaseIcon size={36} source={icFilter} />
        </BaseTouchable>
    </HStack>
))

const PromotionTypeLabel = memo(({promotionType}) => (
    <View
        style={{
            height: 16,
            paddingHorizontal: 5,
            backgroundColor:
                promotionType.code === 'DISCOUNT' ? '#1BA97F' : '#DC3545',
            borderRadius: 8,
            alignItems: 'center',
            flexDirection: 'row',
            width: promotionType.code === 'DISCOUNT' ? 115 : 105,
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
))

const SubPromotionItem = memo(
    ({
        item,
        isSelected,
        isSelectedParent,
        itemPromotion,
        dataPromotion,
        dataSelected,
        selectSubPromotion,
        changeValueSubPromotion,
    }) => {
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
                            flex: 1,
                            marginRight: 8,
                        }}
                        numberOfLines={3}
                    >
                        {item?.subPost?.code}_{item?.subPost?.name}
                    </Text>
                    <QuantityButton
                        disabled={!isSelected}
                        value={subItemPromotion?.subPost?.chosenQuantity || 0}
                        onChange={(value) => {
                            changeValueSubPromotion(
                                value,
                                item,
                                isSelectedParent,
                                itemPromotion,
                                dataPromotion,
                                dataSelected,
                            )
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
                                    backgroundColor: 'transparent',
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
    },
)

const PromotionGiftItem = memo(
    ({
        item,
        isSelected,
        dataPromotion,
        dataSelected,
        selectPromotion,
        changeValuePromotion,
        selectSubPromotion,
        changeValueSubPromotion,
    }) => {
        const itemPromotion = dataPromotion?.promotionGifts?.find(
            (promotion) => promotion.id === item.id,
        )

        const isSelectedPromotion =
            itemPromotion?.giftInfo.postType.code === 'SINGLE'
                ? itemPromotion?.giftInfo?.isChosenGift
                : itemPromotion?.giftInfo.subGiftInfos?.some(
                      (subGiftInfo) => subGiftInfo.subPost.isChosenGift,
                  )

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
                        onPress={() => selectPromotion(item, dataPromotion)}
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
                            // marginLeft: 8,
                            flex: 1,
                        }}
                        numberOfLines={2}
                    >
                        {item?.giftCode ? `${item?.giftCode}_` : ''}
                        {item?.giftName}
                    </Text>

                    {item?.giftInfo?.postType?.code === 'SINGLE' && (
                        <QuantityButton
                            disabled={!isSelected}
                            value={itemPromotion?.giftInfo?.chosenQuantity || 0}
                            onChange={(value) => {
                                changeValuePromotion(
                                    value,
                                    item,
                                    dataPromotion,
                                    dataSelected,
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
                    item?.giftInfo?.subGiftInfos?.length > 0 &&
                    item?.giftInfo?.subGiftInfos?.map((subItem, index) => (
                        <SubPromotionItem
                            key={`${index.toString()}-subpost`}
                            item={subItem}
                            index={index}
                            isSelected={isSelected}
                            isSelectedParent={isSelectedPromotion}
                            itemPromotion={itemPromotion}
                            dataPromotion={dataPromotion}
                            dataSelected={dataSelected}
                            selectSubPromotion={selectSubPromotion}
                            changeValueSubPromotion={changeValueSubPromotion}
                        />
                    ))}
            </>
        )
    },
)

const PromotionItem = memo(
    ({
        item,
        index,
        collapses,
        setCollapses,
        validPromotionData,
        dataSelected,
        productId,
        selectParentPromotion,
        selectPromotion,
        changeValuePromotion,
        selectSubPromotion,
        changeValueSubPromotion,
        refreshKey,
    }) => {
        const dataPromotion = validPromotionData?.find((e) => e.id === item.id)
        const selectedItem = dataSelected.find((e) => e.postId === productId)
        const isSelected = selectedItem?.promotionRequests?.find(
            (e) => e.promotionId === item.id,
        )
        const isAvailable = dataPromotion?.isPromotionAvailable
        return (
            <View
                style={{
                    padding: 12,
                    backgroundColor: Colors.white,
                    borderRadius: 12,
                    marginTop: 12,
                    opacity: isAvailable ? 1 : 0.5,
                }}
            >
                <TouchableOpacity
                    style={{alignItems: 'flex-start', flexDirection: 'row'}}
                    disabled={!isAvailable}
                    onPress={() => selectParentPromotion(item)}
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
                            <PromotionTypeLabel
                                promotionType={item?.promotionType}
                            />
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
                                    {dataPromotion?.promotionGifts?.reduce(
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
                        renderItem={({item}) => (
                            <PromotionGiftItem
                                item={item}
                                isSelected={isSelected}
                                dataPromotion={dataPromotion}
                                dataSelected={dataSelected}
                                selectPromotion={selectPromotion}
                                changeValuePromotion={changeValuePromotion}
                                selectSubPromotion={selectSubPromotion}
                                changeValueSubPromotion={
                                    changeValueSubPromotion
                                }
                            />
                        )}
                        keyExtractor={(item, index) => index.toString()}
                        scrollEnabled={false}
                        extraData={refreshKey}
                    />
                )}
            </View>
        )
    },
)

const BottomBar = memo(
    ({
        onConfirm,
        productId,
        dataSelected,
        handleRefresh,
        reloadData,
        validPromotion,
    }: any) => {
        const promotionSelected =
            dataSelected.find((e) => e.postId === productId)
                ?.promotionRequests || []
        const dispatch = useDispatch()
        return (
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
                <HStack style={{paddingVertical: 12}}>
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
                        onPress={onConfirm}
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
                            reloadData(validPromotion)
                            dispatch(
                                saleDraftOrderActions.updatePromotion({
                                    postId: productId,
                                    promotionRequests: [],
                                }),
                            )
                            handleRefresh()
                        }}
                    >
                        <Text style={styles.confirmText}>Bỏ chọn CTKM</Text>
                    </BaseTouchable>
                </View>
            </View>
        )
    },
)

// Main component
const SelectPromotionForSelectProductScreen: FC<INavigatorProps> = ({
    navigator,
    params,
}) => {
    const {
        dataItemCart,
        allCart,
        cartId,
        productId,
        productQuantity,
        validPromotion,
        warehouseCode,
    } = params
    const [selectedItem, setSelectedItem] = useState<any>(null)
    const [showPromotionProduct, setShowPromotionProduct] = useState(false)
    const [dataPromotion, setDataPromotion] = useState<Promotion[]>([])
    const [searchText, setSearchText] = useState('')
    const [showPromotionType, setShowPromotionType] = useState(false)
    const [selectedPromotionType, setSelectedPromotionType] =
        useState<PromotionType>({
            code: '',
            name: 'Tất cả',
        })
    const [validPromotionData, setValidPromotionData] =
        useState<Promotion[]>(validPromotion)
    const [refreshKey, setRefreshKey] = useState(true)
    const [collapses, setCollapses] = useState<Record<string, boolean>>({})

    // Redux
    const dispatch = useDispatch()
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    const customer = useSelector(
        (state: RootState) => state.saleDraftOrder.customer,
    )

    // Effects
    useEffect(() => {
        if (dataItemCart?.postType?.code === 'SINGLE') {
            setSelectedItem(dataItemCart)
        }
    }, [dataItemCart])

    useEffect(() => {
        filterPromotions()
    }, [selectedPromotionType, dataItemCart, selectedItem])

    // Callbacks
    const filterPromotions = useCallback(() => {
        const initialData =
            selectedItem?.allPromotions || dataItemCart?.allPromotions || []

        // Create a deep copy of the data to avoid mutating the original
        let filteredData = JSON.parse(JSON.stringify(initialData))

        if (searchText.trim()) {
            // First filter: Keep promotions that match the search criteria
            filteredData = filteredData.filter((promotion) => {
                const titleMatch = promotion.title
                    ?.toLowerCase()
                    .includes(searchText.toLowerCase())
                let hasMatchingSubPostId = false

                if (
                    promotion.promotionGifts &&
                    promotion.promotionGifts.length > 0
                ) {
                    for (const gift of promotion.promotionGifts) {
                        // Check if gift code matches
                        if (
                            gift.giftInfo.code
                                ?.toLowerCase()
                                .includes(searchText.toLowerCase())
                        ) {
                            hasMatchingSubPostId = true
                        }

                        // Check if any subGift matches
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
                return titleMatch || hasMatchingSubPostId
            })

            // Second filter: For each promotion, filter subGiftInfos to only keep matching ones
            filteredData = filteredData.map((promotion) => {
                if (
                    !promotion.promotionGifts ||
                    promotion.promotionGifts.length === 0
                ) {
                    return promotion
                }

                // Create a copy of promotionGifts to modify
                const updatedPromotionGifts = promotion.promotionGifts.map(
                    (gift) => {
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
                                gift.giftInfo.subGiftInfos.filter((subGift) => {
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
                                })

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
                    },
                )

                // Return the updated promotion with filtered subGiftInfos
                return {
                    ...promotion,
                    promotionGifts: updatedPromotionGifts,
                }
            })
        }

        if (selectedPromotionType.code) {
            filteredData = filteredData.filter(
                (promotion) =>
                    promotion.promotionType?.code ===
                    selectedPromotionType.code,
            )
        }

        setDataPromotion(filteredData)
        handleRefresh()
    }, [selectedPromotionType, dataItemCart, selectedItem, searchText])

    const onSearch = useCallback(() => {
        filterPromotions()
    }, [filterPromotions])

    const handleRefresh = useCallback(() => {
        setRefreshKey((prevKey) => !prevKey)
    }, [])

    const reloadData = useCallback(
        (response) => {
            setValidPromotionData(response)
            filterPromotions()
        },
        [filterPromotions],
    )

    const selectParentPromotion = useCallback(
        (item) => {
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
            let payload = {
                postId: productId,
                quantity: productQuantity,
                promotionRequests: promotionGiftRequests,
                promotionIds: promotionGiftRequests.map((e) => e.promotionId),
                // customerId: customer.customerId,
                warehouseCode: warehouseCode,
            }
            if (dataItemCart?.postType?.code === 'GROUP') {
                const postSubPostPromotions = (
                    dataSelected.find((e) => e.postId === productId)
                        ?.customerCartPostRequestList || []
                ).map((item) => {
                    return {
                        quantity: item.postQuantity,
                        postId: item.postId,
                    }
                })
                payload = {
                    ...payload,
                    postSubPostPromotions: postSubPostPromotions,
                }
            }
            checkValidPromotion(productId, payload)
                .then((res) => {
                    if (res.status === 200) {
                        const arrRef = validPromotionData.map((e) => {
                            return e.id
                        })
                        reloadData(res.response)
                        dispatch(
                            saleDraftOrderActions.updatePromotion({
                                postId: productId,
                                promotionRequests: promotionGiftRequests,
                                arrRef: arrRef,
                            }),
                        )
                    }
                })
                .catch((err) => {
                    console.log('err', err)
                    Alert.alert('Thông báo', err.message)
                })
        },
        [
            dataSelected,
            productId,
            productQuantity,
            customer.customerId,
            dispatch,
            reloadData,
        ],
    )

    const selectPromotion = useCallback(
        (item, dataPromotion) => {
            const itemPromotion = dataPromotion?.promotionGifts?.find(
                (promotion) => promotion.id === item.id,
            )

            const isSelectedPromotion =
                itemPromotion?.giftInfo.postType.code === 'SINGLE'
                    ? itemPromotion?.giftInfo?.isChosenGift
                    : itemPromotion?.giftInfo.subGiftInfos?.some(
                          (subGiftInfo) => subGiftInfo.subPost.isChosenGift,
                      )

            let promotionGiftRequests =
                dataSelected.find((e) => e.postId === productId)
                    ?.promotionRequests || []

            const indexSelectedPromotionParent =
                promotionGiftRequests.findIndex(
                    (e) => e.promotionId === dataPromotion.id,
                )
            if (isSelectedPromotion) {
                const updatedPromotionGiftRequests = [...promotionGiftRequests]
                const updatedPromotionParent = {
                    ...updatedPromotionGiftRequests[
                        indexSelectedPromotionParent
                    ],
                    promotionGiftRequests: updatedPromotionGiftRequests[
                        indexSelectedPromotionParent
                    ]?.promotionGiftRequests
                        .map((e) => {
                            if (e.promotionGiftId === item.id) {
                                return null
                            }
                            return e
                        })
                        .filter((e) => e !== null),
                }

                updatedPromotionGiftRequests[indexSelectedPromotionParent] =
                    updatedPromotionParent
                promotionGiftRequests = updatedPromotionGiftRequests
            } else {
                const updatedPromotionGiftRequests = [...promotionGiftRequests]

                if (item.giftInfo.postType.code === 'SINGLE') {
                    const singleGiftRequest = {
                        giftId: item.giftInfo.id,
                        giftIsChosen: true,
                        giftQuantity: 1,
                        promotionGiftId: item.id,
                    }

                    updatedPromotionGiftRequests[indexSelectedPromotionParent] =
                        {
                            ...updatedPromotionGiftRequests[
                                indexSelectedPromotionParent
                            ],
                            promotionGiftRequests: [
                                ...(updatedPromotionGiftRequests[
                                    indexSelectedPromotionParent
                                ].promotionGiftRequests || []),
                                singleGiftRequest,
                            ],
                        }
                } else {
                    const promotionGiftRequestsSub =
                        item.giftInfo.subGiftInfos.map((subGiftInfo) => ({
                            giftId: subGiftInfo.subPost.id,
                            giftIsChosen: true,
                            giftQuantity: 1,
                            promotionGiftId: item.id,
                        }))

                    const newPromotionRequest = {
                        giftId: item.giftInfo.id,
                        giftIsChosen: true,
                        giftQuantity: 1,
                        promotionGiftId: item.id,
                        promotionGiftRequests: promotionGiftRequestsSub,
                    }

                    updatedPromotionGiftRequests[indexSelectedPromotionParent] =
                        {
                            ...updatedPromotionGiftRequests[
                                indexSelectedPromotionParent
                            ],
                            promotionGiftRequests: [
                                ...(updatedPromotionGiftRequests[
                                    indexSelectedPromotionParent
                                ].promotionGiftRequests || []),
                                newPromotionRequest,
                            ],
                        }
                }

                promotionGiftRequests = updatedPromotionGiftRequests
            }

            checkValidPromotion(productId, {
                postId: productId,
                quantity: productQuantity,
                promotionRequests: promotionGiftRequests,
                promotionIds: promotionGiftRequests.map((e) => e.promotionId),
                // customerId: customer.customerId,
                warehouseCode: warehouseCode,
            })
                .then((res) => {
                    if (res.status === 200) {
                        reloadData(res.response)
                        dispatch(
                            saleDraftOrderActions.updatePromotion({
                                postId: productId,
                                promotionRequests: promotionGiftRequests,
                            }),
                        )
                    }
                })
                .catch((err) => {
                    console.log('err', err)
                    Alert.alert('Thông báo', err.error_message)
                })
        },
        [
            dataSelected,
            productId,
            productQuantity,
            customer.customerId,
            dispatch,
            reloadData,
        ],
    )

    const changeValuePromotion = useCallback(
        (value, item, dataPromotion, dataSelected) => {
            let promotionGiftRequests =
                dataSelected.find((e) => e.postId === productId)
                    ?.promotionRequests || []

            const indexSelectedPromotionParent =
                promotionGiftRequests.findIndex(
                    (e) => e.promotionId === dataPromotion?.id,
                )

            if (indexSelectedPromotionParent !== -1) {
                if (value === 0) {
                    const updatedPromotionGiftRequests = [
                        ...promotionGiftRequests,
                    ]
                    const updatedPromotionParent = {
                        ...updatedPromotionGiftRequests[
                            indexSelectedPromotionParent
                        ],
                        promotionGiftRequests: updatedPromotionGiftRequests[
                            indexSelectedPromotionParent
                        ]?.promotionGiftRequests.filter(
                            (e) => e.promotionGiftId !== item.id,
                        ),
                    }

                    updatedPromotionGiftRequests[indexSelectedPromotionParent] =
                        updatedPromotionParent
                    promotionGiftRequests = updatedPromotionGiftRequests
                } else {
                    const updatedPromotionGiftRequests = [
                        ...promotionGiftRequests,
                    ]

                    if (item.giftInfo.postType.code === 'SINGLE') {
                        const updatedPromotionParent = {
                            ...updatedPromotionGiftRequests[
                                indexSelectedPromotionParent
                            ],
                        }
                        const updatedPromotionGifts = [
                            ...updatedPromotionParent?.promotionGiftRequests,
                        ]
                        const indexNewPromotionGiftRequest =
                            updatedPromotionGifts.findIndex(
                                (e) => e.promotionGiftId === item.id,
                            )

                        if (indexNewPromotionGiftRequest !== -1) {
                            const updatedGiftRequest = {
                                ...updatedPromotionGifts[
                                    indexNewPromotionGiftRequest
                                ],
                                giftQuantity: value,
                            }
                            updatedPromotionGifts[
                                indexNewPromotionGiftRequest
                            ] = updatedGiftRequest
                            updatedPromotionParent.promotionGiftRequests =
                                updatedPromotionGifts
                            updatedPromotionGiftRequests[
                                indexSelectedPromotionParent
                            ] = updatedPromotionParent
                            promotionGiftRequests = updatedPromotionGiftRequests
                        }
                    }

                    promotionGiftRequests = updatedPromotionGiftRequests
                }
            }

            checkValidPromotion(productId, {
                postId: productId,
                quantity: productQuantity,
                promotionRequests: promotionGiftRequests,
                promotionIds: promotionGiftRequests.map((e) => e.promotionId),
                // customerId: customer.customerId,
                // Bỏ customerId thay bằng warehouse code
                warehouseCode: warehouseCode,
            })
                .then((res) => {
                    if (res.status === 200) {
                        reloadData(res.response)
                        dispatch(
                            saleDraftOrderActions.updatePromotion({
                                postId: productId,
                                promotionRequests: promotionGiftRequests,
                            }),
                        )
                    }
                })
                .catch((err) => {
                    console.log('err', err)
                    handleRefresh()
                    Alert.alert('Thông báo', err.error_message)
                })
        },
        [
            dataSelected,
            productId,
            productQuantity,
            customer.customerId,
            dispatch,
            reloadData,
            handleRefresh,
        ],
    )

    const selectSubPromotion = useCallback(
        (
            item,
            isSelectedPromotion,
            isSelectedParent,
            itemPromotion,
            dataPromotion,
            dataSelected,
        ) => {
            const value = isSelectedPromotion ? 0 : 1
            // Find the existing promotion gift requests for the product
            const promotionGiftRequests =
                dataSelected.find((e) => e.postId === productId)
                    ?.promotionRequests || []

            // Find the parent promotion data
            const parentIndex = promotionGiftRequests.findIndex(
                (e) => e.promotionId === dataPromotion.id,
            )

            if (parentIndex === -1) {
                console.log('Parent promotion not found')
                return
            }

            // Create a deep copy of the promotion gift requests to avoid mutation issues
            let updatedPromotionGiftRequests = JSON.parse(
                JSON.stringify(promotionGiftRequests),
            )

            // Find the level 1 sub-promotion (parent gift)
            const subLv1Index = updatedPromotionGiftRequests[
                parentIndex
            ].promotionGiftRequests.findIndex(
                (e) => e.giftId === itemPromotion.giftInfo.id,
            )

            if (subLv1Index === -1) {
                const updatedPromotionGiftRequestsCopy = [
                    ...updatedPromotionGiftRequests,
                ]
                const newSubPromotion = {
                    giftId: item.subPost.id,
                    giftIsChosen: true,
                    giftQuantity: value,
                    promotionGiftId: itemPromotion.id,
                    promotionGiftRequests: [],
                }

                const newPromotionGiftRequests = [
                    ...(updatedPromotionGiftRequestsCopy[parentIndex]
                        ?.promotionGiftRequests || []),
                    {
                        giftId: itemPromotion.giftInfo.id,
                        giftIsChosen: false,
                        giftQuantity: 1,
                        promotionGiftId: itemPromotion.id,
                        promotionGiftRequests: [newSubPromotion],
                    },
                ]

                updatedPromotionGiftRequestsCopy[parentIndex] = {
                    ...updatedPromotionGiftRequestsCopy[parentIndex],
                    promotionGiftRequests: newPromotionGiftRequests,
                }

                updatedPromotionGiftRequests = updatedPromotionGiftRequestsCopy
                // return
            } else {
                // Find the level 2 sub-promotion (child gift)
                const subLv2Index = updatedPromotionGiftRequests[
                    parentIndex
                ].promotionGiftRequests[
                    subLv1Index
                ].promotionGiftRequests.findIndex(
                    (e) => e.giftId === item.subPost.id,
                )

                // Handle different cases based on value and existence of sub-promotion
                if (subLv2Index !== -1 && value !== 0) {
                    // Update existing sub-promotion quantity
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[subLv1Index].promotionGiftRequests[
                        subLv2Index
                    ].giftQuantity = value
                } else if (subLv2Index !== -1 && value === 0) {
                    // Remove sub-promotion if quantity is 0
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[
                        subLv1Index
                    ].promotionGiftRequests.splice(subLv2Index, 1)
                } else if (subLv2Index === -1 && value !== 0) {
                    // Add new sub-promotion
                    const newSubPromotion = {
                        giftId: item.subPost.id,
                        giftIsChosen: true,
                        giftQuantity: value,
                        promotionGiftId: itemPromotion.id,
                        promotionGiftRequests: [],
                    }
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[
                        subLv1Index
                    ].promotionGiftRequests.push(newSubPromotion)
                }
            }

            const newPromotionGiftRequests = updatedPromotionGiftRequests

            checkValidPromotion(productId, {
                postId: productId,
                quantity: productQuantity,
                promotionRequests: newPromotionGiftRequests,
                promotionIds: newPromotionGiftRequests.map(
                    (e) => e.promotionId,
                ),
                // customerId: customer.customerId,
                warehouseCode: warehouseCode,
            })
                .then((res) => {
                    if (res.status === 200) {
                        reloadData(res.response)
                        dispatch(
                            saleDraftOrderActions.updatePromotion({
                                postId: productId,
                                promotionRequests: newPromotionGiftRequests,
                            }),
                        )
                    }
                })
                .catch((err) => {
                    handleRefresh()
                    Alert.alert('Thông báo', err.error_message)
                })
        },
        [
            dataSelected,
            productId,
            productQuantity,
            customer.customerId,
            dispatch,
            reloadData,
        ],
    )

    const changeValueSubPromotion = useCallback(
        (
            value,
            item,
            isSelectedParent,
            itemPromotion,
            dataPromotion,
            dataSelected,
        ) => {
            // Find the existing promotion gift requests for the product
            const promotionGiftRequests =
                dataSelected.find((e) => e.postId === productId)
                    ?.promotionRequests || []

            // Find the parent promotion data
            const parentIndex = promotionGiftRequests.findIndex(
                (e) => e.promotionId === dataPromotion.id,
            )

            if (parentIndex === -1) {
                console.log('Parent promotion not found')
                return
            }

            // Create a deep copy of the promotion gift requests to avoid mutation issues
            let updatedPromotionGiftRequests = JSON.parse(
                JSON.stringify(promotionGiftRequests),
            )

            // Find the level 1 sub-promotion (parent gift)
            const subLv1Index = updatedPromotionGiftRequests[
                parentIndex
            ].promotionGiftRequests.findIndex(
                (e) => e.giftId === itemPromotion.giftInfo.id,
            )

            if (subLv1Index === -1) {
                const updatedPromotionGiftRequestsCopy = [
                    ...updatedPromotionGiftRequests,
                ]
                const newSubPromotion = {
                    giftId: item.subPost.id,
                    giftIsChosen: true,
                    giftQuantity: value,
                    promotionGiftId: itemPromotion.id,
                    promotionGiftRequests: [],
                }

                const newPromotionGiftRequests = [
                    ...(updatedPromotionGiftRequestsCopy[parentIndex]
                        ?.promotionGiftRequests || []),
                    {
                        giftId: itemPromotion.giftInfo.id,
                        giftIsChosen: false,
                        giftQuantity: 1,
                        promotionGiftId: itemPromotion.id,
                        promotionGiftRequests: [newSubPromotion],
                    },
                ]

                updatedPromotionGiftRequestsCopy[parentIndex] = {
                    ...updatedPromotionGiftRequestsCopy[parentIndex],
                    promotionGiftRequests: newPromotionGiftRequests,
                }

                updatedPromotionGiftRequests = updatedPromotionGiftRequestsCopy
                // return
            } else {
                // Find the level 2 sub-promotion (child gift)
                const subLv2Index = updatedPromotionGiftRequests[
                    parentIndex
                ].promotionGiftRequests[
                    subLv1Index
                ].promotionGiftRequests.findIndex(
                    (e) => e.giftId === item.subPost.id,
                )

                // Handle different cases based on value and existence of sub-promotion
                if (subLv2Index !== -1 && value !== 0) {
                    // Update existing sub-promotion quantity
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[subLv1Index].promotionGiftRequests[
                        subLv2Index
                    ].giftQuantity = value
                } else if (subLv2Index !== -1 && value === 0) {
                    // Remove sub-promotion if quantity is 0
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[
                        subLv1Index
                    ].promotionGiftRequests.splice(subLv2Index, 1)
                } else if (subLv2Index === -1 && value !== 0) {
                    // Add new sub-promotion
                    const newSubPromotion = {
                        giftId: item.subPost.id,
                        giftIsChosen: true,
                        giftQuantity: value,
                        promotionGiftId: itemPromotion.id,
                        promotionGiftRequests: [],
                    }
                    updatedPromotionGiftRequests[
                        parentIndex
                    ].promotionGiftRequests[
                        subLv1Index
                    ].promotionGiftRequests.push(newSubPromotion)
                }
            }

            const newPromotionGiftRequests = updatedPromotionGiftRequests

            checkValidPromotion(productId, {
                postId: productId,
                quantity: productQuantity,
                promotionRequests: newPromotionGiftRequests,
                promotionIds: newPromotionGiftRequests.map(
                    (e) => e.promotionId,
                ),
                // customerId: customer.customerId,
                warehouseCode: warehouseCode,
            })
                .then((res) => {
                    if (res.status === 200) {
                        reloadData(res.response)
                        dispatch(
                            saleDraftOrderActions.updatePromotion({
                                postId: productId,
                                promotionRequests: newPromotionGiftRequests,
                            }),
                        )
                    }
                })
                .catch((err) => {
                    handleRefresh()
                    Alert.alert('Thông báo', err.error_message)
                })
        },
        [
            dataSelected,
            productId,
            productQuantity,
            customer.customerId,
            dispatch,
            reloadData,
            handleRefresh,
        ],
    )

    const handleConfirm = useCallback(() => {
        rootNavigation.current?.goBack?.()
        dispatch(saleDraftOrderActions.setFlagReload())
    }, [dispatch])

    // Render methods
    const renderPromotionProductSheet = () => (
        <Actionsheet
            isOpen={showPromotionProduct}
            onClose={() => setShowPromotionProduct(false)}
        >
            <PromotionProductSheet />
        </Actionsheet>
    )

    const renderSelectPromotionTypeSheet = () => (
        <Actionsheet
            isOpen={showPromotionType}
            onClose={() => setShowPromotionType(false)}
        >
            <SelectPromotionTypeSheet
                onSelect={(item) => {
                    setSelectedPromotionType(item)
                    setShowPromotionType(false)
                }}
                selected={selectedPromotionType}
                onClose={() => setShowPromotionType(false)}
            />
        </Actionsheet>
    )

    return (
        <SafeAreaView style={styles.container}>
            <Header
                onPressGoBack={() => {
                    rootNavigation.current?.goBack?.()
                    dispatch(saleDraftOrderActions.setFlagReload())
                }}
                title="Chọn CTKM"
            />

            <View style={{paddingHorizontal: 12, marginTop: 8}}>
                <SearchBar
                    searchText={searchText}
                    setSearchText={setSearchText}
                    onSearch={onSearch}
                />
                <FilterBar
                    selectedItem={dataItemCart}
                    setShowPromotionType={setShowPromotionType}
                />
            </View>

            <FlatList
                style={{flex: 1, paddingHorizontal: 12}}
                data={dataPromotion}
                renderItem={({item, index}) => (
                    <PromotionItem
                        item={item}
                        index={index}
                        collapses={collapses}
                        setCollapses={setCollapses}
                        validPromotionData={validPromotionData}
                        dataSelected={dataSelected}
                        productId={productId}
                        selectParentPromotion={selectParentPromotion}
                        selectPromotion={selectPromotion}
                        changeValuePromotion={changeValuePromotion}
                        selectSubPromotion={selectSubPromotion}
                        changeValueSubPromotion={changeValueSubPromotion}
                        refreshKey={refreshKey}
                    />
                )}
                keyExtractor={(item, index) => `${index.toString()}-sub`}
                extraData={refreshKey}
                removeClippedSubviews
            />

            <BottomBar
                onConfirm={handleConfirm}
                productId={productId}
                dataSelected={dataSelected}
                handleRefresh={setRefreshKey}
                reloadData={reloadData}
                validPromotion={validPromotion}
            />

            {renderPromotionProductSheet()}
            {renderSelectPromotionTypeSheet()}
        </SafeAreaView>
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
        marginHorizontal: 5,
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
})

export default SelectPromotionForSelectProductScreen
