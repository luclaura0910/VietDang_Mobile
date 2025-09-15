import {
    ic_arrow_down,
    ic_arrow_orange,
    ic_close_modal,
    ic_emptyIcon,
    ic_no_data,
    icFilter,
    icSearchBottom,
} from '@/assets'
import {Colors, HeightScreen, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {
    Authentication,
    OrderListSaleTypeCode,
    OrderListTypeCode,
    SalePickCartStatusCode,
} from '@/core'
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
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    Keyboard,
    Alert,
    RefreshControl,
} from 'react-native'
import {Actionsheet} from 'native-base'
import {useHistory} from '../../../managerSetting/hooks'
import OrderFilterSheet from '../../components/OrderFilterSheet'
import {getCategories, getDisplayGroup} from '../../../home/helper'
import SelectStatusSheet from '../../components/SelectStatusSheet'
import useOrdersList from './hooks/useOrdersList'
import {useFocusEffect} from '@react-navigation/native'
import {
    cancelDocumentSale,
    getColumnPositions,
    getWarehouse,
    pickDocument,
    syncDocument,
    updateDemandDocument,
    updateWarehouseDocument,
} from './helpers'
import OrderItemCard from './components/OrderItemCard'
import FilterListCartSheet from '../../components/FilterListCartSheet'
import {getCategory, getSales} from '../../helper'
import SelectSaleSheet from '../../components/SelectSaleSheet'
import SelectActionListCartSheet from '../../components/SelectActionListCartSheet'
import CancelActionSheet from '../../components/CancelActionSheet'
import {useAnalytic} from '@/core/analytic'
import {useDispatch} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks'

interface Props {
    orderTypeCode: keyof typeof OrderListSaleTypeCode
}

const OrdersListScreen: FC<Props> = (orderType) => {
    const keyExtractor = useCallback((_, index) => `${index}`, [])
    const params = {
        type: orderType?.orderTypeCode,
    }
    const [data, setData] = useState<any[]>([])
    const [searchFocus, setSearchFocus] = useState(false)
    const searchInputRef = useRef<TextInput>(null)
    const [showFilter, setShowFilter] = useState(false)
    const [showSelectStatus, setShowSelectStatus] = useState(false)
    const [currentStatus, setCurrentStatus] = useState<string>('Cần xử lý')
    const [search, setSearch] = useState('')
    const dispatch = useDispatch()

    const [displayGroup, setDisplayGroup] = useState<any>([])
    const [page, setPage] = useState(0)
    const [isLoading, setIsLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const [showSelectAction, setShowSelectAction] = useState(false)
    const [selectedItem, setSelectedItem] = useState<any>(null)
    const [warehouse, setWarehouse] = useState<any>([])
    const [sales, setSales] = useState([])
    const [selectedIndex, setSelectedIndex] = useState(1)
    const valueSearchRef = useRef<string>('')
    const [selectedChangeWarehouse, setSelectedChangeWarehouse] = useState<any>(
        {
            sale: {
                name: 'Tất cả',
                id: null,
            },
            admin: {
                name: 'Tất cả',
                id: null,
            },
            warehouse: {
                name: 'Tất cả',
                id: null,
            },
        },
    )
    const analytic = useAnalytic()
    const startDateDefault = new Date()
    const endDateDefault = new Date()
    startDateDefault.setDate(startDateDefault.getDate() - 7)

    const formatDateWithTime = (date, timeString) => {
        return date.toISOString().split('T')[0] + timeString
    }
    const init = {
        baseCartType: '',
        categoryId: '',
        pickCartStatus: 'orderStatus=BugCanXuLy',
        staffId: '',
        saleAdminId: '',
        dateFrom: formatDateWithTime(startDateDefault, 'T17:00:00.000Z'),
        dateTo: formatDateWithTime(endDateDefault, 'T16:59:59.999Z'),
        platform: '',
    }

    const [filterValue, setFilterValue] = useState(init)

    useEffect(() => {
        getCategories((dGroup) => {
            setDisplayGroup(dGroup)
        })
        getWarehouse().then((res) => {
            if (res.response) {
                setWarehouse(res.response.filter((item) => item.isActive))
            }
        })
        getCategory()
            .then((res) => {
                setSales(res.response[0].staff)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    useFocusEffect(
        useCallback(async () => {
            const searchValue = valueSearchRef.current
            await setSearch(searchValue)
            await setPage(0)
            await setData([])
            await setHasMore(true)
            await loadData(
                searchValue,
                filterValue.baseCartType,
                filterValue,
                0,
            )
        }, [valueSearchRef.current, filterValue]),
    )

    const resetFilter = () => {
        setFilterValue({
            baseCartType: '',
            categoryId: '',
            pickCartStatus: 'orderStatus=BugCanXuLy',
            staffId: '',
            saleAdminId: '',
            dateFrom: null,
            dateTo: null,
        })
        setPage(0)
        setData([])
        setHasMore(true)
    }

    useEffect(() => {
        if (selectedItem) {
            setSelectedChangeWarehouse({
                sale: {
                    name: selectedItem.nameStaff,
                    id: selectedItem.staffId,
                },
                admin: {
                    name: selectedItem.nameSaleAdmin,
                    id: selectedItem.saleAdminId,
                },
                warehouse: {
                    name: selectedItem.warehouse.name,
                    id: selectedItem.warehouse.id,
                },
            })
        }
    }, [selectedItem])

    const loadData = async (
        currentSearch = search,
        currentCartType = filterValue.baseCartType,
        currentFilter = filterValue,
        pg = page,
    ) => {
        if (isLoading || !hasMore) return
        setIsLoading(true)
        try {
            let filter = filterValue.pickCartStatus
            const response = await getColumnPositions({
                page: pg,
                filter,
                textSearch: currentSearch,
                cartType: currentCartType,
                pickCartStatus: currentFilter.pickCartStatus,
                staffId: currentFilter.staffId,
                saleAdminId: currentFilter.saleAdminId,
                categoryId: currentFilter.categoryId,
                dateFrom: currentFilter.dateFrom,
                dateTo: currentFilter.dateTo,
                isOnlyMobile:
                    currentFilter.platform === 'MOBILE'
                        ? true
                        : currentFilter.platform === 'WEB'
                        ? false
                        : undefined,
            })
            const newData = response.response.items
            if (newData.length === 0) {
                setHasMore(false)
            } else {
                setData((prevData) => {
                    const uniqueNewData = newData.filter(
                        (newItem) =>
                            !prevData.some(
                                (existingItem) =>
                                    existingItem.idDocument ===
                                    newItem.idDocument,
                            ),
                    )
                    console.log('uniqueNewDatasssss', uniqueNewData, pg)
                    return [...prevData, ...uniqueNewData]
                })
                setPage((prevPage) => pg + 1)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const searchOrders = async () => {
        const value = valueSearchRef.current
        await setSearch(value)
        Keyboard.dismiss()
        await setPage(0)
        await setData([])
        await setHasMore(true)
        await loadData(value, '', filterValue, 0)
    }

    const onFilterChanged = async (data) => {
        await setShowFilter(false)
        await setFilterValue(data)
        await setPage(0)
        await setData([])
        await setHasMore(true)
        await loadData(search, data.baseCartType, data, 0)
    }

    const renderItem = ({item}) => {
        return (
            <OrderItemCard
                item={item}
                onSelectAction={(item) => {
                    setSelectedItem(item)
                    setShowSelectAction(true)
                }}
            />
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

    const renderFilterSheet = () => {
        return (
            <Actionsheet
                isOpen={showFilter}
                onClose={() => {
                    setShowFilter(false)
                }}
                hideDragIndicator={true}
                _backdrop={{
                    opacity: 0.5,
                }}
            >
                <FilterListCartSheet
                    onPressedClose={() => setShowFilter(false)}
                    filterValue={filterValue}
                    displayGroup={displayGroup}
                    onFilterSubmit={onFilterChanged}
                    warehouse={warehouse}
                    sales={sales}
                    showFilter={showFilter}
                />
            </Actionsheet>
        )
    }

    const onSelectNewStatus = (index, item) => {
        let orderStatus: string = ''

        switch (index) {
            case 1:
                orderStatus = `orderStatus=BugCanXuLy&=AllPrice`
                break
            case 2:
                orderStatus = `orderStatus=ChoDongBoS1SAP`
                break
            case 3:
                orderStatus = `orderStatus=DaDongBoS1SAP`
                break
            case 4:
                orderStatus = `orderStatus=Cancel`
                break
            case 5:
                orderStatus = `customerDemandStatuses=RE_TRACKED,INHERITED,TRACKED,DERIVED`
                break
            case 6:
                orderStatus = `customerDemandStatuses=CANCEL_TRACKED`
                break
            default:
                orderStatus = 'orderStatus=AllPrice'
                break
        }

        setCurrentStatus(item)
        setFilterValue((prev) => ({...prev, pickCartStatus: orderStatus}))
        setPage(0)
        setData([])
        setHasMore(true)
    }

    useEffect(() => {
        loadData()
    }, [filterValue.pickCartStatus])

    const renderSelectStatus = () => {
        return (
            <Actionsheet
                isOpen={showSelectStatus}
                onClose={() => {
                    setShowSelectStatus(false)
                }}
            >
                <SelectStatusSheet
                    selectedIndex={selectedIndex}
                    onSelectIndex={(index, item) => {
                        onSelectNewStatus(index, item)
                        setSelectedIndex(index)
                        setShowSelectStatus(false)
                    }}
                    onClose={() => setShowSelectStatus(false)}
                />
            </Actionsheet>
        )
    }
    const handleSyncOrder = () => {
        analytic.logEvent('click_sync_order')
        syncDocument(selectedItem.idDocument)
            .then((res) => {
                if (res.status === 200 && !res.error_message) {
                    reloadData()
                } else if (res.error_message) {
                    Alert.alert('Lỗi', res.error_message)
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleRewriteOrder = () => {
        dispatch(saleDraftOrderActions.resetCart())
        pickDocument(selectedItem.idDocument)
            .then((res) => {
                if (res.status === 200 && res.response) {
                    startFeature({
                        feature: 'SalePayment',
                        params: {
                            cart: {
                                id: res.response,
                                customer: {
                                    name: '',
                                    phone: '',
                                    address: '',
                                },
                            },
                            isGotoSelectProduct: true,
                            isPreparePayment: true,
                        },
                    })
                } else {
                    Alert.alert('Lỗi', 'Soạn hộ lại đơn thất bại')
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleCancelOrder = (text: string) => {
        analytic.logEvent('click_cancel_order')
        cancelDocumentSale(selectedItem.idDocument, {
            message: text,
            status: 'BugCanXuLy',
        })
            .then((res) => {
                if (res.status === 200 && res.response) {
                    reloadData()
                } else {
                    Alert.alert('Lỗi', res.error_message)
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleCaptureDemand = (text: string) => {
        updateDemandDocument(selectedItem.idDocument, {
            status: 'RE_TRACKED',
            message: text,
        })
            .then((res) => {
                if (res.status === 200 && res.response) {
                    reloadData()
                } else {
                    Alert.alert('Lỗi', 'Ghi nhận nhu cầu thất bại')
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleCancelDemand = (text: string) => {
        updateDemandDocument(selectedItem.idDocument, {
            status: 'CANCEL_TRACKED',
            message: text,
        })
            .then((res) => {
                if (res.status === 200 && res.response) {
                    reloadData()
                } else {
                    Alert.alert('Lỗi', 'Huỷ ghi nhận nhu cầu thất bại')
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const handleChangeWarehouse = (data) => {
        updateWarehouseDocument(selectedItem.idDocument, {
            saleAdminId: data.admin.id,
            warehouseId: data.warehouse.id,
            saleId: data.sale.id,
        })
            .then((res) => {
                console.log('handleChangeWarehouse', res)
                if (res.status === 200 && res.response) {
                    reloadData()
                }
            })
            .catch((err) => {
                Alert.alert('Lỗi', err.error_message)
            })
    }

    const reloadData = async () => {
        await setPage(0)
        await setData([])
        await setHasMore(true)
        await loadData(search, filterValue.baseCartType, filterValue, 0)
    }

    const renderSelectAction = () => {
        return (
            <Actionsheet
                isOpen={showSelectAction}
                onClose={() => setShowSelectAction(false)}
            >
                <SelectActionListCartSheet
                    selectedItem={selectedItem}
                    onClose={() => setShowSelectAction(false)}
                    handleSyncOrder={handleSyncOrder}
                    handleRewriteOrder={handleRewriteOrder}
                    handleCancelOrder={handleCancelOrder}
                    handleCaptureDemand={handleCaptureDemand}
                    handleCancelDemand={handleCancelDemand}
                    handleChangeWarehouse={handleChangeWarehouse}
                    selectedChangeWarehouse={selectedChangeWarehouse}
                    warehouse={warehouse}
                    sales={sales}
                />
            </Actionsheet>
        )
    }

    if (orderType?.orderTypeCode === 'PRICE_ASKING') {
        return (
            <View>
                <Text
                    style={{
                        textAlign: 'center',
                        marginTop: 16,
                    }}
                >
                    Đang phát triển
                </Text>
            </View>
        )
    }

    return (
        <>
            <View style={styles.searchAndFilterContainer}>
                <View style={{flexDirection: 'row-reverse', flex: 1}}>
                    <BaseTouchable
                        customStyle={styles.buttonContainer}
                        // onPress={() => setShowFilter(true)}
                        onPress={() => {
                            setShowFilter(true)
                        }}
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
                                searchInputRef.current?.focus()
                            }}
                        >
                            <BaseIcon source={icSearchBottom} size={18} />
                        </BaseTouchable>
                    )}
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
                                    onSubmitEditing={searchOrders}
                                    onEndEditing={searchOrders}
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
                                        searchOrders()
                                    }}
                                    style={{
                                        height: 20,
                                        width: 20,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <BaseIcon
                                        source={ic_close_modal}
                                        size={12}
                                    />
                                </BaseTouchable>
                            )}
                        </View>
                    )}
                </View>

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
                    onPress={() => setShowSelectStatus(true)}
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            lineHeight: 18,
                            margin: 4,
                        }}
                    >
                        {`Trạng thái: ${currentStatus}`}
                    </Text>
                    <BaseIcon source={ic_arrow_down} size={6} />
                </BaseTouchable>
            </View>
            <FlatList
                style={styles.container}
                data={data}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.contentContainerStyle}
                onEndReached={() => {
                    loadData()
                    console.log('hasMore', hasMore)
                }}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={ListEmptyComponent}
                refreshControl={
                    <RefreshControl
                        refreshing={isLoading}
                        onRefresh={reloadData}
                        colors={[Colors.orange2]}
                    />
                }
            />
            {renderFilterSheet()}
            {renderSelectStatus()}
            {renderSelectAction()}
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchAndFilterContainer: {
        flex: 1,
        flexDirection: 'row-reverse',
        gap: 4,
        alignItems: 'center',
        marginTop: 8,
        paddingHorizontal: 12,
        height: 44,
        maxHeight: 44,
        zIndex: 2,
        justifyContent: 'space-between',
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
    inputSearch: {
        flex: 1,
        marginLeft: 12,
    },
    search: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 38,
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 6,
    },
    input: {
        height: 44,
    },
    itemContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white,
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 12,
        borderRadius: 12,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 0,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        gap: 12,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
        width: '100%',
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: Colors.text3,
        lineHeight: 30,
    },
    closeButton: {
        padding: 8,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contentContainerStyle: {
        paddingBottom: 120,
    },
    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(OrdersListScreen)
