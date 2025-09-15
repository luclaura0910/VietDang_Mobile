import {showPopup, Config} from '@/common'
import {useLayoutEffect} from 'react'
import {DeviceEventEmitter} from 'react-native'
import CodePush, {SyncOptions} from 'react-native-code-push'
import PopupUpdate from './components/PopupUpdate'
import {Emit_Update_Bundle} from './constants'
import {useTranslation} from '@/core'

const useCodePush = () => {
    const {t} = useTranslation()

    useLayoutEffect(() => {
        if (__DEV__) return
        const codePushOptions: SyncOptions = {
            installMode: CodePush.InstallMode.IMMEDIATE,
            deploymentKey: Config.CodePushDeploymentKey,
            updateDialog: {
                optionalIgnoreButtonLabel: t('codepush.ignoreButton'),
                optionalInstallButtonLabel: t('codepush.installButton'),
                optionalUpdateMessage: t('codepush.description'),
                mandatoryUpdateMessage: t('codepush.description'),
                mandatoryContinueButtonLabel: t('codepush.installButton'),
                title: t('codepush.Title'),
            },
        }

        CodePush.sync(
            codePushOptions,
            (status) => {
                if (status === CodePush.SyncStatus.DOWNLOADING_PACKAGE) {
                    showPopup({
                        renderContent: PopupUpdate,
                        closeOnOverlayClick: false,
                    })
                }
            },
            downloadProgressCallback,
        )
    }, [])

    const downloadProgressCallback = (progress) => {
        DeviceEventEmitter.emit(Emit_Update_Bundle, progress)
    }
}

export {useCodePush}
