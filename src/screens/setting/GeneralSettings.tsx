import {Colors, LANGUAGE, Sizes, Spacing} from '@/common'
import {INavigatorProps} from '@/types'
import notifee, {AuthorizationStatus} from '@notifee/react-native'
import {Button, Flex, Switch, Radio, HStack, Text} from 'native-base'
import React, {memo, useCallback, useEffect, useState} from 'react'
import {Linking, Platform, StyleSheet, View} from 'react-native'
import ChangePassword from './ChangePassword'
import SwitchLanguage from './components/SwitchLanguage'
import {
    Authentication,
    FastStore,
    keyFastStore,
    useTranslation,
    NOTIFICATION_IMPORTANCE,
    setNotificationImportance,
    getNotificationImportance
} from '@/core'
import {SelectionItem, VersionApp} from '@/components'
import {useFocusEffect} from '@react-navigation/native'
import {useMMKVStorage} from 'react-native-mmkv-storage'

const Setting: React.FC<INavigatorProps> = ({navigator}) => {
    const [isNoti, setIsNoti] = useState(false)
    const [notificationMode, setNotificationMode] = useState(getNotificationImportance())

    const lang = useMMKVStorage(keyFastStore.language, FastStore, LANGUAGE.VI)

    const {t} = useTranslation()

    useEffect(() => {
        navigator?.setOptions?.({title: t('setting.generalSetting')})
    }, [lang])

    const checkPermissionNoti = () => {
        notifee.getNotificationSettings().then((settings) => {
            const {authorizationStatus} = settings
            if (authorizationStatus === AuthorizationStatus.AUTHORIZED) {
                setIsNoti(true)
            }
        })
    }

    useFocusEffect(useCallback(checkPermissionNoti, []))

    const onPressChangePassword = () => {
        navigator.push({
            screen: ChangePassword,
            options: {title: t('setting.changePassword')},
        })
    }

    const onPressClearData = () => {
        Authentication.logout()
    }

    const onChangeNoti = () => {
        Platform.OS === 'ios'
            ? Linking.openSettings()
            : Linking.sendIntent('android.settings.APP_NOTIFICATION_SETTINGS', [
                  {
                      key: 'android.provider.extra.APP_PACKAGE',
                      value: 'com.vietdang',
                  },
              ])
    }

    const renderSwitchNotification = () => {
        return (
            <Switch
                isChecked={isNoti}
                colorScheme="emerald"
                onValueChange={onChangeNoti}
            />
        )
    }

    const renderSwitchPrepare = () => {
        return <Switch colorScheme="emerald" />
    }

    const renderLanguage = () => {
        return <SwitchLanguage />
    }
    
    const handleNotificationImportanceChange = (value: string) => {
        setNotificationMode(value);
        setNotificationImportance(value);
    }
    
    const renderNotificationImportance = () => {
        return (
            <Radio.Group
                name="notificationImportance"
                value={notificationMode}
                onChange={handleNotificationImportanceChange}
            >
                <HStack space={4}>
                    <Radio value={NOTIFICATION_IMPORTANCE.HIGH} size="sm">
                        <Text fontSize="xs">{t('setting.notification.high')}</Text>
                    </Radio>
                    <Radio value={NOTIFICATION_IMPORTANCE.DEFAULT} size="sm">
                        <Text fontSize="xs">{t('setting.notification.normal')}</Text>
                    </Radio>
                    <Radio value={NOTIFICATION_IMPORTANCE.SILENT} size="sm">
                        <Text fontSize="xs">{t('setting.notification.silent')}</Text>
                    </Radio>
                </HStack>
            </Radio.Group>
        )
    }

    return (
        <Flex style={styles.container}>
            <SelectionItem
                style={styles.button}
                title={t('setting.changePassword')}
                onPress={onPressChangePassword}
            />
            <SelectionItem
                style={styles.button}
                title={t('setting.notification')}
                onPress={onChangeNoti}
                rightComponent={renderSwitchNotification}
                activeOpacity={1}
            />
            <SelectionItem
                style={styles.button}
                title={t('setting.notification.mode')}
                rightComponent={renderNotificationImportance}
                activeOpacity={1}
            />
            <SelectionItem
                style={styles.button}
                title={t('setting.changeLanguage')}
                rightComponent={renderLanguage}
                activeOpacity={1}
            />
            <SelectionItem
                style={styles.button}
                title={t('setting.clearData')}
                onPress={onPressClearData}
            />
            <SelectionItem
                style={styles.button}
                title={t('setting.authorityPrepare')}
                onPress={onChangeNoti}
                rightComponent={renderSwitchPrepare}
                activeOpacity={1}
            />
            <View style={styles.viewBottom}>
                <VersionApp />
                <Button
                    style={styles.buttonLogout}
                    onPress={Authentication.logout}
                >
                    {t('logout')}
                </Button>
            </View>
        </Flex>
    )
}

export default memo(Setting)

const styles = StyleSheet.create({
    container: {flex: 1, padding: Sizes[2]},
    button: {
        backgroundColor: Colors.white,
    },
    viewBottom: {position: 'absolute', bottom: 10, left: 0, right: 0},
    buttonLogout: {
        marginVertical: Spacing[2],
        alignSelf: 'center',
        width: '50%',
    },
})
