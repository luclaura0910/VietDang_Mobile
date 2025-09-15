import {Colors, backToTop, startFeature} from '@/common'
import React, {
    FC,
    memo,
    useMemo,
    useState,
    useRef,
    useEffect,
    useCallback,
} from 'react'
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    FlatList,
    Animated,
} from 'react-native'
import {Swipeable} from 'react-native-gesture-handler'
import {SafeAreaView} from 'react-native-safe-area-context'
import {HeaderTwo} from '../../../setting/components/Header'
import {
    ic_plus,
    icSearchBottom,
    ic_arrow_orange,
    icFilter,
    ic_bin,
    icSearchTab,
    ic_no_data,
} from '@/assets'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions, selectTotalCart} from '@/ducks'
import {INavigatorProps} from '@/types'
import {
    deletePickcart,
    getPickcartList,
    getPickcartListCount,
} from '../orders/helpers'
import {useAnalytic} from '@/core/analytic'
import DeleteConfirmationSheet from '../../components/DeleteConfirmationSheet'

// Define tab types for the different cart statuses
type TabType =
    | 'DRAFT'
    | 'WAITING_CONFIRM'
    | 'CUSTOMER_APPROVED'
    | 'CUSTOMER_REJECTED'
    | 'EXPIRED'
    | 'ALL'

const OrdersSaleTab: FC<INavigatorProps> = ({navigator, params}) => {
    const [activeTab, setActiveTab] = useState<TabType>('CHO_GUI_KH')
    const [search, setSearch] = useState('')
    const [searchFocus, setSearchFocus] = useState(false)
    const [showFilter, setShowFilter] = useState(false)
    const searchInputRef = useRef<TextInput>(null)
    const total = useSelector(selectTotalCart)
    const init = {
        baseCartType: '',
    }
    const [page, setPage] = useState(0)
    const [data, setData] = useState<any[]>([])
    const [hasMore, setHasMore] = useState(true)
    const [isLoading, setIsLoading] = useState(false)
    const [refreshing, setRefreshing] = useState(false)

    // FlatList optimization refs
    const flatListRef = useRef<FlatList>(null)
    const onEndReachedCalledDuringMomentum = useRef(false)

    const [filterValue, setFilterValue] = useState(init)
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
    const [itemToDelete, setItemToDelete] = useState(null)
    const analytic = useAnalytic()
    const dispatch = useDispatch()
    const [dataListedCart, setDataListedCart] = useState<any[]>([])

    const tabs = useMemo(
        () => [
            {key: 'CHO_GUI_KH' as TabType, title: 'Nháp'},
            {key: 'CHO_KH_XAC_NHAN' as TabType, title: 'Chờ xác nhận'},
            {key: 'KH_XAC_NHAN' as TabType, title: 'KH đồng ý'},
            {key: 'KH_KHONG_XAC_NHAN' as TabType, title: 'KH từ chối'},
            {key: 'HET_HAN' as TabType, title: 'Hết hạn'},
            {key: 'TAT_CA' as TabType, title: 'Tất cả'},
        ],
        [],
    )

    useEffect(() => {
        getAllOverview()
    }, [])

    const getAllOverview = () => {
        getPickcartListCount().then((res) => {
            const data = res.response || {}
            const values = [
                data.totalPickCartStatusChoGuiKH || 0,
                data.totalPickCartStatusChoKHXacNhan || 0,
                data.totalPickCartStatusKHXacNhan || 0,
                data.totalPickCartStatusKHKhongXacNhan || 0,
                data.totalPickCartStatusHetHan || 0,
                data.totalPickCartsAll || 0,
            ]
            setDataListedCart(values)
        })
        // Promise.all([
        //     getPickcartList({
        //         cartType: 'CHO_GUI_KH',
        //         page: 0, // Add page parameter to API call
        //     }),
        //     getPickcartList({
        //         cartType: 'CHO_KH_XAC_NHAN',
        //         page: 0, // Add page parameter to API call
        //     }),
        //     getPickcartList({
        //         cartType: 'KH_XAC_NHAN',
        //         page: 0, // Add page parameter to API call
        //     }),
        //     getPickcartList({
        //         cartType: 'KH_KHONG_XAC_NHAN',
        //         page: 0, // Add page parameter to API call
        //     }),
        //     getPickcartList({
        //         cartType: 'HET_HAN',
        //         page: 0, // Add page parameter to API call
        //     }),
        //     getPickcartList({
        //         cartType: 'TAT_CA',
        //         page: 0, // Add page parameter to API call
        //     }),
        // ]).then((values) => {
        //     setDataListedCart(values)
        // })
    }

    useEffect(() => {
        if (page > 0) {
            loadData()
        }
    }, [page])

    // Reload data when tab changes
    useEffect(() => {
        resetState()
        setSearch('')
        loadData('', activeTab, filterValue, 0)
    }, [activeTab])

    const resetState = () => {
        setData([])
        setPage(0)
        setIsLoading(false)
        setHasMore(true)
    }

    // Render tab buttons in a scrollview
    const renderTabButtons = () => {
        return (
            <View style={styles.tabBarContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.tabBar}
                    contentContainerStyle={styles.tabBarContent}
                >
                    {tabs.map((tab, index) => (
                        <TouchableOpacity
                            key={tab.key}
                            style={[
                                styles.tabButton,
                                activeTab === tab.key && styles.activeTabButton,
                            ]}
                            onPress={() => setActiveTab(tab.key)}
                        >
                            <Text
                                style={[
                                    styles.tabButtonText,
                                    activeTab === tab.key &&
                                        styles.activeTabButtonText,
                                ]}
                            >
                                {tab.title}{' '}
                                {(() => {
                                    const totalItems =
                                        dataListedCart?.[index] || 0
                                    if (
                                        totalItems === undefined ||
                                        totalItems === null
                                    ) {
                                        return ''
                                    }
                                    return `(${
                                        totalItems > 99 ? '99+' : totalItems
                                    })`
                                })()}
                            </Text>
                            {activeTab === tab.key && (
                                <View style={styles.indicator} />
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
        )
    }

    const handleSearch = () => {
        // Reset pagination and load data with search query
        resetState()
        loadData(search, activeTab, filterValue, 0)
    }

    const searchOrders = () => {
        // Implement search functionality
        console.log('Searching for:', search)
        handleSearch()
    }

    const onPressFilter = () => {
        setShowFilter(true)
    }

    const onPressAdd = () => {
        // Handle add button press
        analytic.logEvent('click_create_order')
        dispatch(saleDraftOrderActions.resetCart())
        startFeature({
            feature: 'SaleDraftOrder',
            params: {title: 'Soạn hộ đơn hàng'},
        })
    }

    const showDeleteConfirmationForItem = (item) => {
        setItemToDelete(item)
        setShowDeleteConfirmation(true)
    }

    const deleteCartItem = async () => {
        if (!itemToDelete) return

        try {
            const res = await deletePickcart(itemToDelete.id)
            // Remove from local state
            setData((prevData) =>
                prevData.filter((item) => item.id !== itemToDelete.id),
            )
            setItemToDelete(null)
        } catch (error) {
            console.error('Error deleting cart item:', error)
        }
    }

    const renderEmpty = () => {
        return (
            <View
                style={{
                    height: 200,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <BaseIcon source={ic_no_data} size={200} />
            </View>
        )
    }

    const onRefresh = useCallback(async () => {
        setRefreshing(true)
        try {
            resetState()
            await loadData(search, activeTab, filterValue, 0)
            await getAllOverview()
        } catch (error) {
            console.error('Error refreshing data:', error)
        } finally {
            setRefreshing(false)
        }
    }, [activeTab, filterValue, resetState, loadData, getAllOverview])

    const handleLoadMore = useCallback(() => {
        if (
            !isLoading &&
            hasMore &&
            !onEndReachedCalledDuringMomentum.current
        ) {
            onEndReachedCalledDuringMomentum.current = true
            setPage((prevPage) => prevPage + 1)
        }
    }, [isLoading, hasMore])

    const renderRightActions = (item) => (_, dragX) => {
        const scale = dragX.interpolate({
            inputRange: [-30, 0],
            outputRange: [1, 0],
            extrapolate: 'clamp',
        })

        return (
            <View style={styles.deleteAction}>
                <Animated.View
                    style={[styles.deleteButton, {transform: [{scale}]}]}
                >
                    <BaseTouchable
                        style={styles.deleteButtonTouchable}
                        onPress={() => showDeleteConfirmationForItem(item)}
                    >
                        <BaseIcon source={ic_bin} size={24} tintColor="white" />
                    </BaseTouchable>
                </Animated.View>
            </View>
        )
    }

    // Memoize the footer component to prevent re-renders
    const ListFooterComponent = useCallback(
        () =>
            isLoading ? (
                <View style={{padding: 10, alignItems: 'center'}}>
                    <Text>Đang tải...</Text>
                </View>
            ) : null,
        [isLoading],
    )

    const renderItem = useCallback(
        ({item}) => {
            const formatDate = (dateString) => {
                if (!dateString) return 'N/A'
                const date = new Date(dateString)
                const day = date.getDate().toString().padStart(2, '0')
                const month = (date.getMonth() + 1).toString().padStart(2, '0')
                const year = date.getFullYear()
                const hours = date.getHours().toString().padStart(2, '0')
                const minutes = date.getMinutes().toString().padStart(2, '0')
                return `${day}/${month}/${year} ${hours}:${minutes}`
            }

            const formatCurrency = (amount) => {
                if (!amount) return '0 đ'
                return new Intl.NumberFormat('vi-VN').format(amount) + ' đ'
            }
            return (
                <Swipeable
                    enabled={activeTab === 'CHO_GUI_KH'}
                    renderRightActions={renderRightActions(item)}
                    containerStyle={styles.swipeableContainer}
                >
                    <BaseTouchable
                        style={styles.cartItemContainer}
                        onPress={() => {
                            // Navigate to cart detail
                            // console.log('Cart item pressed:', item.id)
                            dispatch(saleDraftOrderActions.resetCart())
                            startFeature({
                                feature: 'PaymentScreenForListedCart',
                                params: {
                                    cart: {
                                        id: item.id,
                                        customer: {
                                            name: '',
                                            phone: '',
                                            address: '',
                                        },
                                    },
                                    isGotoOrderSaleTab: true,
                                    isGotoSelectProduct: true,
                                    isPreparePayment: true,
                                },
                            })
                        }}
                    >
                        <View style={styles.cartItemContent}>
                            {/* Title */}
                            <Text
                                style={styles.cartItemTitle}
                                numberOfLines={2}
                            >
                                {item.name}
                            </Text>

                            {/* Quantity and Price Row */}
                            <View style={styles.cartItemRow}>
                                <Text style={styles.cartItemQuantity}>
                                    Tổng SL: {item.totalCartItem || 0}
                                </Text>
                                <Text style={styles.cartItemPrice}>
                                    {formatCurrency(item.finalTotalPrice || 0)}
                                </Text>
                            </View>

                            {/* ID and Date Row */}
                            <View style={styles.cartItemRow}>
                                <Text style={styles.cartItemId}>
                                    ID: #{item.id || item.cartId || 'N/A'}
                                </Text>
                            </View>
                            <View style={styles.cartItemRow}>
                                <Text style={styles.cartItemDate}>
                                    Thời gian hết hạn:{' '}
                                    {formatDate(item.expirationDate)}
                                </Text>
                            </View>
                        </View>
                    </BaseTouchable>
                </Swipeable>
            )
        },
        [activeTab],
    )

    const loadData = useCallback(
        async (
            currentSearch = search,
            currentCartType = activeTab,
            currentFilter = filterValue,
            pg = page,
        ) => {
            if (isLoading) return
            setIsLoading(true)
            try {
                const response = await getPickcartList({
                    cartType: currentCartType,
                    page: pg, // Add page parameter to API call
                    q: currentSearch, // Add search parameter
                })

                if (
                    response.status === 200 &&
                    response.response &&
                    response.response.items
                ) {
                    const newData = response.response.items
                    setData((prevData) =>
                        pg === 0 ? newData : [...prevData, ...newData],
                    )
                    // Check if there are more pages based on API response
                    setHasMore(pg + 1 < (response.response.totalPages || 1))
                } else {
                    setHasMore(false)
                }
            } catch (error) {
                console.error('Error loading data:', error)
                setHasMore(false)
            } finally {
                setIsLoading(false)
            }
        },
        [isLoading, search, activeTab, filterValue, page],
    )

    return (
        <SafeAreaView style={styles.container}>
            {/* Custom Header */}
            <HeaderTwo
                title="Giỏ hàng niêm yết"
                icRight={ic_plus}
                onPressRight={onPressAdd}
                onPressGoBack={() => {
                    backToTop()
                }}
                amount={0}
            />
            {renderTabButtons()}

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <View style={styles.searchInputContainer}>
                    <BaseIcon
                        size={16}
                        source={icSearchTab}
                        tintColor={Colors.text2}
                    />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Tìm kiếm"
                        placeholderTextColor={Colors.text2}
                        value={search}
                        onChangeText={setSearch}
                        onSubmitEditing={handleSearch}
                        autoCorrect={false}
                        autoComplete="off"
                    />
                </View>
            </View>

            {/* Search and Filter */}
            {/* <View style={styles.searchFilterContainer}>
                <View style={styles.search}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            ref={searchInputRef}
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType="search"
                            onChangeText={(text) => setSearch(text)}
                            onSubmitEditing={searchOrders}
                            onEndEditing={searchOrders}
                            selectionColor={Colors.orange}
                            value={search}
                            onFocus={() => setSearchFocus(true)}
                            onBlur={() => setSearchFocus(false)}
                        />
                    </View>
                    {searchFocus && (
                        <BaseTouchable onPress={searchOrders}>
                            <BaseIcon source={ic_arrow_orange} size={20} />
                        </BaseTouchable>
                    )}
                </View>

                <BaseTouchable
                    customStyle={styles.buttonContainer}
                    onPress={onPressFilter}
                >
                    <BaseIcon
                        source={icFilter}
                        width={18}
                        height={18}
                        size={36}
                    />
                </BaseTouchable>
            </View> */}
            <FlatList
                ref={flatListRef}
                style={styles.tabContent}
                data={data}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.id.toString()}
                refreshing={refreshing}
                onRefresh={onRefresh}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={ListFooterComponent}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={21}
                removeClippedSubviews={true}
                onMomentumScrollBegin={() => {
                    onEndReachedCalledDuringMomentum.current = false
                }}
                ListEmptyComponent={renderEmpty}
                updateCellsBatchingPeriod={50}
            />

            <DeleteConfirmationSheet
                isOpen={showDeleteConfirmation}
                onClose={() => {
                    setShowDeleteConfirmation(false)
                    setItemToDelete(null)
                }}
                onConfirm={deleteCartItem}
                itemName={itemToDelete?.name}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    tabContent: {
        flex: 1,
        backgroundColor: Colors.gray[100],
    },
    searchFilterContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: Colors.gray[200],
    },
    search: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.gray[100],
        paddingHorizontal: 12,
        height: 32,
        borderRadius: 16,
        marginRight: 12,
    },
    inputSearch: {
        flex: 1,
        marginLeft: 8,
    },
    input: {
        flex: 1,
        height: 40,
        fontSize: 14,
        color: Colors.black,
        padding: 0,
    },
    buttonContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabBarContainer: {
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.gray[200],
    },
    tabBar: {
        backgroundColor: Colors.white,
    },
    tabBarContent: {
        paddingHorizontal: 16,
    },
    tabButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginRight: 8,
        position: 'relative',
    },
    activeTabButton: {
        // Active tab button styles
    },
    tabButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        textAlign: 'center',
    },
    activeTabButtonText: {
        color: Colors.orange,
    },
    indicator: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: Colors.orange,
    },
    // Search styles
    searchContainer: {
        backgroundColor: Colors.white,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: Colors.gray[200],
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 44,
        backgroundColor: Colors.backgroundColor2,
        paddingHorizontal: 12,
        borderRadius: 22,
    },
    searchInput: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text3,
        marginLeft: 8,
        flex: 1,
        padding: 0,
    },
    // Cart item styles
    cartItemContainer: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        elevation: 2,
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    cartItemContent: {
        padding: 16,
    },
    cartItemTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.black,
        marginBottom: 12,
        lineHeight: 22,
    },
    cartItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    cartItemQuantity: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
    },
    cartItemPrice: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.orange,
    },
    cartItemId: {
        fontSize: 12,
        fontWeight: '400',
        color: '#605F5F',
    },
    cartItemDate: {
        fontSize: 12,
        fontWeight: '400',
        color: '#605F5F',
    },
    // Swipe to delete styles
    swipeableContainer: {
        marginHorizontal: 16,
        marginVertical: 6,
    },
    deleteAction: {
        backgroundColor: '#DC3545',
        justifyContent: 'center',
        alignItems: 'center',
        width: 30,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    deleteButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
    },
    deleteButtonTouchable: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
    },
})

export default memo(OrdersSaleTab)
