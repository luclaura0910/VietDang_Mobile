import {ic_arrow_down, ic_close_modal} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, memo, useState, useCallback, useMemo, useEffect} from 'react'
import {ScrollView, StyleSheet, Text, View} from 'react-native'
import OrderDraftFilterSection from './OrderDraftFilterSheetSection'
import SelectSaleSheet from './SelectSaleSheet'
import SelectProductCategorySheet from './SelectProductCategorySheet'
import {getProductCategory} from '../helper'

interface FilterOption {
    title: string
    value: string
}

export interface Warehouse {
    id: string | null
    name: string
    code: string | null
}

export interface Category {
    id: number
    name: string
}

interface FilterState {
    postType: string
    price: string
    selectedCategories: Category[]
    inventoryStatus: string
    isOnlyPromotion: string
}

interface Props {
    onClose: () => void
    onFilter: (
        filter: string,
        price: string,
        inventoryStatus: string,
        isOnlyPromotion: string,
        categoryIds?: string,
    ) => void
    warehouses: Warehouse[]
    defaultWarehouse: Warehouse | null
    isOpen: boolean
    defaultWarehouseCode?: string
    defaultPromotion?: string
}

const DEFAULT_INVENTORY_STATUS = 'ALL'

const OrderDraftFilterSheet: FC<Props> = ({
    onClose,
    onFilter,
    warehouses,
    defaultWarehouse,
    isOpen,
    defaultWarehouseCode,
    defaultPromotion,
}) => {
    // Filter options
    const filterOptions = useMemo(
        () => ({
            type: [
                {title: 'Tất cả', value: ''},
                {title: 'Single', value: 'SINGLE'},
                {title: 'Combo', value: 'COMBO'},
                {title: 'Group', value: 'GROUP'},
            ],
            price: [
                {title: 'Mặc định', value: ''},
                {title: 'Tăng dần', value: 'asc'},
                {title: 'Giảm dần', value: 'desc'},
            ],
            inventory: [
                {title: 'Tất cả', value: 'ALL'},
                {title: 'Còn', value: 'IN_STOCK'},
                {title: 'Hết', value: 'OUT_OF_STOCK'},
            ],
            promotion: [
                {title: 'Tất cả', value: ''},
                {title: 'Có', value: 'true'},
            ],
        }),
        [],
    )

    // State
    const [postType, setPostType] = useState('')
    const [price, setPrice] = useState('')
    const [inventoryStatus, setInventoryStatus] = useState(
        DEFAULT_INVENTORY_STATUS,
    )
    const [isOnlyPromotion, setIsOnlyPromotion] = useState(
        defaultPromotion || '',
    )
    const [showSelectWarehouse, setShowSelectWarehouse] = useState(false)
    const [selectedWarehouse, setSelectedWarehouse] =
        useState<Warehouse | null>(defaultWarehouseCode as any)

    // Category selection
    const [showProductCategory, setShowProductCategory] = useState(false)
    const [dataCategory, setDataCategory] = useState<Category[]>([])
    const [selectedCategories, setSelectedCategories] = useState<Category[]>([
        {id: 0, name: 'Tất cả'},
    ])

    // Load categories
    useEffect(() => {
        getProductCategory().then((res) => {
            if (res.response) {
                const dataSelected = [{id: 0, name: 'Tất cả'}, ...res.response]
                setDataCategory(dataSelected)
                setSelectedCategories(
                    dataSelected.map((item) => ({
                        id: item.id,
                        name: item.name,
                    })),
                )
            }
        })
    }, [])

    // Keep track of previous state to restore on cancel
    const [preState, setPreState] = useState<FilterState>({
        postType: '',
        price: '',
        selectedCategories: [{id: 0, name: 'Tất cả'}],
        inventoryStatus: DEFAULT_INVENTORY_STATUS,
        isOnlyPromotion: '',
    })

    // Event handlers
    const handleFilter = useCallback(() => {
        // Convert selected categories to comma-separated string of IDs
        const categoryIds = selectedCategories
            .map((item) => item?.id || '')
            .filter(Boolean)
            .join(',')
        onFilter(
            postType,
            price,
            inventoryStatus,
            isOnlyPromotion,
            categoryIds === '0' ? '' : categoryIds,
        )
        setPreState({
            postType,
            price,
            selectedCategories,
            inventoryStatus,
            isOnlyPromotion,
        })
    }, [
        postType,
        price,
        // selectedWarehouse,
        selectedCategories,
        inventoryStatus,
        isOnlyPromotion,
        onFilter,
    ])

    const handleReset = useCallback(() => {
        setPostType('')
        setPrice('')
        setInventoryStatus(DEFAULT_INVENTORY_STATUS)
        setSelectedWarehouse(null)
        setIsOnlyPromotion('')
        setSelectedCategories([{id: 0, name: 'Tất cả'}])
    }, [])

    const handleClose = useCallback(() => {
        setPrice(preState.price)
        setPostType(preState.postType)
        setSelectedWarehouse(preState.selectedWarehouse)
        setSelectedCategories(preState.selectedCategories)
        setInventoryStatus(preState.inventoryStatus)
        onClose()
    }, [preState, onClose])

    const handleWarehouseSelect = useCallback((warehouse: Warehouse) => {
        setSelectedWarehouse(warehouse)
        setShowSelectWarehouse(false)
    }, [])

    const toggleWarehouseSelector = useCallback(() => {
        setShowSelectWarehouse((prev) => !prev)
    }, [])

    const toggleProductCategorySelector = useCallback(() => {
        setShowProductCategory((prev) => !prev)
    }, [])

    // Warehouse display name
    const warehouseDisplayName = useMemo(() => {
        if (selectedWarehouse?.id) {
            return selectedWarehouse.name
        } else if (defaultWarehouse) {
            return defaultWarehouse.name
        }
        return 'Tất cả'
    }, [selectedWarehouse, defaultWarehouse])

    // Category display name
    const categoryDisplayName = useMemo(() => {
        if (selectedCategories.length === 0) {
            return 'Tất cả'
        } else if (selectedCategories.some((cat) => cat.id === 0)) {
            return 'Tất cả'
        } else {
            let categoryNames = selectedCategories
                .map((item) => item?.name || '')
                .filter(Boolean)
                .join(', ')
            if (categoryNames.length > 10) {
                categoryNames = categoryNames.slice(0, 10) + '...'
            }
            return categoryNames || 'Tất cả'
        }
    }, [selectedCategories])

    // Render warehouse selector
    const renderWarehouseSelector = useCallback(
        () => (
            <Actionsheet
                isOpen={showSelectWarehouse}
                onClose={() => setShowSelectWarehouse(false)}
            >
                <SelectSaleSheet
                    dataSales={[]}
                    dataWarehouse={[
                        {
                            id: null,
                            name: 'Tất cả',
                            code: null,
                        },
                        ...(warehouses || []),
                    ]}
                    type={'warehouse'}
                    selectedSale={null}
                    selectedSaleAdmin={null}
                    selectedWarehouse={selectedWarehouse?.id}
                    onSelectSale={handleWarehouseSelect}
                    isHiddenTotal={true}
                />
            </Actionsheet>
        ),
        [
            showSelectWarehouse,
            warehouses,
            selectedWarehouse,
            handleWarehouseSelect,
        ],
    )

    // Render product category selector
    const renderProductCategorySelector = useCallback(
        () => (
            <Actionsheet
                isOpen={showProductCategory}
                onClose={() => setShowProductCategory(false)}
            >
                <SelectProductCategorySheet
                    dataCategory={dataCategory}
                    selectedCategory={selectedCategories}
                    setSelectedCategory={setSelectedCategories}
                    onSelect={(categories) => {
                        setSelectedCategories(categories)
                        setShowProductCategory(false)
                    }}
                    onClose={() => setShowProductCategory(false)}
                />
            </Actionsheet>
        ),
        [showProductCategory, dataCategory, selectedCategories],
    )

    return (
        <Actionsheet isOpen={isOpen} onClose={handleClose}>
            <Actionsheet.Content style={styles.sheetContent}>
                <View style={[styles.sheetWrapper, {gap: 10}]}>
                    {/* Header */}
                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Bộ lọc</Text>
                        <BaseTouchable
                            onPress={handleClose}
                            customStyle={styles.closeButton}
                        >
                            <BaseIcon source={ic_close_modal} size={24} />
                        </BaseTouchable>
                    </View>

                    {/* Filter Content */}
                    <ScrollView>
                        {/* Product Type Filter */}
                        <OrderDraftFilterSection
                            data={filterOptions.type}
                            currentValue={postType}
                            listHeaderComponentText="Loại sản phẩm"
                            onPress={setPostType}
                            cols={2}
                        />

                        <OrderDraftFilterSection
                            data={filterOptions.promotion}
                            currentValue={isOnlyPromotion}
                            listHeaderComponentText="Khuyến mãi"
                            onPress={setIsOnlyPromotion}
                        />

                        {/* Inventory Status Filter */}
                        <OrderDraftFilterSection
                            data={filterOptions.inventory}
                            currentValue={inventoryStatus}
                            listHeaderComponentText="Tồn kho"
                            onPress={setInventoryStatus}
                        />

                        {/* Price Filter */}
                        <OrderDraftFilterSection
                            data={filterOptions.price}
                            currentValue={price}
                            listHeaderComponentText="Giá"
                            onPress={setPrice}
                        />

                        {/* Category Selector */}
                        <View style={styles.sectionContainer}>
                            <Text style={styles.summaryText}>
                                Chọn Ngành hàng
                            </Text>
                            <BaseTouchable
                                style={styles.selectInventoryBaseTouchable}
                                onPress={toggleProductCategorySelector}
                            >
                                <Text
                                    style={[
                                        styles.textSelectInventory,
                                        {
                                            color:
                                                selectedCategories.length > 0 &&
                                                !selectedCategories.some(
                                                    (cat) => cat.id === 0,
                                                )
                                                    ? Colors.text3
                                                    : Colors.text4,
                                        },
                                    ]}
                                >
                                    {categoryDisplayName}
                                </Text>
                                <BaseIcon size={12} source={ic_arrow_down} />
                            </BaseTouchable>
                        </View>

                        {/* Warehouse Selector */}
                        {/* <View style={styles.sectionContainer}>
                            <Text style={styles.summaryText}>Chọn kho</Text>
                            <BaseTouchable
                                style={styles.selectInventoryBaseTouchable}
                                onPress={toggleWarehouseSelector}
                            >
                                <Text
                                    style={[
                                        styles.textSelectInventory,
                                        {
                                            color: selectedWarehouse?.id
                                                ? Colors.text3
                                                : Colors.text4,
                                        },
                                    ]}
                                >
                                    {warehouseDisplayName}
                                </Text>
                                <BaseIcon size={12} source={ic_arrow_down} />
                            </BaseTouchable>
                        </View> */}

                        {renderWarehouseSelector()}
                        {renderProductCategorySelector()}
                        <View style={styles.scrollPadding} />
                    </ScrollView>

                    {/* Action Buttons */}
                    <HStack style={styles.actionButtonsContainer}>
                        <BaseTouchable
                            style={[styles.button, styles.resetButton]}
                            onPress={handleReset}
                        >
                            <Text
                                style={[
                                    styles.buttonText,
                                    styles.resetButtonText,
                                ]}
                            >
                                Đặt lại
                            </Text>
                        </BaseTouchable>
                        <BaseTouchable
                            style={[styles.button, styles.filterButton]}
                            onPress={handleFilter}
                        >
                            <Text style={styles.buttonText}>Lọc</Text>
                        </BaseTouchable>
                    </HStack>
                </View>
            </Actionsheet.Content>
        </Actionsheet>
    )
}

const styles = StyleSheet.create({
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: 'white',
        paddingBottom: 16,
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
        paddingHorizontal: 4,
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
        paddingRight: 0,
    },
    sectionContainer: {
        paddingHorizontal: 4,
    },
    summaryText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 12,
    },
    selectInventoryBaseTouchable: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        marginTop: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
    },
    textSelectInventory: {
        fontSize: 14,
        fontWeight: '400',
    },
    scrollPadding: {
        height: 120,
    },
    actionButtonsContainer: {
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingTop: 8,
        paddingBottom: 8,
        justifyContent: 'space-between',
        gap: 8,
        marginBottom: 8,
        position: 'absolute',
        bottom: 32,
        zIndex: 1,
    },
    button: {
        height: 42,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5,
    },
    resetButton: {
        backgroundColor: Colors.backgroundColor2,
    },
    filterButton: {
        backgroundColor: Colors.orange,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
    resetButtonText: {
        color: Colors.text3,
    },
})

export default memo(OrderDraftFilterSheet)
