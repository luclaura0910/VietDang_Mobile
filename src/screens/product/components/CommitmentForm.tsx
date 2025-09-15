import {
    imgCommitAuth,
    imgInsurance,
    imgPhoneCall,
    imgProductReturn,
} from '@/assets'
import {Colors, Spacing, startFeature} from '@/common'
import {HTMLView} from '@/components'
import {CODE_PAGE_CONTENTS} from '@/screens/extraInfo/utils'
import {HStack, Text} from 'native-base'
import React, {memo, useCallback} from 'react'
import {useTranslation} from '@/core'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'

const CommitmentForm = () => {
    const {t} = useTranslation()

    const showScreenGuide = useCallback((code) => {
        startFeature({
            feature: 'ExtraInfo',
            params: {code},
        })
    }, [])

    const onPressLinkRefund = useCallback(() => {
        showScreenGuide(CODE_PAGE_CONTENTS.REFUND)
    }, [])

    const onPressLinkInsurance = useCallback(() => {
        showScreenGuide(CODE_PAGE_CONTENTS.WARRANTY)
    }, [])

    return (
        <View style={styles.container}>
            <HStack style={styles.viewRow}>
                <FastImage source={imgCommitAuth} style={styles.icon} />
                <Text style={styles.text}>{t('product.commitAuthn')}</Text>
            </HStack>
            <HStack style={styles.viewRow}>
                <FastImage source={imgInsurance} style={styles.icon} />
                <HTMLView
                    source={{html: t('product.commitInsurance')}}
                    renderersProps={{a: {onPress: onPressLinkInsurance}}}
                />
            </HStack>
            <HStack style={styles.viewRow}>
                <FastImage source={imgProductReturn} style={styles.icon} />
                <HTMLView
                    source={{html: t('product.commitRefund')}}
                    renderersProps={{a: {onPress: onPressLinkRefund}}}
                />
            </HStack>
            <HStack style={styles.viewRow}>
                <FastImage source={imgPhoneCall} style={styles.icon} />
                <Text style={styles.text}>{t('product.commitPhone')}</Text>
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        padding: Spacing[3],
        marginVertical: Spacing[2],
    },
    text: {
        flex: 1,
    },
    viewRow: {
        flex: 1,
        paddingVertical: Spacing[2],
        alignItems: 'center',
    },
    icon: {
        width: 30,
        height: 30,
        marginRight: Spacing[3],
    },
})

export default memo(CommitmentForm)
