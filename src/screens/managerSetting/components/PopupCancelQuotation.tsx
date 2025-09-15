import {Spacing, WidthScreen, showToast} from '@/common'
import {Button, HStack, Input, Radio, ScrollView, Text} from 'native-base'
import React, {memo, useMemo, useRef, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import {confirmDocument, CONFIRM_QUOTATION} from '../helpers'
import {IconVector, Line} from '@/components'
import {useTranslation} from '@/core'

const PopupCancelQuotation = ({onClosePopup, idDocument, onConfirm}) => {
    const [selected, setSelected] = useState<number>(-1)
    const textReason = useRef('')

    const {t} = useTranslation()

    const ListReason = useMemo(
        () => [
            {
                id: 0,
                text: t('managerSetting.reasonPrice'),
            },
            {
                id: 1,
                text: t('managerSetting.reasonService'),
            },
            {
                id: 2,
                text: t('managerSetting.reasonProduct'),
            },
            {
                id: 3,
                text: t('managerSetting.reasonInsurance'),
            },
            {
                id: 4,
                text: t('managerSetting.reasonOther'),
            },
        ],
        [],
    )

    const onChangeValue = (value) => {
        setSelected(value)
    }

    const onChangeReason = (value) => {
        textReason.current = value
    }

    const onPressSent = () => {
        const indexOrder = 4
        const isSelectedOrder = selected === indexOrder
        const message = isSelectedOrder
            ? textReason.current
            : ListReason[selected].text
        confirmDocument(
            idDocument,
            CONFIRM_QUOTATION['cancel-document'],
            message,
        )
            .then(onConfirm)
            .catch(() => showToast({description: t('fail'), status: 'error'}))
        onClosePopup?.()
    }

    const renderReason = (item, index) => {
        return (
            <Radio
                style={styles.viewItem}
                key={`reason-${index}`}
                value={item.id}
            >
                <Text>{item.text}</Text>
            </Radio>
        )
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
                    {t('managerSetting.cancelBuy')}
                </Text>
                <Button variant={'ghost'} onPress={onPressSent}>
                    {t('managerSetting.sent')}
                </Button>
            </HStack>
            <Line.Horizontal />
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <Radio.Group name="" onChange={onChangeValue}>
                    {ListReason.map(renderReason)}
                </Radio.Group>
                {selected === ListReason.length - 1 && (
                    <Input
                        style={styles.inputReason}
                        multiline
                        onChangeText={onChangeReason}
                    />
                )}
            </ScrollView>
        </View>
    )
}

export default memo<any>(PopupCancelQuotation)

const styles = StyleSheet.create({
    container: {
        width: WidthScreen,
    },
    scrollView: {
        padding: Spacing[2],
    },
    viewItem: {
        marginVertical: Spacing[1],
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
