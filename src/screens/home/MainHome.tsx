import {Colors, Spacing, startFeature, TaskPriority, TaskQueue} from '@/common'
import {FlashList} from '@shopify/flash-list'
import React, {memo, useCallback, useEffect, useState} from 'react'
import {getAllCartFromBE} from '../cart/helper'
import {Platform, SafeAreaView, View} from 'react-native'
import UserHeader from './components/UserHeader'
import {Authentication, i18n} from '@/core'
import {useFocusEffect} from '@react-navigation/native'
import {getDefaultImage} from './helper'
import {getNotifications} from './helper/notification'

const CONFIG_SCREEN = [
    {Comp: require('./components/NotificationSection').default},
    {Comp: require('./components/PanoCarouselSection').default},
    {Comp: require('./components/HeaderSection').default},
    {Comp: require('./components/CardSection').default},
    // {Comp: require('./components/AttentionSection').default},
    // {Comp: require('./components/PromotionSection').default},
    // {Comp: require('./components/CategorySection').default},
]

const HomeScreen: React.FC = () => {
    const [dataUser, setDataUser] = useState<any>({})
    const keyExtractor = useCallback(
        (item, index) => `${item.component}_${index}`,
        [],
    )

    useEffect(() => {
        const task = new TaskQueue({concurrentTask: 1})
        task.addTask(getAllCartFromBE, TaskPriority.MEDIUM)
        task.start()
    }, [])

    useFocusEffect(
        useCallback(() => {
            const auth = Authentication.getAuthn() || {}
            setDataUser(auth)

            // Fetch notifications when screen comes into focus
            getNotifications()

            // Optional: clean-up function
            return () => {}
        }, []),
    )

    useEffect(() => {
        getDefaultImage()
    }, [])

    const renderItem = ({item}) => {
        const {Comp, ...props} = item
        return Comp ? <Comp {...props} /> : null
    }

    const gotoCart = () => {
        startFeature({feature: 'Cart'})
    }

    const goToNotification = () => {
        startFeature({feature: 'Notification'})
    }

    return (
        <SafeAreaView style={styles.container}>
            <UserHeader
                title={
                    dataUser.accountType === 'CUSTOMER'
                        ? i18n.t('customer')
                        : ''
                }
                username={`${dataUser?.name}`}
                onPressNavigateCart={gotoCart}
                onPressNotification={goToNotification}
                avatar={dataUser?.avatarImageUrl}
            />
            <View style={styles.body}>
                <FlashList
                    data={CONFIG_SCREEN}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    keyboardDismissMode={'on-drag'}
                    keyboardShouldPersistTaps={'never'}
                    bounces={true}
                    contentContainerStyle={styles.contentContainerStyle}
                    showsVerticalScrollIndicator={false}
                    estimatedItemSize={100}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = {
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
        backgroundColor: Colors.backgroundColor5,
    },
    contentContainerStyle: {
        paddingBottom: Spacing[40],
        backgroundColor: Colors.backgroundColor5,
    },
}

export default memo(HomeScreen)
