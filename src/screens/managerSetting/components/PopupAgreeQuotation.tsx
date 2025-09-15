import {Spacing, WidthScreen, showToast} from '@/common'
import {Button, HStack, Input, Text} from 'native-base'
import React, {memo, useRef} from 'react'
import {StyleSheet, View} from 'react-native'
import {confirmDocument, CONFIRM_QUOTATION} from '../helpers'
import {IconVector, Line} from '@/components'
import {useTranslation} from '@/core'

const PopupAgreeQuotation = ({onClosePopup, idDocument, onConfirm}) => {
    const textReason = useRef('')

    const {t} = useTranslation()

    const onChangeReason = (value) => {
        textReason.current = value
    }

    const onPressSent = () => {
        confirmDocument(
            idDocument,
            CONFIRM_QUOTATION['agree-quote-price'],
            textReason.current,
        )
            .then(onConfirm)
            .catch(() => showToast({description: t('fail'), status: 'error'}))
        onClosePopup?.()
    }

    return (
        <View style={styles.container}>
            <HStack style={styles.viewHeader}>
                <IconVector
                    style={styles.zIndex}
                    onPress={onClosePopup}
                    name="close"
                />
                <Text style={styles.textHeader}>
                    {t('managerSetting.agreeBuy')}
                </Text>
                <Button variant={'ghost'} onPress={onPressSent}>
                    {t('managerSetting.sent')}
                </Button>
            </HStack>
            <Line.Horizontal />
            <Input
                margin={Spacing[1]}
                style={styles.inputReason}
                multiline
                onChangeText={onChangeReason}
            />
        </View>
    )
}

export default memo<any>(PopupAgreeQuotation)

const styles = StyleSheet.create({
    container: {
        width: WidthScreen,
    },
    inputReason: {
        width: '100%',
        minHeight: 100,
    },
    textHeader: {
        position: 'absolute',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
    viewHeader: {
        width: WidthScreen,
        justifyContent: 'space-between',
    },
    zIndex: {zIndex: 999},
})
