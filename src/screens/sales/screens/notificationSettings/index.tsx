import React, {useEffect, useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Switch,
} from 'react-native'
import {backToTop, rootNavigation, startFeature} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {HeaderTwo} from '@/screens/setting/components/Header'
import {ic_arrow_right, ic_restart} from '@/assets'
import {
    getAccountSetting,
    updateAccountSetting,
} from '@/screens/setting/helpers'
import {Actionsheet} from 'native-base'
import ConfirmActionSheet from '../../components/ConfirmActionSheet'

const NotificationSettingsScreen = () => {
    const [settings, setSettings] = useState([])
    const [loading, setLoading] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    // Define labels for notification types and keys
    const getSettingLabel = (key: string) => {
        const labels = {
            // Order notifications
            NEW_ORDER: 'Đơn hàng mới',
            CONFIRMED_ORDER: 'Xác nhận đơn hàng',
            SALES_APPROVED_ORDER: 'Sales/Sales Admin đồng ý',
            ORDER_ASSIGNEE_CHANGED: 'Thay đổi người phụ trách đơn hàng',
            SALES_CANCELLED_ORDER: 'Sales/SalesAdmin hủy đơn hàng',
            ORDER_SYNC_SUCCESS: 'Đơn hàng đồng bộ thành công',
            ORDER_SYNC_FAILED: 'Đơn hàng đồng bộ thất bại',
            ORDER_UPDATED: 'Đơn hàng được chỉnh sửa',
            CUSTOMER_REJECTED_ORDER: 'Khách hàng từ chối đơn hàng',
            // Shipping notifications
            ORDER_IN_CONFIRM_AND_DELIVERY: 'Duyệt & vận chuyển đơn hàng',
            // System notifications
            PASSWORD_CHANGED: 'Thay đổi mật khẩu',
        }
        return labels[key] || key
    }

    const getTypeLabel = (type: string) => {
        const typeLabels = {
            ORDER_NOTIFICATIONS: 'Thông báo đơn hàng',
            SHIPPING_NOTIFICATIONS: 'Thông báo vận chuyển',
            SYSTEM_NOTIFICATIONS: 'Thông báo hệ thống',
        }
        return typeLabels[type] || type
    }

    useEffect(() => {
        loadSettings()
    }, [])

    const loadSettings = async () => {
        try {
            setLoading(true)
            const res = await getAccountSetting()
            const accountSettingInfoList =
                res?.response?.accountSettingInfoList || []

            // Filter only notification settings (exclude DISPLAY type)
            const notificationSettings = accountSettingInfoList.filter((item) =>
                [
                    'ORDER_NOTIFICATIONS',
                    'SHIPPING_NOTIFICATIONS',
                    'SYSTEM_NOTIFICATIONS',
                ].includes(item.type),
            )

            setSettings(notificationSettings)
        } catch (error) {
            console.log('Error loading settings:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleToggleSetting = async (item: any) => {
        try {
            setLoading(true)
            const newValue = item.value === '1' ? '0' : '1'

            // Update API
            await updateAccountSetting([
                {
                    type: item.type,
                    key: item.key,
                    value: newValue,
                },
            ])

            // Update local state
            setSettings((prevSettings) =>
                prevSettings.map((setting) =>
                    setting.key === item.key
                        ? {...setting, value: newValue}
                        : setting,
                ),
            )
        } catch (error) {
            console.log('Error updating setting:', error)
        } finally {
            setLoading(false)
        }
    }

    const renderSettingItem = (item: any) => {
        const isEnabled = item.value === '1'
        return (
            <View key={item.key} style={styles.settingItem}>
                <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>
                        {getSettingLabel(item.key)}
                    </Text>
                    <Switch
                        value={isEnabled}
                        onValueChange={() => handleToggleSetting(item)}
                        trackColor={{false: '#E5E5E5', true: '#34C759'}}
                        thumbColor={isEnabled ? '#FFFFFF' : '#FFFFFF'}
                        ios_backgroundColor="#E5E5E5"
                        style={styles.switch}
                        disabled={loading}
                    />
                </View>
            </View>
        )
    }

    const renderSettingGroup = (type: string, items: any[]) => {
        if (items.length === 0) return null

        return (
            <View key={type} style={styles.settingGroup}>
                <Text style={styles.groupTitle}>{getTypeLabel(type)}</Text>
                <View style={styles.groupContainer}>
                    {items.map(renderSettingItem)}
                </View>
            </View>
        )
    }

    const renderResetSection = () => {
        return (
            <View style={styles.resetSection}>
                <BaseTouchable
                    style={styles.resetButton}
                    onPress={async () => {
                        setShowConfirm(true)
                    }}
                >
                    <BaseIcon source={ic_restart} size={24} />
                    <Text style={styles.resetText}>
                        Khôi phục cài đặt mặc định
                    </Text>
                </BaseTouchable>
            </View>
        )
    }

    const renderConfirmActionForRefuseSheet = () => {
        return (
            <Actionsheet
                isOpen={showConfirm}
                onClose={() => setShowConfirm(false)}
            >
                <ConfirmActionSheet
                    onClose={() => setShowConfirm(false)}
                    selectedItem={'RESET_NOTIFICATION_SETTINGS'}
                    onConfirm={async () => {
                        setShowConfirm(false)
                        await updateAccountSetting(
                            settings.map((item) => {
                                return {
                                    type: item.type,
                                    key: item.key,
                                    value: '1',
                                }
                            }),
                        )

                        // Update local state
                        setSettings((prevSettings) =>
                            prevSettings.map((setting) => {
                                return {
                                    ...setting,
                                    value: '1',
                                }
                            }),
                        )
                    }}
                />
            </Actionsheet>
        )
    }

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
            <ScrollView style={styles.scrollView}>
                <View style={styles.content}>
                    <View style={styles.settingsContainer}>
                        {[
                            'ORDER_NOTIFICATIONS',
                            'SHIPPING_NOTIFICATIONS',
                            'SYSTEM_NOTIFICATIONS',
                        ].map((type) => {
                            const typeSettings = settings.filter(
                                (item) => item.type === type,
                            )
                            return renderSettingGroup(type, typeSettings)
                        })}
                    </View>
                    {renderResetSection()}
                    {renderConfirmActionForRefuseSheet()}
                    <View style={{height: 50}} />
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
        gap: 8,
    },
    settingsContainer: {
        gap: 8,
    },
    settingItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: '#E5E5E5',
    },
    settingGroup: {
        marginBottom: 24,
    },
    groupTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#121212',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    groupContainer: {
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
        overflow: 'hidden',
    },
    settingItemWithCard: {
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
    settingButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 24,
        paddingVertical: 4,
    },
    settingText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#121212',
        lineHeight: 21,
        flex: 1,
    },
    resetSection: {
        marginTop: 0,
    },
    resetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
    },
    resetIconContainer: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    resetIconPlaceholder: {
        width: 16,
        height: 16,
        backgroundColor: '#121212',
        borderRadius: 2,
    },
    resetText: {
        fontSize: 14,
        fontWeight: '400',
        color: '#121212',
        lineHeight: 21,
        flex: 1,
    },
    settingContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    settingTitle: {
        fontSize: 14,
        fontWeight: '400',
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

export default NotificationSettingsScreen
