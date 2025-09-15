import {Progress, Text} from 'native-base'
import React, {useEffect, useState} from 'react'
import {DeviceEventEmitter} from 'react-native'
import {Emit_Update_Bundle} from '../constants'
import {useTranslation} from '@/core'

const PopupUpdate = () => {
    const [progress, setProgress] = useState(0)
    const {t} = useTranslation()

    useEffect(() => {
        const subscription = DeviceEventEmitter.addListener(
            Emit_Update_Bundle,
            (progress) => {
                const {receivedBytes, totalBytes} = progress
                const percent = Math.floor((receivedBytes / totalBytes) * 100)
                setProgress(percent)
            },
        )
        return subscription?.remove
    }, [])

    return (
        <>
            <Text textAlign={'center'} marginBottom={'1'}>
                {t('codepush.updateDescription')}
            </Text>
            <Progress value={progress} size={'md'} />
        </>
    )
}

export default PopupUpdate
