import {INavigatorProps} from '@/types'
import React, {FC, memo, useEffect, useMemo} from 'react'
import ContactInfo from './ContactInfo'
import GeneralInfo from './GeneralInfo'
import GeneralSettings from './GeneralSettings'
import HelpCenter from './HelpCenter'
import LoginInfo from './LoginInfo'
import {useTranslation} from '@/core'
import GeneralInformation from './GeneralInformation'
import Contact from './Contact'
import Guarantee from './Guarantee'
import Refund from './Refund'
import Introduce from './Introduce'
import ReportDebt from './ReportDebt'
import ChangePassword from './ChangePassword'

const Setting: FC<INavigatorProps> = (props) => {
    const {navigator} = props || {}
    const {screen} = props?.params || {}

    const {t} = useTranslation()

    const SCREENS = useMemo(
        () => ({
            GeneralInfo: {
                screen: GeneralInfo,
                title: t('setting.generalInfo'),
            },
            LoginInfo: {
                screen: LoginInfo,
                title: t('setting.loginInfo'),
            },
            HelpCenter: {
                screen: HelpCenter,
                title: t('setting.helpCenter'),
            },
            GeneralSettings: {
                screen: GeneralSettings,
                title: t('setting.generalSetting'),
            },
            ContactInfo: {
                screen: ContactInfo,
                title: t('setting.contactInfo'),
            },
            GeneralInformation: {
                screen: GeneralInformation,
                title: '',
            },
            Contact: {
                screen: Contact,
                title: '',
            },
            Guarantee: {
                screen: Guarantee,
                title: '',
            },
            Refund: {
                screen: Refund,
                title: '',
            },
            ReportDebt: {
                screen: ReportDebt,
                title: ''
            },
            Introduce: {
                screen: Introduce,
                title: '',
            },
            ChangePassword: {
                screen: ChangePassword,
                title: '',
            }
        }),
        [],
    )

    useEffect(() => {
        navigator?.setOptions?.({title: SCREENS[screen].title, headerShown: false,})
    }, [screen, navigator])

    const AppScreen = SCREENS[screen]?.screen || GeneralInfo

    return <AppScreen {...props} />
}

export default memo(Setting)
