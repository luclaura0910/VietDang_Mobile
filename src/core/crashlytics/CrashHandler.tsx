import React from 'react'
import AnimatedLottieView from 'lottie-react-native'
import {lottieCrashApp} from '@/assets'
import {Spacing, WidthScreen} from '@/common'
import {Button, Center, Text} from 'native-base'
import {useTranslation} from '@/core'

const CrashHandler = ({resetError}) => {
    const {t} = useTranslation()

    return (
        <Center style={{padding: Spacing[10]}}>
            <AnimatedLottieView
                source={lottieCrashApp}
                style={{width: WidthScreen}}
                autoPlay
            />
            <Text textAlign={'center'} marginBottom={Spacing[4]}>
                {t('crashMessage')}
            </Text>
            <Button onPress={resetError}>{t('tryAgain')}</Button>
        </Center>
    )
}

export {CrashHandler}
