import {imgLogoVietdang} from '@/assets'
import {Colors, HEADER_HEIGHT, Spacing, startFeature} from '@/common'
import {NotificationRealm, getRealm} from '@/core'
import {selectorQuantity} from '@/ducks'
import {BottomTabHeaderProps} from '@react-navigation/bottom-tabs'
import {HStack, View} from 'native-base'
import React, {FC, memo, useEffect, useRef, useState} from 'react'
import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'
import FastImage from 'react-native-fast-image'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useSelector} from 'react-redux'
import {IconBadge} from '../icon-badge'

type Props = {
    containerStyle?: StyleProp<ViewStyle>
}

const HeaderMainTemp: FC<Props & BottomTabHeaderProps> = ({containerStyle}) => {
    const insets = useSafeAreaInsets()
    const [notificationNumber, setNotificationNumber] = useState(0)
    const cartNumber = useSelector(selectorQuantity)
    const listener = useRef<any>(null)

    useEffect(() => {
        listenerRealm()
        return () => listener.current?.removeListener?.(onDataLocal)
    }, [])

    const listenerRealm = () => {
        getRealm(NotificationRealm.TAG).then((realm) => {
            listener.current = realm
            realm.filtered('isRead=false').addListener(onDataLocal)
        })
    }

    const onDataLocal = (data) => {
        setNotificationNumber(data?.length || 0)
    }

    const gotoPayment = () => {
        startFeature({feature: 'Cart'})
    }

    const gotoNotification = () => {
        startFeature({feature: 'Notification'})
    }

    return (
        <View
            style={[
                {
                    ...ifIphoneX(
                        {paddingTop: insets.top},
                        {paddingTop: insets.top + 15},
                    ),
                },
                styles.container,
                containerStyle,
            ]}
        >
            <FastImage source={imgLogoVietdang} style={styles.logoVietDang} />
            <HStack>
                <TouchableOpacity onPress={gotoPayment}>
                    <IconBadge
                        {...stylesProps.icon}
                        name={'shopping-cart'}
                        type={'Feather'}
                        badgeCount={cartNumber}
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={gotoNotification}>
                    <IconBadge
                        {...stylesProps.icon}
                        name={'bell'}
                        type={'Octicons'}
                        badgeCount={notificationNumber}
                    />
                </TouchableOpacity>
            </HStack>
        </View>
    )
}

const stylesProps = {
    icon: {
        size: HEADER_HEIGHT,
        color: Colors.black,
        containerStyle: {marginHorizontal: Spacing[2]},
    },
}

const styles = StyleSheet.create({
    container: {
        paddingBottom: Spacing[2],
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
    },
    logoVietDang: {height: HEADER_HEIGHT, width: 100},
})

export const HeaderMain = memo(HeaderMainTemp)
