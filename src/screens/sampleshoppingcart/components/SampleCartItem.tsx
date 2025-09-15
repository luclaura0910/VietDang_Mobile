import {
    Colors,
    FontSizes,
    Radius,
    Spacing,
    addOpacity,
    DATE_FORMAT,
    formatDate,
    formatCurrency,
    getImageSource,
    showPopup,
} from '@/common'
import {useTranslation} from '@/core'
import {Button, HStack, Text, View} from 'native-base'
import React, {FC, memo, useCallback, useMemo} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import {ISampleCartItem} from '../types'
import PopupSaveSampleCart from './PopupSaveSampleCart'
import {ExpandItem, IRenderHeaderExpand, IconVector} from '@/components'

const SampleCartItem: FC<ISampleCartItem> = ({
    item,
    isMy = false,
    onPressDetail,
    confirmCloneCart,
}) => {
    const {
        id: suggestCartId,
        name,
        avatarImage,
        totalPrice,
        totalCartItem,
        expirationDate,
        publishDate,
        description = '',
    } = item || {}

    const {t} = useTranslation()

    const rangeDate = useMemo(
        () =>
            `${formatDate(publishDate, DATE_FORMAT.normal)} - ${formatDate(
                expirationDate,
                DATE_FORMAT.normal,
            )}`,
        [],
    )

    const onPressShowDetail = useCallback(() => {
        onPressDetail?.(item, isMy)
    }, [])

    const onConfirmCloneCart = useCallback((cart) => {
        confirmCloneCart({...cart, suggestCartId})
    }, [])

    const onPressSaveSampleCart = useCallback(() => {
        showPopup({
            renderContent: PopupSaveSampleCart,
            onConfirm: onConfirmCloneCart,
            name,
            image: {...avatarImage, uri: avatarImage?.url},
        })
    }, [])

    const renderSaveSampleCart = useCallback(() => {
        return null
        return (
            <TouchableOpacity
                onPress={onPressSaveSampleCart}
                style={styles.buttonSave}
            >
                <Text style={styles.textButton}>{`+ ${t(
                    'sampleCart.my',
                )}`}</Text>
            </TouchableOpacity>
        )
    }, [])

    const renderHeader = useCallback(({expanded}: IRenderHeaderExpand) => {
        return (
            <FastImage
                source={getImageSource(avatarImage?.url)}
                style={styles.imgHeader}
            >
                <Text style={styles.textHeader} fontSize={'xl'}>
                    {name}
                </Text>
                {!!expanded && !isMy && renderSaveSampleCart()}
            </FastImage>
        )
    }, [])

    return (
        <ExpandItem
            containerStyle={styles.containerExpand}
            renderHeader={renderHeader}
        >
            <View style={styles.contentCenter}>
                <Text style={styles.textAmount} fontSize={'md'}>
                    {formatCurrency(totalPrice)}
                </Text>
                <HStack style={styles.mainContent}>
                    <HStack style={styles.viewContent}>
                        <IconVector
                            type="Feather"
                            name="box"
                            size={14}
                            style={styles.marginRight2}
                        />
                        <Text style={styles.fontBold}>
                            {t('product.numberProduct').replace(
                                '{quantity}',
                                totalCartItem,
                            )}
                        </Text>
                    </HStack>
                    <HStack style={styles.viewContent}>
                        <IconVector
                            name="calendar-month"
                            size={14}
                            style={styles.marginRight2}
                        />
                        <Text style={styles.fontBold}>{rangeDate}</Text>
                    </HStack>
                </HStack>
                <HStack style={styles.viewContent}>
                    <IconVector
                        name="note-outline"
                        size={22}
                        style={styles.marginRight2}
                    />
                    <Text style={styles.textNote}>{`${t('sampleCart.note')}: ${
                        description || ''
                    }`}</Text>
                </HStack>
            </View>

            <Button
                onPress={onPressShowDetail}
                colorScheme={'green'}
                style={styles.buttonView}
            >
                <Text color={'white'} fontWeight={'bold'}>
                    {t('sampleCart.viewNow')}
                </Text>
            </Button>
        </ExpandItem>
    )
}

const styles = StyleSheet.create({
    containerExpand: {
        padding: 0,
        borderRadius: Radius['2xl'],
        marginVertical: Spacing[2],
        borderColor: 'transparent',
    },
    contentCenter: {padding: Spacing[2]},
    imgHeader: {
        width: '100%',
        height: 100,
        borderRadius: Radius['2xl'],
    },
    buttonSave: {
        position: 'absolute',
        right: 0,
        top: 0,
        backgroundColor: Colors.green[700],
        padding: Spacing[1],
    },
    textButton: {
        color: Colors.white,
        fontWeight: 'bold',
    },
    textHeader: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: Spacing[2],
        backgroundColor: addOpacity(Colors.white, 0.8),
        fontSize: FontSizes['xl'],
        fontWeight: 'bold',
    },
    textAmount: {
        fontSize: FontSizes['xl'],
        fontWeight: 'bold',
        color: Colors.red[700],
    },
    mainContent: {
        flexWrap: 'wrap',
    },
    viewContent: {
        backgroundColor: Colors.gray[300],
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: Radius['2xl'],
        margin: Spacing[1],
    },
    marginRight2: {
        marginRight: Spacing[2],
    },
    fontBold: {
        fontWeight: 'bold',
    },
    textNote: {
        flex: 1,
        fontWeight: 'bold',
    },
    buttonView: {
        marginBottom: Spacing[2],
        marginHorizontal: Spacing[10],
        borderRadius: Radius['3xl'],
    },
})

export default memo(SampleCartItem)
