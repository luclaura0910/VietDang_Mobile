import {ic_checkbox, ic_un_checkbox} from '@/assets'
import {Colors, DATE_FORMAT, formatDate, rootNavigation} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import StyledInputForm from '@/components/baseInput/StyledInputForm'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import {yupResolver} from '@hookform/resolvers/yup'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {FormProvider, useForm} from 'react-hook-form'
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import * as yup from 'yup'
import Header from '../setting/components/Header'
import {FastStore, keyFastStore} from '@/core'
import {debounce} from 'lodash'

const schema = yup.object().shape({
    buyerName: yup.string().required('Vui lòng nhập tên khách hàng'),
    deliveryPhoneNumber: yup.string().required('Vui lòng nhập sđt giao hàng'),
    // .matches(phoneRegExp, 'Số điện thoại không hợp lệ'),
    deliveryAddress: yup.string().required('Vui lòng nhập địa chỉ giao hàng'),
    expirationDate: yup.string().required('Vui lòng nhập thời gian hết hạn'),
    billing: yup.boolean(),

    paymentMethod: yup.string(),
    note: yup.string(),
})

const CustomCartInformation: FC<INavigatorProps> = (props) => {
    const {cart: cartData, notes} = props.params
    const [phoneOrigin, setPhoneOrigin] = useState('')
    const changePickCartInfo = FastStore.getCacheItem(
        keyFastStore.changePickCartInfo,
    )

    function formatPhone(phoneNumber) {
        let numericText = phoneNumber.replace(/[^0-9]/g, '')
        if (numericText.startsWith('84')) {
            numericText = numericText.slice(2)
        }
        if (numericText.startsWith('0')) {
            numericText = numericText.slice(1)
        }
        if (numericText.length < 9) {
            // setPhoneOrigin(numericText)
            return numericText
        } else {
            const formattedText =
                '+84 ' +
                numericText.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3')
            // setPhoneOrigin(formattedText)
            return formattedText
        }
    }

    const form = useForm({
        mode: 'onChange',
        defaultValues: changePickCartInfo
            ? {
                  ...changePickCartInfo,
                  deliveryPhoneNumber: formatPhone(
                      changePickCartInfo.phoneOrigin ||
                          cartData?.deliveryPhoneNumber,
                  ),
              }
            : {
                  buyerName: cartData?.customer?.name ?? '',
                  deliveryPhoneNumber:
                      formatPhone(cartData?.deliveryPhoneNumber) ?? '',
                  deliveryAddress: cartData?.deliveryAddress ?? '',
                  expirationDate: formatDate(
                      cartData?.expirationDate ?? '',
                      DATE_FORMAT.long12,
                  ).toUpperCase(),
                  paymentMethod: cartData?.paymentMethod?.name ?? '',
                  billing: cartData?.billing ?? false,
                  note: notes ?? '',
              },
        resolver: yupResolver(schema),
        reValidateMode: 'onChange',
        criteriaMode: 'firstError',
    })

    const formValue = form.watch()

    const onGoBack = () => {
        const valuesForm = form.getValues()
        const valuesSave = {...valuesForm, phoneOrigin}
        FastStore.setCacheItem(keyFastStore.changePickCartInfo, valuesSave)
        rootNavigation.current?.goBack()
    }

    useEffect(() => {
        return () => {
            if (
                !formValue.buyerName &&
                !formValue.deliveryPhoneNumber &&
                !formValue.deliveryAddress
            ) {
                FastStore.setCacheItem(keyFastStore.changePickCartInfo, {
                    ...formValue,
                    phoneOrigin,
                })
            }
        }
    }, [formValue])

    return (
        <SafeAreaView style={styles.container}>
            <Header
                title="Thông tin giỏ hàng"
                onPressGoBack={form.handleSubmit(onGoBack)}
                // icRight={<Text style={styles.saveButton}>Lưu</Text>}
                // onPressRight={form.handleSubmit(onSubmit)}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                >
                    <FormProvider {...form}>
                        <View style={styles.formContainer}>
                            <FastImage
                                source={{uri: cartData?.avatarImage?.url}}
                                style={styles.image}
                            />

                            <View>
                                <Text style={styles.label}>
                                    Người nhận
                                    <Text style={styles.required}>*</Text>
                                </Text>
                                <StyledInputForm
                                    name="buyerName"
                                    customPlaceHolder="Tên người nhận"
                                    keyboardType="default"
                                    maxLength={100}
                                />
                            </View>

                            <View>
                                <Text style={styles.label}>
                                    SĐT giao hàng
                                    <Text style={styles.required}>*</Text>
                                </Text>
                                <StyledInputForm
                                    name="deliveryPhoneNumber"
                                    customPlaceHolder="Nhập SĐT giao hàng"
                                    keyboardType="numeric"
                                    maxLength={
                                        formValue.deliveryPhoneNumber.startsWith(
                                            '+84',
                                        )
                                            ? 15
                                            : formValue.deliveryPhoneNumber.startsWith(
                                                  '0',
                                              )
                                            ? 10
                                            : 9
                                    }
                                    onChange={(e) => {
                                        const text = e.nativeEvent.text
                                        let numericText =
                                            text?.replace(/[^0-9]/g, '') || ''
                                        if (numericText.startsWith('84')) {
                                            numericText = numericText.slice(2)
                                        }

                                        // Nếu bắt đầu bằng '0', loại bỏ '0'
                                        if (numericText.startsWith('0')) {
                                            numericText = numericText.slice(1)
                                        }
                                        setPhoneOrigin(numericText)
                                    }}
                                    onBlur={() => {
                                        let numericText =
                                            formValue.deliveryPhoneNumber?.replace(
                                                /[^0-9]/g,
                                                '',
                                            ) || ''

                                        // Nếu bắt đầu bằng '84', loại bỏ '84'
                                        if (numericText.startsWith('84')) {
                                            numericText = numericText.slice(2)
                                        }

                                        // Nếu bắt đầu bằng '0', loại bỏ '0'
                                        if (numericText.startsWith('0')) {
                                            numericText = numericText.slice(1)
                                        }

                                        if (numericText.length < 9) {
                                            setPhoneOrigin(numericText)
                                        } else {
                                            const formatted =
                                                '+84 ' +
                                                numericText.replace(
                                                    /(\d{3})(\d{3})(\d{3})/,
                                                    '$1.$2.$3',
                                                )
                                            form.setValue(
                                                'deliveryPhoneNumber',
                                                formatted,
                                            )
                                        }
                                    }}
                                />
                            </View>

                            <View>
                                <Text style={styles.label}>
                                    Địa chỉ giao hàng
                                    <Text style={styles.required}>*</Text>
                                </Text>
                                <StyledInputForm
                                    name="deliveryAddress"
                                    customPlaceHolder="Nhập địa chỉ giao hàng"
                                    keyboardType="default"
                                    maxLength={500}
                                />
                            </View>

                            <View>
                                <Text style={styles.label}>
                                    Thời gian hết hạn phản hồi
                                </Text>
                                <StyledInputForm
                                    name="expirationDate"
                                    customPlaceHolder="Nhập thời gian hết hạn phản hồi"
                                    keyboardType="default"
                                    editable={false}
                                    maxLength={50}
                                    containerStyle={styles.disabled}
                                />
                            </View>

                            <View>
                                <Text style={styles.label}>
                                    Hình thức thanh toán
                                </Text>
                                <StyledInputForm
                                    name="paymentMethod"
                                    label="Loại giỏ hàng"
                                    containerStyle={styles.disabled}
                                    editable={false}
                                    customPlaceHolder="Hình thức thanh toán"
                                    keyboardType="default"
                                    maxLength={50}
                                />
                            </View>

                            <View style={styles.containerCheckbox}>
                                <Text style={styles.label}>Lấy hoá đơn</Text>
                                <BaseTouchable
                                    style={styles.checkbox}
                                    // disabled={!isSelected}
                                    onPress={() => {
                                        const current = form.watch('billing')
                                        form.setValue('billing', !current)
                                    }}
                                >
                                    <BaseIcon
                                        size={20}
                                        source={
                                            form.watch('billing')
                                                ? ic_checkbox
                                                : ic_un_checkbox
                                        }
                                    />
                                </BaseTouchable>
                            </View>

                            <View>
                                <Text style={styles.label}>Ghi chú</Text>
                                <StyledInputForm
                                    name="note"
                                    customPlaceHolder="Nhập ghi chú"
                                    keyboardType="default"
                                    maxLength={500}
                                    multiline
                                    numberOfLines={3}
                                    style={styles.textArea}
                                />
                            </View>
                        </View>
                    </FormProvider>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    keyboardView: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    formContainer: {
        padding: 16,
        gap: 24,
    },
    image: {
        width: 100,
        height: 100,
        alignSelf: 'center',
        borderRadius: 12,
    },
    textArea: {
        // minWidth: 250,
        // paddingHorizontal: 10,
        marginVertical: 40,
        minHeight: 100,
    },
    disabled: {
        backgroundColor: Colors.border2,
    },
    label: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    checkbox: {
        paddingTop: 0,
        marginTop: 1,
        minWidth: 24,
        minHeight: 34,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    containerCheckbox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    required: {
        color: Colors.red[500],
    },
})

export default memo(CustomCartInformation)
