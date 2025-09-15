import {
    Colors,
    Sizes,
    Spacing,
    DATE_FORMAT,
    getImageSource,
    showPopup,
} from '@/common'
import {useTranslation} from '@/core'
import {IRenderContentPopup} from '@/types'
import {Button, HStack, ScrollView, Text} from 'native-base'
import React, {memo, useCallback, useRef} from 'react'
import {Controller, useForm} from 'react-hook-form'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import PopupSelectedImage from './PopupSelectedImage'
import {DatePickerInput, InputOutline} from '@/components'

const PopupSaveSampleCart = ({
    onClosePopup,
    onConfirm,
    isCreate: boolean = true,
    name = '',
    description = '',
    remindDate = '',
    image = {
        id: 802,
        url: 'https://dev.api.dentgo.vn/vietdang/Screenshot 2023-05-09 at 14.29.01.png_2023-05-09T07:29:16.059Z',
        numericalOrder: null,
    },
    ...props
}: IRenderContentPopup) => {
    const useLocal = useRef<boolean>(false)
    const {
        control,
        getValues,
        watch,
        setValue,
        handleSubmit,
        formState: {errors},
    } = useForm({defaultValues: {name, description, remindDate, image}})
    const {t} = useTranslation()
    const onSubmit = useCallback(() => {
        onClosePopup?.()
        onConfirm?.({...props, ...getValues(), useLocal: useLocal.current})
    }, [])

    const chooseImage = useCallback(() => {
        showPopup({
            renderContent: PopupSelectedImage,
            onImageSelected: (image) => {
                useLocal.current = true
                setValue('image', image)
            },
        })
    }, [])

    return (
        <ScrollView>
            <Text textAlign={'center'} fontWeight={'bold'} fontSize={'xl'}>
                {t('sampleCart.yourSampleCart')}
            </Text>
            <Controller
                rules={{required: t('sampleCart.requireName')}}
                control={control}
                render={({field: {onChange, value}}) => (
                    <View style={styles.viewInput}>
                        <InputOutline
                            onChangeText={onChange}
                            value={value}
                            error={errors.name?.message}
                            placeholder={t('sampleCart.nameSampleCart')}
                        />
                    </View>
                )}
                name={'name'}
            />
            {!boolean && (
                <Controller
                    control={control}
                    render={({field: {onChange, value}}) => (
                        <View style={styles.viewInput}>
                            <InputOutline
                                onChangeText={onChange}
                                value={value}
                                style={styles.inputNote}
                                placeholder={t('sampleCart.note')}
                                multiline
                            />
                        </View>
                    )}
                    name={'description'}
                />
            )}

            <Text style={styles.marginVertical}>
                {t('sampleCart.chooseImage')}
            </Text>
            <TouchableOpacity style={styles.viewImage} onPress={chooseImage}>
                <FastImage
                    source={getImageSource(watch('image'))}
                    style={styles.image}
                />
            </TouchableOpacity>
            {!boolean && (
                <>
                    <Text style={styles.marginVertical}>
                        {t('sampleCart.alertDay')}
                    </Text>
                    <DatePickerInput
                        format={DATE_FORMAT.normal}
                        showIcon="left"
                        defaultDate={watch('remindDate')}
                    />
                </>
            )}

            <HStack style={styles.marginVertical}>
                <Button
                    style={styles.buttonLeft}
                    onPress={onClosePopup}
                    colorScheme={'blueGray'}
                >
                    <Text fontWeight={'bold'} color={'white'}>
                        {t('sampleCart.back')}
                    </Text>
                </Button>
                <Button
                    style={styles.buttonRight}
                    onPress={handleSubmit(onSubmit)}
                    colorScheme={'green'}
                >
                    <Text
                        fontWeight={'bold'}
                        color={'white'}
                        textAlign={'center'}
                    >
                        {t('sampleCart.addSampleCart')}
                    </Text>
                </Button>
            </HStack>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    buttonLeft: {flex: 0.3, marginHorizontal: Spacing[2]},
    buttonRight: {flex: 0.7, marginHorizontal: Spacing[2]},
    viewInput: {
        width: '100%',
        maxHeight: 300,
        marginVertical: Spacing[3],
    },
    inputNote: {
        minHeight: Sizes[40],
    },
    viewImage: {justifyContent: 'center', alignItems: 'center'},
    image: {height: 100, aspectRatio: 218 / 100},
    marginVertical: {
        marginVertical: Spacing[2],
        color: Colors.trueGray[500],
    },
})

export default memo(PopupSaveSampleCart)
