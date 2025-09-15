import {
    ic_arrow_down,
    ic_arrow_orange,
    ic_cart_detail,
    ic_close_modal,
    ic_emptyIcon,
    icFilter,
    icSearchBottom,
} from '@/assets'
import {
    backToTop,
    Colors,
    HeightScreen,
    rootNavigation,
    showToast,
    startFeature,
} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {useAnalytic} from '@/core/analytic'
import {saleDraftOrderActions} from '@/ducks'
import {INavigatorProps} from '@/types'
import {Actionsheet, FlatList, HStack} from 'native-base'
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
    Alert,
    BackHandler,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useDispatch, useSelector} from 'react-redux'
import {HeaderText} from '../../../setting/components/Header'
import OrderDraftFilterSheet from '../../components/OrderDraftFilterSheet'
import SelectProductCategorySheet from '../../components/SelectProductCategorySheet'
import SelectWarehouseSheet from '../../components/SelectWarehouseSheet'
import SelectProductItemCard from '../../components/SelectProductItemCard'
import {getProductCategory} from '../../helper'
import {
    getDetailCustomer,
    getWarehouseWithCustomer,
    searchProductSale,
} from '../search/helper'
import {
    addItemsCart,
    createDraftOrder,
    getCategorySalesAdminWarehouse,
    updateWarehouse,
} from './helpers'
const MemoizedSelectProductItemCard = memo(
    ({item, showAdditonal, onPressBundle, cartId, gotoPromotion, filter}) => (
        <SelectProductItemCard
            item={item}
            showAdditonal={showAdditonal}
            onPressBundle={onPressBundle}
            cartId={cartId}
            gotoPromotion={gotoPromotion}
            filter={filter}
        />
    ),
    (prevProps, nextProps) => {
        // Deep comparison of filter object
        const isFilterEqual =
            (!prevProps.filter && !nextProps.filter) ||
            (prevProps.filter &&
                nextProps.filter &&
                prevProps.filter.q === nextProps.filter.q &&
                prevProps.filter.warehouseCode ===
                    nextProps.filter.warehouseCode &&
                prevProps.filter.sortPreDiscountPricePost ===
                    nextProps.filter.sortPreDiscountPricePost &&
                prevProps.filter.inventoryStatus ===
                    nextProps.filter.inventoryStatus &&
                prevProps.filter.categoryIds === nextProps.filter.categoryIds)

        return (
            prevProps.item.id === nextProps.item.id &&
            prevProps.cartId === nextProps.cartId &&
            prevProps.item.postQuantity === nextProps.item.postQuantity &&
            isFilterEqual
        )
    },
)

const SelectProductScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {cartId, isGotoFromPayment} = params
    const [showProductCategory, setShowProductCategory] = useState(false)
    const [showWarehouse, setShowWarehouse] = useState(false)
    const [showOrderDraftFilter, setShowOrderDraftFilter] = useState(false)
    const [data, setData] = useState<any>([])
    const [page, setPage] = useState(0)
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const [category, setCategory] = useState('')
    const [searchFocus, setSearchFocus] = useState(false)
    const searchInputRef = useRef<TextInput>(null)
    const valueSearchRef = useRef('')
    const [categoryName, setCategoryName] = useState('Tất cả')
    const [warehouses, setWarehouses] = useState([])
    const [warehouseDefault, setWarehouseDefault] = useState(null)
    const [selectedWarehouse, setSelectedWarehouse] = useState<any>(null)
    const [warehouseName, setWarehouseName] = useState('Tất cả')
    const [dataCategory, setDataCategory] = useState<any>([])
    const [selectedCategory, setSelectedCategory] = useState<any>([
        {id: 0, name: 'Tất cả'},
    ])
    // Filter
    const [postType, setPostType] = useState('')
    const [price, setPrice] = useState('')
    const [warehouseCode, setWarehouseCode] = useState('')
    const [inventoryStatus, setInventoryStatus] = useState('ALL')
    const [dataSelected, setDataSelected] = useState<any>([])
    const [isOnlyPromotion, setIsOnlyPromotion] = useState('')

    // FlatList optimization refs
    const flatListRef = useRef<FlatList>(null)
    const onEndReachedCalledDuringMomentum = useRef(false)

    // Selector
    const cartIdRedux = useSelector(
        (state: RootState) => state.saleDraftOrder.cartId,
    )
    const customer = useSelector(
        (state: RootState) => state.saleDraftOrder.customer,
    )
    const saleId = useSelector(
        (state: RootState) => state.authState.persist?.accountId,
    )
    const dispatch = useDispatch()
    const analytic = useAnalytic()

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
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

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => {
                Alert.alert('Xác nhận', 'Bạn chắc chắn muốn hủy soạn đơn?', [
                    {
                        text: 'Không',
                        style: 'destructive',
                    },
                    {
                        text: 'Đồng ý',
                        onPress: () => {
                            analytic.logEvent('click_delete_order')
                            addItemsCartDraft(dataSelected, () => {
                                dispatch(saleDraftOrderActions.resetCart())
                                backToTop()
                            })
                        },
                    },
                ])
                return true // Return true to prevent default back behavior
            },
        )

        return () => backHandler.remove()
    }, []) // Add dependencies

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const warehouseRes = await getWarehouseWithCustomer()
                let whCode = warehouseCode
                if (warehouseRes.status == 200 && warehouseRes.response) {
                    const activeWarehouses = warehouseRes.response.filter(
                        (item) => item.isActive,
                    )
                    setWarehouses(activeWarehouses)
                    whCode = activeWarehouses[0].code
                    setWarehouseCode(activeWarehouses[0].code)
                    if (activeWarehouses.length > 0) {
                        setSelectedWarehouse(activeWarehouses[0])
                        setWarehouseName(activeWarehouses[0].name || 'Tất cả')
                    }
                }

                const customerRes = await getDetailCustomer(customer.customerId)
                if (customerRes.status == 200 && customerRes.response) {
                    // Commented code preserved as in original
                    // const warehouseCode = res.response?.warehouse?.code || ''
                    // setWarehouseCode(res.response.warehouse.code)
                    // setWarehouseDefault(res.response.warehouse)
                    loadData(search, category, postType, price, whCode)
                }
            } catch (error) {
                console.error('Error fetching initial data:', error)
            }
        }

        fetchInitialData()
    }, [])

    useEffect(() => {
        if (page > 0) {
            loadData()
        }
    }, [page])

    const resetState = useCallback(() => {
        setData([])
        setPage(0)
        setLoading(false)
        setHasMore(true)
    }, [])

    const loadData = useCallback(
        (
            currentSearch = search,
            currentCategory = category,
            currentPostType = postType,
            currentPrice = price,
            currentWarehouseCode = warehouseCode,
            pg = page,
            currentInventoryStatus = inventoryStatus,
            currentIsOnlyPromotion = isOnlyPromotion,
        ) => {
            if (loading) return
            setLoading(true)
            searchProductSale({
                page: pg,
                search: currentSearch,
                category: currentCategory,
                postType: currentPostType,
                warehouseCode: currentWarehouseCode,
                price: currentPrice,
                inventoryStatus: currentInventoryStatus,
                isOnlyPromotion: currentIsOnlyPromotion,
            })
                .then((res) => {
                    if (
                        res.status == 200 &&
                        res.response &&
                        res.response.items
                    ) {
                        setData((prevData) =>
                            pg === 0
                                ? res.response.items
                                : [...prevData, ...res.response.items],
                        )
                        setHasMore(pg + 1 < res.response.totalPages)
                    }
                    setLoading(false)
                })
                .catch(({error_message}) => {
                    setLoading(false)
                    showToast({
                        status: 'error',
                        description: error_message || 'Đã có lỗi xảy ra',
                    })
                })
        },
        [
            loading,
            search,
            category,
            postType,
            price,
            warehouseCode,
            page,
            inventoryStatus,
            isOnlyPromotion,
        ],
    )

    const handleSearch = useCallback(async () => {
        const value = valueSearchRef.current
        setSearch(value)
        await resetState()
        await loadData(
            value,
            category,
            postType,
            price,
            warehouseCode,
            0,
            inventoryStatus,
            isOnlyPromotion,
        )
    }, [
        category,
        postType,
        price,
        warehouseCode,
        inventoryStatus,
        isOnlyPromotion,
        resetState,
        loadData,
    ])

    const handleLoadMore = useCallback(() => {
        if (!loading && hasMore && !onEndReachedCalledDuringMomentum.current) {
            onEndReachedCalledDuringMomentum.current = true
            setPage((prevPage) => prevPage + 1)
        }
    }, [loading, hasMore])

    const renderHeader = useMemo(() => {
        return (
            <View style={styles.searchAndFilterContainer}>
                <View style={{flexDirection: 'row-reverse', gap: 24}}>
                    <BaseTouchable
                        customStyle={styles.buttonContainer}
                        onPress={() => setShowOrderDraftFilter(true)}
                    >
                        <BaseIcon
                            source={icFilter}
                            width={18}
                            height={18}
                            size={36}
                        ></BaseIcon>
                    </BaseTouchable>
                    {search == '' && !searchFocus && (
                        <BaseTouchable
                            customStyle={styles.buttonContainer}
                            onPress={() => {
                                setSearchFocus(true)
                                setTimeout(() => {
                                    searchInputRef.current?.focus()
                                }, 200)
                            }}
                        >
                            <BaseIcon source={icSearchBottom} size={18} />
                        </BaseTouchable>
                    )}
                </View>
                {(search !== '' || searchFocus) && (
                    <View style={[styles.search]}>
                        <BaseIcon source={icSearchBottom} size={16} />
                        <View style={styles.inputSearch}>
                            <TextInput
                                ref={searchInputRef}
                                style={styles.input}
                                placeholder="Tìm kiếm"
                                returnKeyType="search"
                                onChangeText={(text) => {
                                    valueSearchRef.current = text
                                }}
                                // onChangeText={(text) => setSearch(text)}
                                onSubmitEditing={handleSearch}
                                onEndEditing={handleSearch}
                                selectionColor={Colors.orange2}
                                // value={search}
                            />
                        </View>
                        {valueSearchRef.current.length > 0 && (
                            <BaseTouchable
                                onPress={() => {
                                    valueSearchRef.current = ''
                                    setSearch('')
                                    searchInputRef.current?.clear()
                                    handleSearch()
                                }}
                                style={{
                                    height: 20,
                                    width: 20,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <BaseIcon source={ic_close_modal} size={12} />
                            </BaseTouchable>
                        )}
                    </View>
                )}
                <View style={{flexDirection: 'row', gap: 8}}>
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
                            },
                        ]}
                        onPress={() => setShowProductCategory(true)}
                    >
                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: '400',
                                lineHeight: 18,
                                margin: 4,
                            }}
                        >
                            Ngành:{' '}
                            {categoryName.includes('Tất cả')
                                ? 'Tất cả'
                                : categoryName}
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
                </View>
            </View>
        )
    }, [search, searchFocus, handleSearch, categoryName])

    const onSelectCategory = useCallback(
        (items) => {
            if (!items || !Array.isArray(items)) {
                return
            }

            try {
                const categoryIds = items
                    .map((item) => item?.id || '')
                    .filter(Boolean)
                    .join(',')
                setCategory(categoryIds === '0' ? '' : categoryIds)

                let categoryNames = items
                    .map((item) => item?.name || '')
                    .filter(Boolean)
                    .join(', ')
                if (categoryNames.length > 10) {
                    categoryNames = categoryNames.slice(0, 10) + '...'
                }

                setShowProductCategory(false)
                setCategoryName(categoryNames || 'Tất cả')
                resetState()

                // Delay loadData slightly to ensure state updates complete
                setTimeout(() => {
                    loadData(
                        search,
                        categoryIds === '0' ? '' : categoryIds,
                        postType,
                        price,
                        warehouseCode,
                        0,
                        inventoryStatus,
                        isOnlyPromotion,
                    )
                }, 0)
            } catch (error) {
                console.warn('Error in onSelectCategory:', error)
                setShowProductCategory(false)
                setCategoryName('Tất cả')
            }
        },
        [
            resetState,
            loadData,
            search,
            postType,
            price,
            warehouseCode,
            inventoryStatus,
            isOnlyPromotion,
        ],
    )

    const onFilter = (
        filter,
        price,
        inventoryStatus,
        isOnlyPromotion,
        categoryIds,
    ) => {
        setCategory(categoryIds === '0' ? '' : categoryIds)
        setShowOrderDraftFilter(false)
        setPostType(filter)
        setPrice(price)
        setInventoryStatus(inventoryStatus)
        setIsOnlyPromotion(isOnlyPromotion)
        resetState()
        loadData(
            search,
            categoryIds,
            filter,
            price,
            warehouseCode,
            0,
            inventoryStatus,
            isOnlyPromotion,
        )
    }

    const renderSelectProductCategorySheet = useMemo(() => {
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
                        onSelectCategory(item)
                    }}
                    onClose={() => {
                        setShowProductCategory(false)
                    }}
                />
            </Actionsheet>
        )
    }, [showProductCategory, onSelectCategory, dataCategory, selectedCategory])

    const onSelectWarehouse = async (warehouse) => {
        if (!warehouse) {
            return
        }

        try {
            await setWarehouseCode(warehouse.code || '')
            await setWarehouseName(warehouse.name || 'Tất cả')
            await setShowWarehouse(false)
            await resetState()
            await loadData(
                search,
                category,
                postType,
                price,
                warehouse.code || '',
                0,
                inventoryStatus,
                isOnlyPromotion,
            )
        } catch (error) {
            console.warn('Error in onSelectWarehouse:', error)
            await setShowWarehouse(false)
            await setWarehouseName('Tất cả')
        }
    }

    const renderWarehouseSheet = useMemo(() => {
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

    const renderOrderDraftFilterSheet = useMemo(() => {
        return (
            <OrderDraftFilterSheet
                isOpen={showOrderDraftFilter}
                warehouses={warehouses}
                defaultWarehouse={warehouseDefault}
                defaultWarehouseCode={warehouseCode}
                onFilter={onFilter}
                onClose={() => {
                    setShowOrderDraftFilter(false)
                }}
            />
        )
    }, [
        showOrderDraftFilter,
        onFilter,
        warehouses,
        warehouseDefault,
        warehouseCode,
    ])

    const filterItemsWithZeroQuantity = useCallback((items) => {
        return items
            .filter((item) => {
                if (
                    item.postQuantity === 0 ||
                    (item.isObligatory &&
                        (!item.customerCartPostRequestList ||
                            item.customerCartPostRequestList.length === 0))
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
                            item.customerCartPostRequestList.length === 0))
                ) {
                    return false
                }
                return true
            })
    }, [])

    const progressUpdateWarehouse = async (
        callback,
        idCart,
        newDataRequest,
    ) => {
        const warehouseDataUpdateForCategory = []
        const warehouseNeedUpdate = []
        const {response: warehouseDataArr} =
            await getCategorySalesAdminWarehouse(idCart)
        await newDataRequest.forEach((item) => {
            const warehouseId = warehouses.find(
                (warehouse) => warehouse.code === item.warehouseCode,
            )?.id
            if (item.warehouseCode && warehouseId) {
                const isExist = warehouseDataUpdateForCategory.some(
                    (i) => i.categoryId === item.categoryId,
                )
                if (!isExist) {
                    warehouseDataUpdateForCategory.push({
                        categoryId: item.categoryId,
                        warehouseId: warehouseId,
                    })
                }
            }
        })

        if (warehouseDataUpdateForCategory.length > 0) {
            await updateWarehouse(idCart, warehouseDataUpdateForCategory)
                .then((res) => {
                    console.log('Update warehouse successsssssq2222', res)
                })
                .catch((error) => {
                    console.log('Update warehouse failedsssss', error)
                })
                .finally(() => {
                    callback?.()
                })
        } else {
            callback?.()
        }
    }

    const addItemsCartDraft = (items, callback) => {
        if (cartIdRedux) {
            const cartId = cartIdRedux
            const updatedItems = items.map((item) => ({
                ...item,
                cartId: cartId,
            }))
            const dataRequest = filterItemsWithZeroQuantity(updatedItems)
            const newDataRequest = dataRequest.map((item) => {
                const {
                    categoryId,
                    warehouseCode,
                    postType,
                    arrRef,
                    promotionRequests,
                    customerCartPostRequestList,
                    ...rest
                } = item
                return {
                    ...rest,
                    customerCartPostRequestList:
                        customerCartPostRequestList.map((e) => {
                            const {unitPrice, ...rest2} = e
                            return {
                                ...rest2,
                            }
                        }),
                    promotionRequests: promotionRequests,
                    promotionIds:
                        promotionRequests?.map((e) => e.promotionId) || [],
                }
            })

            const payloadUpdateWarehouse = dataRequest.map((item) => {
                return {
                    ...item,
                    promotionIds:
                        item.promotionRequests?.map((e) => e.promotionId) || [],
                }
            })

            addItemsCart(newDataRequest)
                .then((addItemsRes) => {
                    if (addItemsRes.status == 200) {
                        progressUpdateWarehouse(
                            async () => {
                                if (isGotoFromPayment) {
                                    dispatch(
                                        saleDraftOrderActions.setFlagReload(),
                                    )
                                    rootNavigation.current?.goBack()
                                } else {
                                    startFeature({
                                        feature: 'SalePayment',
                                        params: {
                                            cart: {
                                                id: cartId,
                                                customer: {
                                                    name: customer.name || '',
                                                    phone:
                                                        customer.deliveryPhoneNumber ||
                                                        '',
                                                    address:
                                                        customer.deliveryAddress ||
                                                        '',
                                                },
                                            },
                                            isGotoSelectProduct: true,
                                        },
                                    })
                                }
                            },
                            cartId,
                            dataRequest,
                        )
                    }
                    callback?.()
                })
                .catch((err) => {
                    showToast({
                        description: err.response.error_message,
                        status: 'info',
                        hideDetail: true,
                        backgroundColor: Colors.white,
                    })
                    callback?.()
                })
        } else {
            if (items.length == 0) {
                showToast({
                    description: 'Vui lòng chọn ít nhất 1 sản phẩm',
                    status: 'info',
                    hideDetail: true,
                    backgroundColor: Colors.white,
                })
            } else {
                createDraftOrder(customer)
                    .then((res) => {
                        if (res.status == 200 && res.response) {
                            const cartId = res.response
                            const updatedItems = items.map((item) => ({
                                ...item,
                                cartId: cartId,
                            }))
                            const dataRequest =
                                filterItemsWithZeroQuantity(updatedItems)
                            dispatch(saleDraftOrderActions.updateCartId(cartId))
                            const newDataRequest = dataRequest.map((item) => {
                                const {
                                    categoryId,
                                    warehouseCode,
                                    postType,
                                    arrRef,
                                    promotionRequests,
                                    customerCartPostRequestList,
                                    ...rest
                                } = item
                                return {
                                    ...rest,
                                    customerCartPostRequestList:
                                        customerCartPostRequestList.map((e) => {
                                            const {unitPrice, ...rest2} = e
                                            return {
                                                ...rest2,
                                            }
                                        }),
                                    promotionRequests: promotionRequests,
                                    promotionIds:
                                        promotionRequests?.map(
                                            (e) => e.promotionId,
                                        ) || [],
                                }
                            })
                            const payloadUpdateWarehouse = dataRequest.map(
                                (item) => {
                                    return {
                                        ...item,
                                        promotionIds:
                                            item.promotionRequests?.map(
                                                (e) => e.promotionId,
                                            ) || [],
                                    }
                                },
                            )
                            addItemsCart(newDataRequest)
                                .then((addItemsRes) => {
                                    progressUpdateWarehouse(
                                        () => {
                                            if (addItemsRes.status == 200) {
                                                startFeature({
                                                    feature: 'SalePayment',
                                                    params: {
                                                        cart: {
                                                            id: cartId,
                                                            customer: {
                                                                name:
                                                                    customer.name ||
                                                                    '',
                                                                phone:
                                                                    customer.deliveryPhoneNumber ||
                                                                    '',
                                                                address:
                                                                    customer.deliveryAddress ||
                                                                    '',
                                                            },
                                                        },
                                                        isGotoSelectProduct:
                                                            true,
                                                    },
                                                })
                                            }
                                        },
                                        cartId,
                                        payloadUpdateWarehouse,
                                    )
                                })
                                .catch((err) => {
                                    showToast({
                                        description: err.response.error_message,
                                        status: 'info',
                                        hideDetail: true,
                                        backgroundColor: Colors.white,
                                    })
                                })
                        }
                    })
                    .catch((err) => {
                        showToast({
                            description: err.response.error_message,
                            status: 'info',
                            hideDetail: true,
                            backgroundColor: Colors.white,
                        })
                    })
            }
        }
    }

    const onPressBundle = useCallback(
        (item, subPost) => {
            startFeature({
                feature: 'SaleSelectBundle',
                params: {item, subPost, cartIdRedux},
            })
        },
        [cartIdRedux],
    )

    // Memoize the gotoPromotion function to prevent unnecessary re-renders
    const gotoPromotion = useCallback((data) => {
        startFeature({
            feature: 'SelectPromotionForSelectProduct',
            params: {
                ...data,
                warehouseCode,
            },
        })
    }, [])

    // Memoize the showAdditional function
    const showAdditional = useCallback(() => {}, [])
    const setSelected = useMemo(
        () => ({
            update: (data: any) => setDataSelected(data),
        }),
        [],
    )

    // Memoize the filter object to prevent unnecessary re-renders
    const filterObject = useMemo(
        () => ({
            q: search,
            warehouseCode: warehouseCode,
            sortPreDiscountPricePost: price,
            inventoryStatus: inventoryStatus,
            categoryIds: category,
        }),
        [search, warehouseCode, price, inventoryStatus, category],
    )

    // Memoize the renderItem function with all necessary dependencies
    const renderItem = useCallback(
        ({item}) => (
            <MemoizedSelectProductItemCard
                item={item}
                showAdditonal={showAdditional}
                onPressBundle={(subPost) => onPressBundle(item, subPost)}
                cartId={cartIdRedux}
                gotoPromotion={gotoPromotion}
                setSelected={setSelected.update}
                filter={filterObject}
            />
        ),
        [
            onPressBundle,
            cartIdRedux,
            gotoPromotion,
            showAdditional,
            setSelected,
            search,
            warehouseCode,
            price,
            inventoryStatus,
            category,
            filterObject,
        ],
    )

    const memoizedData = useMemo(() => data, [data])

    const keyExtractor = useCallback(
        (item) => item.postId?.toString() || Math.random().toString(),
        [],
    )

    const ItemSeparatorComponent = useCallback(
        () => <View style={{height: 12}} />,
        [],
    )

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

    // Memoize the footer component to prevent re-renders
    const ListFooterComponent = useCallback(
        () =>
            loading ? (
                <View style={{padding: 10, alignItems: 'center'}}>
                    <Text>Đang tải...</Text>
                </View>
            ) : null,
        [loading],
    )
    return (
        <View style={{backgroundColor: Colors.backgroundColor4, flex: 1}}>
            <HeaderComponent addItemsCartDraft={addItemsCartDraft} />

            {renderHeader}
            <FlatList
                ref={flatListRef}
                data={memoizedData}
                style={{
                    backgroundColor: Colors.backgroundColor2,
                    flex: 1,
                }}
                renderItem={renderItem}
                ListEmptyComponent={ListEmptyComponent}
                keyExtractor={keyExtractor}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ItemSeparatorComponent={ItemSeparatorComponent}
                ListFooterComponent={ListFooterComponent}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={21} // Increased for better performance
                removeClippedSubviews={true}
                onMomentumScrollBegin={() => {
                    onEndReachedCalledDuringMomentum.current = false
                }}
                getItemLayout={useCallback(
                    (_, index) => ({
                        length: 100,
                        offset: (100 + 12) * index,
                        index,
                    }),
                    [],
                )}
                extraData={cartIdRedux} // Only re-render when cart ID changes
                updateCellsBatchingPeriod={50}
            />
            <BottomComponent
                addItemsCartDraft={(data) => addItemsCartDraft(data)}
            />
            {renderSelectProductCategorySheet}
            {renderWarehouseSheet}
            {renderOrderDraftFilterSheet}
        </View>
    )
}

const BottomComponent = (props: {addItemsCartDraft: (data: any) => void}) => {
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    return (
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
                    props.addItemsCartDraft(dataSelected)
                }}
            >
                <BaseIcon
                    source={ic_cart_detail}
                    size={24}
                    tintColor={Colors.white}
                />
                <Text
                    style={[styles.confirmText, {fontSize: 18, marginLeft: 8}]}
                >
                    Thêm vào giỏ hàng ({dataSelected.length})
                </Text>
            </BaseTouchable>
        </HStack>
    )
}
const HeaderComponent = ({addItemsCartDraft}: {addItemsCartDraft: any}) => {
    const dataSelected = useSelector(
        (state: RootState) => state.saleDraftOrder.carts,
    )
    const dispatch = useDispatch()
    const analytic = useAnalytic()
    return (
        <HeaderText
            title="Chọn sản phẩm"
            onPressGoBack={
                dataSelected.length == 0
                    ? () => {
                          rootNavigation.current?.goBack()
                      }
                    : undefined
            }
            icRight={
                <Text style={{fontSize: 12, fontWeight: '500', marginTop: 8}}>
                    Huỷ
                </Text>
            }
            onPressRight={() => {
                Alert.alert('Xác nhận', 'Bạn chắc chắn muốn hủy soạn đơn?', [
                    {
                        text: 'Không',
                        style: 'destructive',
                    },
                    {
                        text: 'Đồng ý',
                        onPress: () => {
                            analytic.logEvent('click_delete_order')
                            if (dataSelected.length > 0) {
                                addItemsCartDraft(dataSelected, () => {
                                    dispatch(saleDraftOrderActions.resetCart())
                                    backToTop()
                                })
                            } else {
                                dispatch(saleDraftOrderActions.resetCart())
                                backToTop()
                            }
                        },
                    },
                ])
            }}
        />
    )
}

const styles = StyleSheet.create({
    search: {
        flexDirection: 'row',
        flex: 1,
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 32,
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
        height: 40,
        backgroundColor: '#FFFFFF',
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

export default memo(SelectProductScreen)
