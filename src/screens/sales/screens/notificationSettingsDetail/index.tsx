import React, {useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Switch,
} from 'react-native'
import {backToTop, rootNavigation} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {HeaderTwo} from '@/screens/setting/components/Header'
import {useRoute} from '@react-navigation/native'

interface NotificationSettingItem {
    id: string
    title: string
    enabled: boolean
}

interface NotificationSettingsConfig {
    [key: string]: {
        title: string
        items: NotificationSettingItem[]
    }
}

const NotificationSettingsDetailScreen = () => {
    const route = useRoute()
    const params = route.params as {type?: string} | undefined
    const type = params?.type || 'order' // Default to 'order' if no type provided

    const [settings, setSettings] = useState<NotificationSettingsConfig>({
        order: {
            title: 'Thông báo đơn hàng',
            items: [
                {id: 'new_order', title: 'Đơn hàng mới', enabled: true},
                {
                    id: 'order_confirm',
                    title: 'Xác nhận đơn hàng',
                    enabled: true,
                },
                {
                    id: 'order_reject',
                    title: 'Khách hàng từ chối đơn hàng',
                    enabled: true,
                },
                {
                    id: 'order_change',
                    title: 'Thay đổi phí tách đơn hàng',
                    enabled: true,
                },
                {
                    id: 'sales_admin_help',
                    title: 'Sales/SalesAdmin hỗ trợ đơn hàng',
                    enabled: true,
                },
                {
                    id: 'order_sync_fail',
                    title: 'Đơn hàng đồng bộ thất bại',
                    enabled: false,
                },
                {
                    id: 'order_sync_success',
                    title: 'Đơn hàng đồng bộ thành công',
                    enabled: false,
                },
                {
                    id: 'order_confirm_success',
                    title: 'Đơn hàng được xác nhận',
                    enabled: false,
                },
            ],
        },
        shipping: {
            title: 'Thông báo vận chuyển',
            items: [
                {
                    id: 'shipping_update',
                    title: 'Cập nhật trạng thái giao hàng',
                    enabled: true,
                },
                {
                    id: 'shipping_delivery',
                    title: 'Đơn hàng giao thành công',
                    enabled: true,
                },
            ],
        },
        warehouse: {
            title: 'Thông báo kho hàng',
            items: [
                {id: 'stock_low', title: 'Hàng sắp hết', enabled: true},
                {id: 'stock_out', title: 'Hàng hết kho', enabled: false},
            ],
        },
        system: {
            title: 'Thông báo hệ thống',
            items: [
                {
                    id: 'system_maintenance',
                    title: 'Bảo trì hệ thống',
                    enabled: true,
                },
                {
                    id: 'system_update',
                    title: 'Cập nhật ứng dụng',
                    enabled: false,
                },
            ],
        },
    })

    const currentConfig = settings[type]

    const toggleSetting = (itemId: string) => {
        setSettings((prev) => ({
            ...prev,
            [type]: {
                ...prev[type],
                items: prev[type].items.map((item) =>
                    item.id === itemId
                        ? {...item, enabled: !item.enabled}
                        : item,
                ),
            },
        }))
    }

    const renderSettingItem = (item: NotificationSettingItem) => {
        return (
            <View key={item.id} style={styles.settingItem}>
                <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>{item.title}</Text>
                    <Switch
                        value={item.enabled}
                        onValueChange={() => toggleSetting(item.id)}
                        trackColor={{false: '#E5E5E5', true: '#34C759'}}
                        thumbColor={item.enabled ? '#FFFFFF' : '#FFFFFF'}
                        ios_backgroundColor="#E5E5E5"
                        style={styles.switch}
                    />
                </View>
            </View>
        )
    }

    const renderPreviewSection = () => {
        return (
            <View style={styles.previewSection}>
                <Text style={styles.previewTitle}>Xem trước</Text>
                <BaseTouchable style={styles.previewButton}>
                    <View style={styles.previewIcon}>
                        {/* //TODO: ADD PREVIEW ICON */}
                        <View style={styles.previewIconPlaceholder} />
                    </View>
                    <Text style={styles.previewText}>Press</Text>
                </BaseTouchable>
            </View>
        )
    }

    if (!currentConfig) {
        return (
            <SafeAreaView style={styles.container}>
                <HeaderTwo
                    title="Cài đặt thông báo"
                    onPressGoBack={() => {
                        rootNavigation.current?.goBack()
                    }}
                    onPressRight={() => {}}
                    amount={0}
                />
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Không tìm thấy cài đặt</Text>
                </View>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <HeaderTwo
                title={currentConfig.title}
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
                onPressRight={() => {}}
                amount={0}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.content}>
                    <View style={styles.settingsContainer}>
                        {currentConfig.items.map(renderSettingItem)}
                    </View>
                    {/* {renderPreviewSection()} */}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F8',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 12,
        paddingTop: 16,
    },
    settingsContainer: {
        // backgroundColor: '#FFFFFF',
        borderRadius: 12,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
        marginBottom: 16,
    },
    settingItem: {
        paddingHorizontal: 4,
        paddingVertical: 4,
        // borderBottomWidth: 0.5,
        // borderBottomColor: '#EAEAEA',
    },
    settingContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    settingTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#121212',
        lineHeight: 21,
        flex: 1,
        marginRight: 16,
    },
    switch: {
        transform: [{scaleX: 0.9}, {scaleY: 0.9}],
    },
    previewSection: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    previewTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#121212',
        marginBottom: 12,
    },
    previewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F4F4F4',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        alignSelf: 'flex-start',
    },
    previewIcon: {
        width: 20,
        height: 20,
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewIconPlaceholder: {
        width: 16,
        height: 16,
        backgroundColor: '#121212',
        borderRadius: 2,
    },
    previewText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#121212',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#121212',
    },
})

export default NotificationSettingsDetailScreen
