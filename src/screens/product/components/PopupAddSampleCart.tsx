import {
    HeightScreen,
    Spacing,
    uploadImage,
    getImageSource,
    showPopup,
} from '@/common'
import PopupSaveSampleCart from '@/screens/sampleshoppingcart/components/PopupSaveSampleCart'
import {IRenderContentPopup} from '@/types'
import {set} from 'lodash'
import {Button, Checkbox, Text} from 'native-base'
import React, {FC, memo, useCallback, useRef, useState} from 'react'
import {FlatList, StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {createDemoCart} from '../helper'
import {useTranslation} from '@/core'

const PopupAddSampleCart: FC<IRenderContentPopup> = ({
    onClosePopup,
    onConfirm,
    params,
}) => {
    const keyExtractor = useCallback((item: any) => `${item.id}}`, [])

    const [listCartSample, setListCartSample] = useState(params)
    const listIDCartAdded = useRef<number[]>([])
    const {t} = useTranslation()

    const onChange = useCallback((values: number[]) => {
        listIDCartAdded.current = values
    }, [])

    const onPress = useCallback(() => {
        onConfirm?.(listIDCartAdded.current)
        onClosePopup?.()
    }, [])

    const onCreateNewCart = () => {
        showPopup({
            renderContent: PopupSaveSampleCart,
            onConfirm: onCreateNewSampleCart,
        })
    }

    const onCreateNewSampleCart = async (infoNewSample) => {
        const {useLocal, image} = infoNewSample || {}
        if (useLocal) {
            const imageUpload = await uploadImage(image)
            set(infoNewSample, 'avatarImageId', imageUpload.id)
        } else set(infoNewSample, 'avatarImageId', image.id)
        const {response} = await createDemoCart(infoNewSample)
        setListCartSample((prev) => [response, ...prev])
    }

    const renderItem = ({item}) => {
        return (
            <View style={{marginVertical: Spacing[2]}}>
                <Checkbox value={item.id}>
                    <FastImage
                        source={getImageSource(item.avatarImage?.url)}
                        style={styles.avatar}
                    />
                    <View>
                        <Text>{item.name}</Text>
                        <Text>
                            {t('managerSetting.quantity') +
                                `: ${item.totalCartItem}`}
                        </Text>
                    </View>
                </Checkbox>
            </View>
        )
    }

    const renderEmpty = () => {
        return <Text style={styles.textEmpty}>{t('product.notHaveData')}</Text>
    }

    return (
        <>
            <Text textAlign={'center'} bold fontSize={'xl'}>
                {t('product.addToSimpleCart')}
            </Text>
            <Button
                style={{marginVertical: Spacing[1]}}
                colorScheme={'lightGray'}
                onPress={onCreateNewCart}
            >
                {`+ ${t('sampleCart.createNewSampleCart')}`}
            </Button>
            <Checkbox.Group onChange={onChange}>
                <FlatList
                    style={styles.listView}
                    data={listCartSample}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={renderEmpty}
                />
            </Checkbox.Group>
            <Button
                colorScheme={'green'}
                width={100}
                alignSelf={'center'}
                onPress={onPress}
            >
                {t('sampleCart.done').toUpperCase()}
            </Button>
        </>
    )
}

const styles = StyleSheet.create({
    textEmpty: {textAlign: 'center', marginVertical: Spacing[2]},
    avatar: {width: 50, height: 50},
    listView: {
        minHeight: 30,
        maxHeight: (HeightScreen * 40) / 100,
        marginVertical: Spacing[2],
    },
})

export default memo(PopupAddSampleCart)
