import {icReadAll} from '@/assets'
import {Colors, rootNavigation} from '@/common'
import {NotificationRealm, useTranslation} from '@/core'
import {useAnalytic} from '@/core/analytic'
import {INavigatorProps} from '@/types'
import {FlashList, ListRenderItem} from '@shopify/flash-list'
import React, {FC, memo, useCallback, useEffect} from 'react'
import {
    ActivityIndicator,
    Dimensions,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import Header from '../setting/components/Header'
import NotificationItem from './components/NotificationItem'
import {putMaskRead, putMaskReadAll} from './helper'
import {useNotificationScreen} from './hooks'

const Notification: FC<INavigatorProps> = ({navigator}) => {
    const {t} = useTranslation()
    const keyExtractor = useCallback(
        (_: any, index: number) => `noti_${index}`,
        [],
    )
    const safeAreaInsets = useSafeAreaInsets()

    const {
        listNoti,
        setTextFilter,
        textFilter,
        onPressNoti,
        setListNoti,
        loadMore,
        isLoading,
        hasMore,
    } = useNotificationScreen()

    const analytic = useAnalytic()
    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])

    const readNotification = async (item: any) => {
        if (!item?.isRead) {
            analytic.logEvent('click_read_notification')
        }
        try {
            const res = putMaskRead([item?.id])
            const arr = [...listNoti]
            const newArr = arr?.map((i: any) => {
                if (i?.id === item?.id) {
                    return {
                        ...i,
                        isRead: true,
                    }
                }
                return {...i}
            })
            setListNoti(newArr)
        } catch (err) {
            console.log('err_readNotification', err)
        }
    }

    const readAllNotification = async () => {
        try {
            const res = putMaskReadAll()
            const arr = [...listNoti]
            const newArr = arr?.map((i: any) => {
                return {
                    ...i,
                    isRead: true,
                }
            })
            setListNoti(newArr)
        } catch (err) {
            console.log('err_readAllNotification', err)
        }
    }

    const renderItem: ListRenderItem<NotificationRealm> = ({item}) => {
        const {body, sentTime, title} = item

        return (
            <NotificationItem
                title={title}
                sentTime={sentTime}
                body={body}
                onPress={() => {
                    readNotification(item)
                    onPressNoti(item)
                }}
                item={item}
            />
        )
    }

    const renderFooter = useCallback(() => {
        if (!isLoading || !hasMore) return null
        return (
            <View style={styles.footer}>
                <ActivityIndicator color={Colors.primary} />
            </View>
        )
    }, [isLoading, hasMore])

    const handleLoadMore = useCallback(() => {
        if (!isLoading && hasMore) {
            loadMore()
        }
    }, [isLoading, hasMore, loadMore])

    return (
        <View style={styles.container}>
            <Header
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
                title={t('notification.title')}
                icRight={icReadAll}
                onPressRight={() => readAllNotification()}
            />

            <FlashList
                contentContainerStyle={{paddingBottom: safeAreaInsets.bottom}}
                data={listNoti}
                keyExtractor={keyExtractor}
                renderItem={renderItem}
                estimatedItemSize={50}
                showsVerticalScrollIndicator={false}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={
                    <View style={[styles.noNotiWrapper]}>
                        <Text>Không có thông báo</Text>
                    </View>
                }
                ListFooterComponent={renderFooter}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    footer: {
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    noNotiWrapper: {
        width: '100%',
        height: Dimensions.get('window').height - 150,
        alignItems: 'center',
        justifyContent: 'center',
    },
})

export default memo(Notification)
