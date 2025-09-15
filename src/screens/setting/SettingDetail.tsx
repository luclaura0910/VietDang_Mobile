import {Colors, startFeature} from '@/common'
import Header from './components/Header'
import {rootNavigation} from '@/common'
import React, {memo, useEffect, useState} from 'react'
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Switch,
    TextInput,
} from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    ic_phone,
    ic_restart,
    icNotification,
    icNotificationSetting,
} from '@/assets'
import {
    selectIsSettingShowChatSupport,
    selectIsSettingShowOrderDraft,
} from '@/ducks'
import {useSelector, useDispatch} from 'react-redux'
import {settingActions} from '@/ducks/SettingState/reducer'
import {getAccountSetting} from '@/screens/setting/helpers'

const SettingDetail = () => {
    const isSettingShowChatSupport = useSelector(selectIsSettingShowChatSupport)
    const isSettingShowOrderDraft = useSelector(selectIsSettingShowOrderDraft)
    const [showQuickDraft, setShowQuickDraft] = useState(
        isSettingShowOrderDraft,
    )
    const [showSupport, setShowSupport] = useState(isSettingShowChatSupport)
    const dispatch = useDispatch()

    const handleToggleShowQuickDraft = () => {
        setShowQuickDraft(!showQuickDraft)
        dispatch(settingActions.setIsSettingShowOrderDraft(!showQuickDraft))
    }
    const handleToggleShowSupport = () => {
        setShowSupport(!showSupport)
        dispatch(settingActions.setIsSettingShowChatSupport(!showSupport))
    }

    useEffect(() => {
        getAccountSetting().then((res) => {
            console.log('DATARES', res)
        })
    }, [])
    return (
        <View style={styles.container}>
            <Header
                title="Cài đặt"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <View style={styles.body}>
                <View style={styles.personalInfoContainer}>
                    <View style={styles.listContainer}>
                        <View style={styles.listItem}>
                            <View style={styles.itemRow}>
                                <BaseIcon source={ic_phone} size={24} />
                                <Text style={styles.itemTitle}>
                                    Cài đặt hiển thị
                                </Text>
                            </View>
                        </View>

                        <View style={[styles.inputContainer, {opacity: 0.5}]}>
                            <View style={styles.inputContent}>
                                <Text style={styles.inputText}>
                                    Soạn hộ nhanh
                                </Text>
                                <Switch
                                    value={showQuickDraft}
                                    onValueChange={handleToggleShowQuickDraft}
                                    trackColor={{
                                        false: '#CBCBCB',
                                        true: '#1890FF',
                                    }}
                                    thumbColor="#FFFFFF"
                                    disabled={true}
                                />
                            </View>
                        </View>
                        <Text style={styles.inputDescription}>
                            Bật để hiển thị nút hỗ trợ soạn đơn nhanh trên màn
                            hình chính.
                        </Text>

                        <View style={styles.inputContainer}>
                            <View style={styles.inputContent}>
                                <Text style={styles.inputText}>
                                    Hỗ trợ nhanh
                                </Text>
                                <Switch
                                    value={showSupport}
                                    onValueChange={handleToggleShowSupport}
                                    trackColor={{
                                        false: '#CBCBCB',
                                        true: '#1890FF',
                                    }}
                                    thumbColor="#FFFFFF"
                                />
                            </View>
                        </View>
                        <Text style={styles.inputDescription}>
                            Bật để hiển thị để nhận hỗ trợ trực tiếp từ Việt
                            Đăng
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.listContainer}
                        onPress={() => {
                            startFeature({feature: 'SaleNotificationSettings'})
                        }}
                    >
                        <View style={styles.listItem}>
                            <View style={styles.itemRow}>
                                <BaseIcon source={icNotification} size={24} />
                                <Text style={styles.itemTitle}>
                                    Cài đặt thông báo
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.listContainer}
                        onPress={() => {
                            setShowQuickDraft(true)
                            setShowSupport(true)
                            dispatch(
                                settingActions.setIsSettingShowChatSupport(
                                    true,
                                ),
                            )
                            dispatch(
                                settingActions.setIsSettingShowOrderDraft(true),
                            )
                        }}
                    >
                        <View style={styles.listItem}>
                            <View style={styles.itemRow}>
                                <BaseIcon source={ic_restart} size={24} />
                                <Text style={styles.itemTitle}>
                                    Khôi phục cài đặt mặc định
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default SettingDetail

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
    },
    personalInfoContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 24,
        paddingHorizontal: 12,
        gap: 12,
        flex: 1,
    },
    listContainer: {
        width: '100%',
        gap: 16,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        height: 24,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    itemTitle: {
        fontFamily: 'System',
        fontSize: 14,
        lineHeight: 21,
        color: '#121212',
        flex: 1,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBCBCB',
        borderRadius: 8,
        height: 50,
    },
    inputContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    inputText: {
        fontFamily: 'System',
        fontSize: 14,
        lineHeight: 18,
        color: '#121212',
        flex: 1,
    },
    inputDescription: {
        fontFamily: 'System',
        fontStyle: 'italic',
        fontSize: 10,
        lineHeight: 15,
        color: '#121212',
        width: '100%',
        marginBottom: 12,
    },
})
