import {ic_arrow_down, ic_close_modal} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {getManufacturerNew} from '@/screens/cart/helper'
import OrderDraftFilterSection from '@/screens/sales/components/OrderDraftFilterSheetSection'
import SelectSaleSheet from '@/screens/sales/components/SelectSaleSheet'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, memo, useState, useCallback, useMemo, useEffect} from 'react'
import {ScrollView, StyleSheet, Text, View} from 'react-native'
import {getCategories} from '../helper'

interface FilterOption {
    title: string
    value: string
}

interface Manufacturer {
    id: string | null
    name: string
    code: string | null
}

interface Category {
    id: string | null
    name: string
    code?: string | null
}

interface FilterState {
    postType: string
    price: string
    selectedManufacturer: Manufacturer | null
    inventoryStatus: string
    isOnlyPromotion: string
    displayGroupId: string
    selectedCategory: Category | null
}

interface Props {
    onClose: () => void
    onFilter: (
        filter: string,
        price: string,
        manufacturer: any,
        isOnlyPromotion: string,
        displayGroupId?: string,
    ) => void
    isOpen: boolean
    setFiltered: any
}

const DEFAULT_INVENTORY_STATUS = 'ALL'

const SearchFilterSheet: FC<Props> = ({
    onClose,
    onFilter,
    isOpen,
    setFiltered,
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
            promotion: [
                {title: 'Tất cả', value: ''},
                {title: 'Có', value: 'true'},
                {title: 'Không', value: 'false'},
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
    const [flagDebaug, setFlagDebaug] = useState(false)
    const [isOnlyPromotion, setIsOnlyPromotion] = useState('')
    const [showSelectManufacturer, setShowSelectManufacturer] = useState(false)
    const [selectedManufacturer, setSelectedManufacturer] =
        useState<Manufacturer | null>(null)
    const [showSelectCategory, setShowSelectCategory] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(
        null,
    )

    const [listManuFacturer, setListManufacturer] = useState<any>()

    const [displayGroup, setDisplayGroup] = useState<any>([])
    const [filterCategories, setFilterCategories] = useState<any>({
        selectedIndex: 0,
        list: [],
    })
    useEffect(() => {
        getCategories((categories) => {
            const ARR = categories
            setDisplayGroup(ARR)
            setFilterCategories({
                selectedIndex: 0,
                list: ['Tất cả'].concat(ARR.map((i) => i.name)),
            })
        })
    }, [])

    // Keep track of previous state to restore on cancel
    const [preState, setPreState] = useState<FilterState>({
        postType: '',
        price: '',
        selectedManufacturer: null,
        inventoryStatus: DEFAULT_INVENTORY_STATUS,
        isOnlyPromotion: '',
        displayGroupId: '',
        selectedCategory: null,
    })

    const handleResetFilter = () => {
        onFilter('', '', null, '', '')
        setPreState({
            postType: '',
            price: '',
            selectedManufacturer: null,
            inventoryStatus: DEFAULT_INVENTORY_STATUS,
            isOnlyPromotion: '',
            displayGroupId: '',
            selectedCategory: null,
        })
    }
    // Event handlers
    const handleFilter = () => {
        // if (
        //     postType !== '' ||
        //     price !== '' ||
        //     inventoryStatus !== DEFAULT_INVENTORY_STATUS ||
        //     isOnlyPromotion !== '' ||
        //     selectedManufacturer !== null ||
        //     selectedCategory !== null
        // ) {

        // } else {
        //     setFiltered(false)
        // }
        setFiltered(false)
        onFilter(
            postType,
            price,
            selectedManufacturer,
            isOnlyPromotion,
            selectedCategory?.id || '',
        )
        setPreState({
            postType,
            price,
            selectedManufacturer,
            inventoryStatus,
            isOnlyPromotion,
            displayGroupId: selectedCategory?.id || '',
            selectedCategory,
        })
    }

    const handleReset = async () => {
        await setFlagDebaug(true)
        await setPostType('')
        await setPrice('')
        await setIsOnlyPromotion('')
        await setInventoryStatus(DEFAULT_INVENTORY_STATUS)
        await setSelectedManufacturer(null)
        await setSelectedCategory(null)
        await handleResetFilter()
    }

    const handleClose = useCallback(() => {
        setPrice(preState.price)
        setPostType(preState.postType)
        setSelectedManufacturer(preState.selectedManufacturer)
        setIsOnlyPromotion(preState.isOnlyPromotion)
        setInventoryStatus(preState.inventoryStatus)
        setSelectedCategory(preState.selectedCategory)
        onClose()
    }, [preState, onClose])

    const handleManufacturerSelect = useCallback(
        (manufacturer: Manufacturer) => {
            setSelectedManufacturer(manufacturer)
            setShowSelectManufacturer(false)
        },
        [],
    )

    const toggleManufacturerSelector = useCallback(() => {
        setShowSelectManufacturer((prev) => !prev)
    }, [])

    const handleCategorySelect = useCallback((category: Category) => {
        setSelectedCategory(category)
        setShowSelectCategory(false)
    }, [])

    const toggleCategorySelector = useCallback(() => {
        setShowSelectCategory((prev) => !prev)
    }, [])

    // Manufacturer display name
    const manufacturerDisplayName = useMemo(() => {
        if (selectedManufacturer?.id) {
            return selectedManufacturer.name
        }
        return 'Tất cả'
    }, [selectedManufacturer])

    // Category display name
    const categoryDisplayName = useMemo(() => {
        if (selectedCategory?.id) {
            return selectedCategory.name
        }
        return 'Tất cả'
    }, [selectedCategory])

    useEffect(() => {
        getManufacturerNew((manufacturer) => {
            setListManufacturer(manufacturer)
        })
    }, [])

    // Render manufacturer selector
    const renderManufacturerSelector = useCallback(
        () => (
            <Actionsheet
                isOpen={showSelectManufacturer}
                onClose={() => setShowSelectManufacturer(false)}
            >
                {/* sử dụng component có sẵn */}
                <SelectSaleSheet
                    dataSales={[]}
                    dataWarehouse={[
                        {
                            id: null,
                            name: 'Tất cả',
                            code: null,
                        },
                        ...(listManuFacturer || []),
                    ]}
                    type={'warehouse'}
                    selectedSale={null}
                    selectedSaleAdmin={null}
                    selectedWarehouse={selectedManufacturer?.id}
                    onSelectSale={handleManufacturerSelect}
                    isHiddenTotal={true}
                />
            </Actionsheet>
        ),
        [
            showSelectManufacturer,
            listManuFacturer,
            selectedManufacturer,
            handleManufacturerSelect,
        ],
    )

    // Render category selector
    const renderCategorySelector = useCallback(
        () => (
            <Actionsheet
                isOpen={showSelectCategory}
                onClose={() => setShowSelectCategory(false)}
            >
                {/* sử dụng component có sẵn */}
                <SelectSaleSheet
                    dataSales={[]}
                    dataWarehouse={[
                        {
                            id: null,
                            name: 'Tất cả',
                            code: null,
                        },
                        ...(displayGroup || []),
                    ]}
                    type={'warehouse'}
                    selectedSale={null}
                    selectedSaleAdmin={null}
                    selectedWarehouse={selectedCategory?.id}
                    onSelectSale={handleCategorySelect}
                    isHiddenTotal={true}
                />
            </Actionsheet>
        ),
        [
            showSelectCategory,
            displayGroup,
            selectedCategory,
            handleCategorySelect,
        ],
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

                        {/* Price Filter */}
                        <OrderDraftFilterSection
                            data={filterOptions.price}
                            currentValue={price}
                            listHeaderComponentText="Giá"
                            onPress={setPrice}
                        />

                        {/* Manufacturer Selector */}
                        <View style={styles.sectionContainer}>
                            <Text style={styles.summaryText}>Thương hiệu</Text>
                            <BaseTouchable
                                style={styles.selectInventoryBaseTouchable}
                                onPress={toggleManufacturerSelector}
                            >
                                <Text
                                    style={[
                                        styles.textSelectInventory,
                                        {
                                            color: selectedManufacturer?.id
                                                ? Colors.text3
                                                : Colors.text4,
                                        },
                                    ]}
                                >
                                    {manufacturerDisplayName}
                                </Text>
                                <BaseIcon size={12} source={ic_arrow_down} />
                            </BaseTouchable>
                        </View>

                        {renderManufacturerSelector()}

                        {/* Category Selector */}
                        <View style={styles.sectionContainer}>
                            <Text style={styles.summaryText}>Ngành hàng</Text>
                            <BaseTouchable
                                style={styles.selectInventoryBaseTouchable}
                                onPress={toggleCategorySelector}
                            >
                                <Text
                                    style={[
                                        styles.textSelectInventory,
                                        {
                                            color: selectedCategory?.id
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

                        {renderCategorySelector()}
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
                            onPress={() => {
                                handleFilter()
                            }}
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

export default memo(SearchFilterSheet)
