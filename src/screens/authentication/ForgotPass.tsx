import {ic_user, ic_phone, ic_email, ic_back} from '@/assets'
import {Colors, rootNavigation, showToast} from '@/common'
import {Authentication} from '@/core'
import {KeyboardAvoidingView, Radio, ScrollView, Text} from 'native-base'
import React, {memo, useState} from 'react'
import {FormProvider, useForm} from 'react-hook-form'
import {View, StyleSheet, Platform, Keyboard, TextInput} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import {yupResolver} from '@hookform/resolvers/yup'
import * as yup from 'yup'
import yupValidate from '@/core/utils/yupValidate'
import StyledInputForm from '@/components/baseInput/StyledInputForm'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {StackActions} from '@react-navigation/native'
import {sendOTP} from './helper'

const ForgotPass = () => {
    const [keyboardHeight, setKeyboardHeight] = useState(0)
    const usernameRef = React.useRef<TextInput>(null)

    const yupSchema = yup.object().shape({
        username: yupValidate.username(),
    })

    const form = useForm({
        mode: 'onChange',
        defaultValues: {
            username: '',
        },
        resolver: yupResolver(yupSchema),
        reValidateMode: 'onChange',
        criteriaMode: 'firstError',
    })

    const {handleSubmit} = form

    const options = [
        // {index: '0', name: 'Xác thực bằng số điện thoại', icon: ic_phone},
        {index: '1', name: 'Xác thực bằng email', icon: ic_email},
    ]
    const [optionValue, setOptionValue] = useState(options[0].index)

    React.useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            (e) => {
                setKeyboardHeight(e.endCoordinates.height)
            },
        )
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardHeight(0)
            },
        )

        return () => {
            keyboardDidShowListener.remove()
            keyboardDidHideListener.remove()
        }
    }, [])

    const pressBack = () => {
        Authentication.gotoLogin()
    }

    const renderOption = (item, index) => {
        return (
            <Radio
                style={styles.viewItem}
                key={`option-${index}`}
                value={item.index}
                colorScheme="orange"
                _icon={{
                    color: Colors.white,
                }}
                _checked={{
                    backgroundColor: Colors.orange,
                    borderColor: Colors.orange,
                }}
            >
                <Text style={styles.radioText}>{item.name}</Text>
            </Radio>
        )
    }

    const onRadioChangeValue = (value) => {
        setOptionValue(value)
    }

    const onContinue = handleSubmit((data) => {
        sendOTP({
            accountName: data.username || '',
            isChosen: optionValue === '0' ? 'PHONE_NUMBER' : 'EMAIL',
        })
            .then((response) => {
                if (response.status == 'OK') {
                    console.log('Send OTP success', JSON.stringify(response))
                    if (rootNavigation.current) {
                        rootNavigation.current.dispatch(
                            StackActions.push('VerifyOTP', {
                                data: {
                                    ...(response.data || {}),
                                    accountName: data.username || '',
                                    isChosen:
                                        optionValue === '0'
                                            ? 'PHONE_NUMBER'
                                            : 'EMAIL',
                                },
                            }),
                        )
                    }
                }
            })
            .catch((error) => {
                console.log('Send OTP error', JSON.stringify(error))
                showToast({
                    status: 'error',
                    description: error.error_message || 'Đã có lỗi xảy ra',
                })
            })
    })

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
                keyboardVerticalOffset={-keyboardHeight}
            >
                <View style={styles.header}>
                    <BaseTouchable onPress={pressBack}>
                        <BaseIcon source={ic_back} size={24} />
                    </BaseTouchable>
                    <Text style={styles.headerTitle}>Quên mật khẩu</Text>
                    <View style={styles.headerSpacer} />
                </View>
                <ScrollView bounces={false} keyboardShouldPersistTaps="handled">
                    <View style={styles.viewContent}>
                        <FormProvider {...form}>
                            <StyledInputForm
                                name="username"
                                customPlaceHolder="Nhập tên đăng nhập"
                                keyboardType="default"
                                maxLength={32}
                                ref={usernameRef}
                                textContentType="oneTimeCode"
                                containerStyle={styles.inputUserName}
                                renderLeft={() => (
                                    <BaseIcon size={24} source={ic_user} />
                                )}
                            />
                            <Text style={styles.methodText}>
                                Chọn phương thức xác thực
                            </Text>
                            <Radio.Group
                                name="verificationMethod"
                                onChange={onRadioChangeValue}
                                value={optionValue}
                            >
                                {options.map(renderOption)}
                            </Radio.Group>

                            <BaseTouchable
                                style={styles.btnContinue}
                                onPress={onContinue}
                            >
                                <Text style={styles.txtContinue}>Tiếp tục</Text>
                            </BaseTouchable>
                        </FormProvider>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            <View style={styles.helpContainer}>
                <Text style={styles.helpText}>
                    Không thể lấy lại được bằng số điện thoại/email?
                </Text>
                <Text style={styles.helpText}>
                    Vui lòng liên hệ{' '}
                    <Text style={styles.phoneText}>028 6292 2245</Text> để được
                    hỗ trợ
                </Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        height: 56,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text3,
    },
    headerSpacer: {
        width: 24,
    },
    viewContent: {
        flex: 1,
        paddingHorizontal: 16,
    },
    inputUserName: {
        marginTop: 12,
    },
    methodText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 24,
        marginBottom: 12,
    },
    viewItem: {
        marginVertical: 8,
    },
    radioText: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text3,
        marginLeft: 8,
    },
    btnContinue: {
        height: 47,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.orange,
        marginTop: 28,
        borderRadius: 12,
    },
    txtContinue: {
        fontSize: 18,
        lineHeight: 27,
        fontWeight: '500',
        color: Colors.white,
    },
    helpContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    helpText: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        textAlign: 'center',
    },
    phoneText: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text3,
        textDecorationLine: 'underline',
    },
})

export default memo(ForgotPass)
