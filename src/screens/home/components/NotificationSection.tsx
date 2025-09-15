import React, {memo, useEffect, useState} from 'react'
import {
    StyleSheet,
    View,
    Text,
    ActivityIndicator,
    TouchableOpacity,
} from 'react-native'
import {Colors, Spacing, startFeature} from '@/common'
import {getNotifications} from '../helper/notification'
import {useTranslation} from 'react-i18next'
import {useSelector, useDispatch} from 'react-redux'
import {
    getNotificationData,
    getNotificationLoading,
} from '@/ducks/Notification/selector'
import {SwipeListView} from 'react-native-swipe-list-view'
import {deleteNotification} from '@/ducks/Notification/actions'

const NotificationSection = () => {
    const {t} = useTranslation()
    const notifications = useSelector(getNotificationData)
    const loading = useSelector(getNotificationLoading)
    const dispatch = useDispatch()

    useEffect(() => {
        fetchNotifications()
    }, [])

    const fetchNotifications = async () => {
        await getNotifications()
    }

    const handleViewNotification = (title: string) => {
        if (title === 'Giỏ hàng chính') {
            startFeature({feature: 'Cart'})
        } else {
            startFeature({feature: 'Cart', params: {defaultTab: 2}})
        }
    }

    const handleDeleteNotification = (index: number) => {
        dispatch(deleteNotification(index))
    }

    const renderNotificationItem = ({item, index}) => {
        return (
            <View style={styles.notificationItem}>
                <Text style={styles.notificationBody}>{item.body}</Text>
                <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() => handleViewNotification(item.title)}
                >
                    <Text style={styles.viewButtonText}>{t('Xem ngay')}</Text>
                </TouchableOpacity>
            </View>
        )
    }

    const renderHiddenItem = (data, rowMap) => (
        <View style={styles.rowBack}>
            <TouchableOpacity
                style={[styles.backRightBtn, styles.backRightBtnRight]}
                onPress={() => handleDeleteNotification(data.index)}
            >
                <Text style={styles.backTextWhite}>{t('Xóa')}</Text>
            </TouchableOpacity>
        </View>
    )

    if (loading) {
        return (
            <View style={[styles.container, styles.loadingContainer]}>
                <ActivityIndicator size="large" color={Colors.primary[500]} />
            </View>
        )
    }

    if (!notifications || notifications.length === 0) {
        return null
    }

    return (
        <View style={styles.container}>
            <SwipeListView
                data={
                    notifications.filter(
                        (item) => item.title !== 'Giỏ hàng chính',
                    ).length === 0
                        ? notifications || []
                        : notifications.filter(
                              (item) => item.title !== 'Giỏ hàng chính',
                          ) || []
                }
                renderItem={renderNotificationItem}
                renderHiddenItem={renderHiddenItem}
                rightOpenValue={-75}
                disableRightSwipe
                keyExtractor={(item, index) => `notification-${index}`}
                horizontal={false}
                showsVerticalScrollIndicator={false}
                style={styles.listContainer}
                contentContainerStyle={styles.listContentContainer}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                // ListFooterComponent={() =>
                //     notifications.length > 2 ? (
                //         <TouchableOpacity
                //             onPress={() => handleViewNotification('')}
                //             style={styles.viewAllButton}
                //         >
                //             <Text style={styles.viewAllText}>
                //                 {t('Xem tất cả')}
                //             </Text>
                //         </TouchableOpacity>
                //     ) : null
                // }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 8,
    },
    loadingContainer: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 12,
    },
    txtTitleSection: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    listContainer: {
        maxHeight: 300,
    },
    listContentContainer: {
        paddingHorizontal: 12,
    },
    notificationItem: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 12,
        marginBottom: 4,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: Colors.textColor1,
    },
    notificationBody: {
        fontSize: 14,
        color: Colors.textColor2,
    },
    viewButton: {
        alignSelf: 'flex-end',
    },
    viewButtonText: {
        fontSize: 14,
        color: Colors.primary[500],
        fontWeight: '500',
    },
    separator: {
        height: 8,
    },
    viewAllButton: {
        alignItems: 'center',
        paddingVertical: 12,
        marginTop: 8,
    },
    viewAllText: {
        fontSize: 16,
        color: Colors.primary[500],
        fontWeight: '500',
    },
    rowBack: {
        alignItems: 'center',
        backgroundColor: Colors.white,
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingRight: 15,
        borderRadius: 12,
        marginBottom: 4,
    },
    backRightBtn: {
        alignItems: 'center',
        bottom: 0,
        justifyContent: 'center',
        position: 'absolute',
        top: 0,
        width: 75,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    backRightBtnRight: {
        backgroundColor: 'red',
        right: 0,
    },
    backTextWhite: {
        color: Colors.white,
        fontWeight: '500',
    },
})

export default memo(NotificationSection)
