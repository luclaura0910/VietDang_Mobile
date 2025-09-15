import React, {useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native'
import {backToTop, Colors, startFeature} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {HeaderTwo} from '@/screens/setting/components/Header'
import {useNavigation} from '@react-navigation/native'
import {
    icSetting,
    icNotificationOrderActive,
    icNotificationOrder,
    icNotificationShippingActive,
    icNotificationShipping,
    icNotificationWarehouseActive,
    icNotificationWarehouse,
    icNotificationSystemActive,
    icNotificationSystem,
    icNotificationSetting,
} from '@/assets'
import {Actionsheet} from 'native-base'
import SelectNotificationFilterSheet from '../../components/SelectNotificationFilterSheet'

interface NotificationItem {
    id: string
    type: 'order' | 'sync_failed' | 'confirm' | 'reject'
    title: string
    description: string
    time: string
    isRead: boolean
}

const NewNotificationScreen = () => {
    const navigation = useNavigation()
    const [selectedFilter, setSelectedFilter] = useState('Tất cả thông báo')
    const [searchText, setSearchText] = useState('')
    const [activeCategory, setActiveCategory] = useState('order')
    const [showFilterSheet, setShowFilterSheet] = useState(false)
    const [selectedFilterIndex, setSelectedFilterIndex] = useState(0)

    // Mock data for notifications
    const notifications: NotificationItem[] = [
        {
            id: '1',
            type: 'order',
            title: 'Đơn hàng mới',
            description:
                'Bác sĩ Phạm Ngọc Huyền Mỹ vừa tạo đơn hàng #123456 trị giá 23.000.000đ. Kiểm tra ngay!',
            time: '07/07/2025 11:00',
            isRead: false,
        },
        {
            id: '2',
            type: 'order',
            title: 'Đơn hàng mới',
            description:
                'Bạn vừa tạo đơn hàng #123456 cho Bác sĩ Phạm Ngọc Huyền Mỹ trị giá 23.000.000đ. Kiểm tra ngay!',
            time: '07/07/2025 11:00',
            isRead: false,
        },
        {
            id: '3',
            type: 'confirm',
            title: 'Xác nhận đơn hàng',
            description:
                'Bạn đã xác nhận đơn hàng #123456 hỗ khách hàng Bác sĩ Phạm Ngọc Huyền Mỹ trị giá 23.000.000đ. Kiểm tra ngay!',
            time: '07/07/2025 11:00',
            isRead: false,
        },
        {
            id: '4',
            type: 'reject',
            title: 'Từ chối đơn hàng',
            description:
                'Bác sĩ Phạm Ngọc Huyền Mỹ đã từ chối đơn hàng #123456 trị giá 23.000.000đ. Kiểm tra ngay!',
            time: '07/07/2025 11:00',
            isRead: false,
        },
        {
            id: '5',
            type: 'sync_failed',
            title: 'Đơn hàng đồng bộ thất bại',
            description:
                'Đơn hàng #123456 của Bác sĩ Trâm Anh trị giá 23.000.000đ đồng bộ thất bại do không đủ tồn kho, Xem chi tiết!',
            time: '07/07/2025 11:00',
            isRead: true,
        },
        {
            id: '6',
            type: 'sync_failed',
            title: 'Đơn hàng đồng bộ thất bại',
            description:
                'Đơn hàng #123456 của Bác sĩ Trâm Anh trị giá 23.000.000đ đồng bộ thất bại do không đủ tồn kho, Xem chi tiết!',
            time: '07/07/2025 11:00',
            isRead: true,
        },
    ]

    const renderCategoryTabs = () => {
        const categories = [
            {
                key: 'order',
                title: 'Đơn hàng',
                badge: '99+',
                inactiveIcon: icNotificationOrderActive,
                activeIcon: icNotificationOrder,
            },
            {
                key: 'shipping',
                title: 'Vận chuyển',
                badge: '1',
                inactiveIcon: icNotificationShippingActive,
                activeIcon: icNotificationShipping,
            },
            {
                key: 'warehouse',
                title: 'Kho hàng',
                badge: '1',
                inactiveIcon: icNotificationWarehouseActive,
                activeIcon: icNotificationWarehouse,
            },
            {
                key: 'system',
                title: 'Hệ thống',
                badge: '1',
                inactiveIcon: icNotificationSystemActive,
                activeIcon: icNotificationSystem,
            },
        ]

        return (
            <View style={styles.categoryContainer}>
                {categories.map((category, index) => {
                    const isActive = activeCategory === category.key
                    return (
                        <BaseTouchable
                            key={category.key}
                            style={styles.categoryItem}
                            onPress={() => setActiveCategory(category.key)}
                        >
                            <View style={styles.categoryIconContainer}>
                                <View
                                    style={[
                                        styles.categoryIcon,
                                        {
                                            backgroundColor: isActive
                                                ? '#F58A1F'
                                                : '#F4F4F4',
                                        },
                                    ]}
                                >
                                    <BaseIcon
                                        source={
                                            isActive
                                                ? category.activeIcon
                                                : category.inactiveIcon
                                        }
                                        size={24}
                                    />
                                </View>
                                {category.badge && (
                                    <View style={styles.badge}>
                                        <Text style={styles.badgeText}>
                                            {category.badge}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <Text
                                style={[
                                    styles.categoryTitle,
                                    {
                                        color: isActive ? '#F58A1F' : '#454545',
                                        fontWeight: isActive ? '600' : '500',
                                    },
                                ]}
                            >
                                {category.title}
                            </Text>
                        </BaseTouchable>
                    )
                })}
            </View>
        )
    }

    const renderSearchBar = () => {
        return (
            <View style={styles.searchContainer}>
                <View style={styles.searchInputContainer}>
                    {/* //TODO: ADD ICON */}
                    <View style={styles.searchIconPlaceholder} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Tìm kiếm mã KH, tên KH, mã đơn"
                        placeholderTextColor={Colors.text5}
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                </View>
            </View>
        )
    }

    const renderFilterSection = () => {
        return (
            <View style={styles.filterContainer}>
                <BaseTouchable
                    style={styles.filterButton}
                    onPress={() => {
                        setShowFilterSheet(true)
                    }}
                >
                    <Text style={styles.filterText}>{selectedFilter}</Text>
                    {/* //TODO: ADD ICON */}
                    <View style={styles.filterIconPlaceholder} />
                </BaseTouchable>
                <BaseTouchable style={styles.sortButton}>
                    {/* //TODO: ADD ICON */}
                    <View style={styles.sortIconPlaceholder} />
                </BaseTouchable>
            </View>
        )
    }

    const getNotificationIcon = (type: string) => {
        const iconStyle = {
            width: 24,
            height: 24,
            borderRadius: 12,
            justifyContent: 'center' as const,
            alignItems: 'center' as const,
        }

        switch (type) {
            case 'order':
                return (
                    <View
                        style={[
                            iconStyle,
                            {backgroundColor: Colors.text3 || '#121212'},
                        ]}
                    >
                        {/* //TODO: ADD ICON */}
                        {/* <View style={styles.notificationIconPlaceholder} /> */}
                    </View>
                )
            case 'sync_failed':
                return (
                    <View style={[iconStyle, {backgroundColor: '#807E7E'}]}>
                        {/* //TODO: ADD ICON */}
                        {/* <View style={styles.notificationIconPlaceholder} /> */}
                    </View>
                )
            default:
                return (
                    <View
                        style={[
                            iconStyle,
                            {backgroundColor: Colors.text3 || '#121212'},
                        ]}
                    >
                        {/* //TODO: ADD ICON */}
                        {/* <View style={styles.notificationIconPlaceholder} /> */}
                    </View>
                )
        }
    }

    const renderNotificationItem = (item: NotificationItem) => {
        return (
            <BaseTouchable key={item.id} style={styles.notificationItem}>
                <View style={styles.notificationContent}>
                    <View style={styles.notificationIcon}>
                        {getNotificationIcon(item.type)}
                    </View>
                    <View style={styles.notificationTextContainer}>
                        <Text style={styles.notificationTitle}>
                            {item.title}
                        </Text>
                        <Text style={styles.notificationDescription}>
                            {item.description}
                        </Text>
                        <Text style={styles.notificationTime}>{item.time}</Text>
                    </View>
                    <View style={styles.notificationStatus}>
                        <View
                            style={[
                                styles.statusDot,
                                {
                                    backgroundColor: item.isRead
                                        ? '#63AD8B'
                                        : '#63AD8B',
                                },
                            ]}
                        />
                    </View>
                </View>
            </BaseTouchable>
        )
    }

    const handleFilterSelection = (index: number, item: string) => {
        setSelectedFilterIndex(index)
        setSelectedFilter(item)
        setShowFilterSheet(false)
    }

    return (
        <SafeAreaView style={styles.container}>
            <HeaderTwo
                title="Thông báo"
                icRight={icNotificationSetting}
                onPressRight={() => {
                    startFeature({feature: 'SaleNotificationSettings'})
                }}
                onPressGoBack={() => {
                    backToTop()
                }}
                amount={0}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.content}>
                    {renderCategoryTabs()}
                    {renderSearchBar()}
                    {renderFilterSection()}
                    <View style={styles.notificationsList}>
                        {notifications.map(renderNotificationItem)}
                    </View>
                </View>
            </ScrollView>

            <Actionsheet
                isOpen={showFilterSheet}
                onClose={() => setShowFilterSheet(false)}
            >
                <SelectNotificationFilterSheet
                    selectedIndex={selectedFilterIndex}
                    onSelectIndex={handleFilterSelection}
                    onClose={() => setShowFilterSheet(false)}
                />
            </Actionsheet>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F8',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 12,
        backgroundColor: '#F7F7F8',
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F4F4F4',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: '#EAEAEA',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#121212',
    },
    settingsButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 12,
        paddingBottom: 20,
    },
    categoryContainer: {
        flexDirection: 'row',
        backgroundColor: '#EDEDEE',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        justifyContent: 'space-between',
    },
    categoryItem: {
        alignItems: 'center',
        flex: 1,
    },
    categoryIconContainer: {
        position: 'relative',
        marginBottom: 8,
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: '#EAEAEA',
    },
    badge: {
        position: 'absolute',
        top: -2,
        right: -2,
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 1,
        borderColor: '#F58A1F',
    },
    badgeText: {
        fontSize: 8,
        fontWeight: '500',
        color: '#F58A1F',
    },
    categoryTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#454545',
        textAlign: 'center',
    },
    searchContainer: {
        marginBottom: 16,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#EAEAEA',
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#121212',
        paddingVertical: 0,
    },
    filterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#EAEAEA',
    },
    filterText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#121212',
        marginRight: 8,
    },
    sortButton: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EAEAEA',
    },
    notificationsList: {
        gap: 12,
    },
    notificationItem: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
    },
    notificationContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    notificationIcon: {
        marginRight: 12,
    },
    notificationTextContainer: {
        flex: 1,
        marginRight: 12,
    },
    notificationTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#121212',
        marginBottom: 4,
    },
    notificationDescription: {
        fontSize: 12,
        fontWeight: '700',
        color: '#121212',
        lineHeight: 18,
        marginBottom: 4,
    },
    notificationTime: {
        fontSize: 12,
        fontWeight: '700',
        color: '#605F5F',
    },
    notificationStatus: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 16,
    },
    statusDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
})

export default NewNotificationScreen
