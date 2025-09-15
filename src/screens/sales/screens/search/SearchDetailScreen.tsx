import React from 'react'
import {
    ic_arrow_down,
    ic_back,
    ic_cart_detail,
    ic_emptyIcon,
    icFilterBottom,
    icSearchBottom,
} from '@/assets'
import {Colors, HeightScreen, rootNavigation, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import {HStack, View, Text, FlatList, Actionsheet} from 'native-base'
import {FC, memo, useCallback, useEffect, useState} from 'react'
import {TextInput} from 'react-native'
import {StyleSheet} from 'react-native'
import SelectProductItemCard from '../../components/SelectProductItemCard'
import SelectProductCategorySheet from '../../components/SelectProductCategorySheet'
import OrderDraftFilterSheet from '../../components/OrderDraftFilterSheet'
import SelectWarehouseSheet from '../../components/SelectWarehouseSheet'
import {
    searchProductSale,
    getDetailCustomer,
    getWarehouseWithCustomer,
} from './helper'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks'
import {getProductCategory} from '../../helper'
import {Authentication} from '@/core'

const SearchDetailScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {textSearch, isPromotion} = params

    const [showProductCategory, setShowProductCategory] = useState(false)
    const [showOrderDraftFilter, setShowOrderDraftFilter] = useState(false)
    const [showWarehouse, setShowWarehouse] = useState(false)
    const [data, setData] = useState<any>([])
    const [page, setPage] = useState(0)
    const [search, setSearch] = useState(textSearch)
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const [category, setCategory] = useState([])
    const [categoryName, setCategoryName] = useState<string[]>([])
    const [postType, setPostType] = useState('')
    const [price, setPrice] = useState('')
    const cartId = params?.cartId
    const [warehouses, setWarehouses] = useState([])
    const [warehouseDefault, setWarehouseDefault] = useState(null)
    const [warehouseCode, setWarehouseCode] = useState('')
    const [warehouseName, setWarehouseName] = useState('Tất cả')
    const [selectedWarehouse, setSelectedWarehouse] = useState<any>({
        code: '',
        name: 'Tất cả',
    })
    const [dataCategory, setDataCategory] = useState<any>([])
    const [selectedCategory, setSelectedCategory] = useState<any>([
        {id: 0, name: 'Tất cả'},
    ])
    const [isOnlyPromotion, setIsOnlyPromotion] = useState(isPromotion)
    const dataSelected = useSelector(
        (state: any) => state.saleDraftOrder.carts, // KHÔNG TÌM THẤY RootState   -> thay bằng any
    )
    const customer = useSelector(
        (state: any) => state.saleDraftOrder.customer, // KHÔNG TÌM THẤY RootState   -> thay bằng any
    )
    const dispatch = useDispatch()
    const handleSelectData = (item: any) => {
        const isItemExist = dataSelected.some(
            (cartItem) => cartItem.postId === item.postId,
        )
        if (!isItemExist) {
            dispatch(saleDraftOrderActions.addToCart(item))
        } else {
            dispatch(saleDraftOrderActions.removeFromCart(item.postId))
        }
    }

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])
    useEffect(() => {
        loadData()
    }, [])

    useEffect(() => {
        loadData()
    }, [page])

    const resetState = () => {
        setData([])
        setPage(0)
        setLoading(false)
        setHasMore(true)
    }

    const loadData = (
        currentSearch = search,
        currentCategory = category,
        currentPostType = postType,
        currentPrice = price,
        currentWarehouseCode = warehouseCode,
        currentIsOnlyPromotion = isOnlyPromotion,
    ) => {
        if (loading || !hasMore) return

        setLoading(true)
        searchProductSale({
            page,
            search: currentSearch,
            category: currentCategory,
            postType: currentPostType,
            customerId: customer.customerId,
            price: currentPrice,
            warehouseCode: currentWarehouseCode,
            isOnlyPromotion: currentIsOnlyPromotion,
        }).then((res) => {
            if (res.status == 200 && res.response && res.response.items) {
                setData((prevData) =>
                    page === 0
                        ? res.response.items
                        : [...prevData, ...res.response.items],
                )
                setHasMore(res.response.totalPages >= res.response.currentPage)
            }
            setLoading(false)
        })
    }

    const handleSearch = () => {
        resetState()
        loadData(search, category, postType, price)
    }

    const handleLoadMore = () => {
        if (!loading && hasMore) {
            setPage((prevPage) => prevPage + 1)
        }
    }
    const onSelectCategory = (item) => {
        const removeAllOptions = item.filter((i) => i.id !== 0)
        setShowProductCategory(false)
        setCategory(removeAllOptions.map((i) => i.id))
        setCategoryName(removeAllOptions.map((i) => i.name))
        resetState()
        loadData(
            search,
            removeAllOptions.length == 0
                ? ''
                : removeAllOptions.map((i) => i.id),
            postType,
        )
    }
    const onFilter = (filter, price) => {
        setShowOrderDraftFilter(false)
        setPostType(filter)
        setPrice(price)
        setIsOnlyPromotion(isOnlyPromotion)
        resetState()
        loadData(
            search,
            category,
            filter,
            price,
            warehouseCode,
            isOnlyPromotion,
        )
    }
    // Call API Init
    useEffect(() => {
        // customer.customerId null -> Comment đoạn này
        getWarehouseWithCustomer().then((res) => {
            if (res.response) {
                const activeWarehouses = res.response.filter(
                    (item) => item.isActive,
                )
                setWarehouses(activeWarehouses)
                const whCode = activeWarehouses[0].code
                setWarehouseCode(activeWarehouses[0].code)
                if (activeWarehouses.length > 0) {
                    setSelectedWarehouse(activeWarehouses[0])
                    setWarehouseName(activeWarehouses[0].name || 'Tất cả')
                }
            }
        })
        getDetailCustomer(customer.customerId).then((res) => {
            if (res.status == 200 && res.response) {
                loadData(search, category, postType, price, warehouseCode)
            }
        })
        getProductCategory().then((res) => {
            if (res.response) {
                const dataSelected = [{id: 0, name: 'Tất cả'}, ...res.response]
                setDataCategory(dataSelected)
                setSelectedCategory(
                    dataSelected.map((item) => ({
                        id: item.id,
                        name: item.name,
                    })),
                )
            }
        })
    }, [])

    const renderSelectProductCategorySheet = () => {
        return (
            <Actionsheet
                isOpen={showProductCategory}
                onClose={() => {
                    setShowProductCategory(false)
                }}
            >
                <SelectProductCategorySheet
                    dataCategory={dataCategory}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    onSelect={(item) => {
                        if (item.length > 0) {
                            onSelectCategory(item)
                        } else {
                            onSelectCategory([{id: 0, name: 'Tất cả'}])
                        }
                    }}
                    onClose={() => {
                        setShowProductCategory(false)
                    }}
                />
            </Actionsheet>
        )
    }
    const renderOrderDraftFilterSheet = () => {
        return (
            <OrderDraftFilterSheet
                isOpen={showOrderDraftFilter}
                warehouses={warehouses}
                defaultWarehouse={warehouseDefault}
                defaultWarehouseCode={warehouseCode}
                onFilter={onFilter}
                defaultPromotion={isPromotion}
                onClose={() => {
                    setShowOrderDraftFilter(false)
                }}
            />
        )
    }

    const onSelectWarehouse = useCallback(
        (warehouse) => {
            if (!warehouse) {
                return
            }

            try {
                setWarehouseCode(warehouse.code || '')
                setWarehouseName(warehouse.name || 'Tất cả')
                setShowWarehouse(false)
                resetState()

                // Delay loadData slightly to ensure state updates complete
                setTimeout(() => {
                    loadData(
                        search,
                        category,
                        postType,
                        price,
                        warehouse.code || '',
                        isOnlyPromotion,
                    )
                }, 0)
            } catch (error) {
                console.warn('Error in onSelectWarehouse:', error)
                setShowWarehouse(false)
                setWarehouseName('Tất cả')
            }
        },
        [
            resetState,
            loadData,
            search,
            category,
            postType,
            price,
            isOnlyPromotion,
        ],
    )

    const renderWarehouseSheet = useCallback(() => {
        return (
            <Actionsheet
                isOpen={showWarehouse}
                onClose={() => {
                    setShowWarehouse(false)
                }}
            >
                <SelectWarehouseSheet
                    warehouses={warehouses}
                    selectedWarehouse={selectedWarehouse}
                    setSelectedWarehouse={setSelectedWarehouse}
                    onSelect={(warehouse) => {
                        onSelectWarehouse(warehouse)
                    }}
                    onClose={() => {
                        setShowWarehouse(false)
                    }}
                />
            </Actionsheet>
        )
    }, [showWarehouse, onSelectWarehouse, warehouses, selectedWarehouse])
    const addItemsCartDraft = (items) => {
        // createDraftOrder(customer).then((res) => {
        //     if (res.status == 200 && res.response) {
        //         const cartId = res.response
        //         const updatedItems = items.map((item) => ({...item, cartId}))
        //         addItemsCart(updatedItems)
        //             .then((addItemsRes) => {
        //                 if (addItemsRes.status == 200) {
        //                     startFeature({
        //                         feature: 'SalePayment',
        //                         params: {
        //                             cart: {
        //                                 id: cartId,
        //                                 customer: {
        //                                     name: customer.name || '',
        //                                     phone:
        //                                         customer.deliveryPhoneNumber ||
        //                                         '',
        //                                     address:
        //                                         customer.deliveryAddress || '',
        //                                 },
        //                             },
        //                         },
        //                     })
        //                 }
        //             })
        //             .catch((err) => {
        //                 console.log('err', err)
        //             })
        //     }
        // })
        startFeature({
            feature: 'SaleDraftOrder',
            params: {
                title: 'Chọn khách hàng',
            },
        })
    }
    const onPressBundle = async (item, subPost) => {
        startFeature({
            feature: 'SaleSelectBundle',
            params: {item, subPost, cartId},
        })
    }

    const renderChip = () => {
        if (categoryName.length) {
            if (categoryName.length === 1) return categoryName[0]
            if (categoryName.length < dataCategory.length - 1)
                return `${categoryName[0]}, ...`
        }
        return 'Tất cả'
    }

    const renderHeader = () => {
        return (
            <HStack
                style={{
                    marginTop: 12,
                    paddingHorizontal: 12,
                    justifyContent: 'space-between',
                    paddingBottom: 12,
                }}
            >
                {/* <BaseTouchable
                    customStyle={[
                        {
                            flexDirection: 'row',
                            height: 32,
                            borderRadius: 16,
                            backgroundColor: '#EAEAEA',
                            paddingHorizontal: 8,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 8,
                        },
                    ]}
                    onPress={() => {
                        setShowProductCategory(true)
                    }}
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            lineHeight: 18,
                            margin: 4,
                        }}
                    >
                        {`Ngành: ${renderChip()}`}
                    </Text>
                    <BaseIcon source={ic_arrow_down} size={6} />
                </BaseTouchable> */}
                <BaseTouchable
                    customStyle={[
                        {
                            flexDirection: 'row',
                            height: 32,
                            borderRadius: 16,
                            backgroundColor: '#EAEAEA',
                            paddingHorizontal: 8,
                            alignItems: 'center',
                            justifyContent: 'center',
                        },
                    ]}
                    onPress={() => setShowWarehouse(true)}
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            lineHeight: 18,
                            margin: 4,
                        }}
                    >
                        Kho:{' '}
                        {warehouseName.includes('Tất cả')
                            ? 'Tất cả'
                            : warehouseName}
                    </Text>
                    <BaseIcon source={ic_arrow_down} size={6} />
                </BaseTouchable>
                <HStack style={{gap: 8}}>
                    <BaseTouchable
                        style={{
                            height: 32,
                            width: 32,
                            borderRadius: 16,
                            backgroundColor: Colors.backgroundColor3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            setShowOrderDraftFilter(true)
                        }}
                    >
                        <BaseIcon source={icFilterBottom} size={16} />
                    </BaseTouchable>
                    {/* <BaseTouchable
                        style={{
                            height: 32,
                            width: 32,
                            borderRadius: 16,
                            backgroundColor: Colors.backgroundColor3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <BaseIcon source={icMenu} size={16} />
                    </BaseTouchable> */}
                </HStack>
            </HStack>
        )
    }
    const ListEmptyComponent = useCallback(
        () => (
            <View
                style={{
                    flex: 1,
                    height: HeightScreen - 250,
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 12,
                }}
            >
                <BaseIcon source={ic_emptyIcon} size={48} />
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        marginTop: 8,
                        color: Colors.text2,
                    }}
                >
                    Không có dữ liệu
                </Text>
            </View>
        ),
        [],
    )
    return (
        <View style={{backgroundColor: Colors.backgroundColor4, flex: 1}}>
            <HStack style={{paddingTop: useSafeAreaInsets().top}}>
                <BaseTouchable
                    style={{padding: 12}}
                    onPress={() => rootNavigation.current?.goBack()}
                >
                    <BaseIcon size={24} source={ic_back} />
                </BaseTouchable>
                <View style={styles.search}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType="search"
                            value={search}
                            onChangeText={setSearch}
                            onSubmitEditing={handleSearch}
                        />
                    </View>
                </View>
            </HStack>
            {renderHeader()}
            <FlatList
                data={data}
                style={{
                    backgroundColor: Colors.backgroundColor2,
                    flex: 1,
                }}
                renderItem={({item}: any) => (
                    <SelectProductItemCard
                        setSelected={handleSelectData}
                        item={item}
                        showAdditonal={() => {}}
                        onPressBundle={(subPost) => {
                            onPressBundle(item, subPost)
                        }}
                        cartId={cartId}
                        gotoPromotion={() => {
                            startFeature({
                                feature: 'SelectPromotionForSelectProduct',
                                params: {item},
                            })
                        }}
                    />
                )}
                ListEmptyComponent={ListEmptyComponent}
                keyExtractor={(item, index) => index.toString()}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ItemSeparatorComponent={() => <View style={{height: 12}} />}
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
                        addItemsCartDraft(dataSelected)
                    }}
                >
                    <BaseIcon
                        source={ic_cart_detail}
                        size={24}
                        tintColor={Colors.white}
                    />
                    <Text
                        style={[
                            styles.confirmText,
                            {fontSize: 18, marginLeft: 8},
                        ]}
                    >
                        Thêm vào giỏ hàng ({dataSelected.length})
                    </Text>
                </BaseTouchable>
            </HStack>
            {renderSelectProductCategorySheet()}
            {renderOrderDraftFilterSheet()}
            {renderWarehouseSheet()}
        </View>
    ) // or return an appropriate JSX element
}
const styles = StyleSheet.create({
    search: {
        flexDirection: 'row',
        flex: 1,
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 44,
        marginHorizontal: 12,
        marginLeft: 0,
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 6,
    },
    btnFilter: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.gray2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputSearch: {
        flex: 1,
        marginLeft: 12,
    },
    input: {
        height: 44,
    },
    history: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 12,
        alignItems: 'center',
        marginTop: 25.5,
    },
    txtHistory: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
    },
    itemSearch: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 38,
        backgroundColor: Colors.backgroundColor2,
        marginRight: 12,
        marginBottom: 12,
        alignSelf: 'center',
    },
    itemSuggest: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 38,
        backgroundColor: Colors.backgroundColor7,
        marginRight: 12,
        marginBottom: 12,
        alignSelf: 'center',
    },
    historyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 12,
        paddingHorizontal: 12,
        paddingBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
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
        backgroundColor: Colors.backgroundColor4,
    },
    searchAndFilterContainer: {
        flex: 1,
        flexDirection: 'row-reverse',
        gap: 24,
        alignItems: 'center',
        marginTop: 8,
        paddingHorizontal: 12,
        height: 44,
        maxHeight: 44,
        zIndex: 2,
        justifyContent: 'space-between',
        paddingBottom: 12,
    },
    buttonContainer: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 18,
        borderWidth: 0.5,
        borderColor: Colors.backgroundColor2,
        backgroundColor: Colors.backgroundColor3,
    },
})
export default memo(SearchDetailScreen)
