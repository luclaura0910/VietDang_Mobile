import {ic_back} from '@/assets'
import {Colors, rootNavigation, showToast} from '@/common'
import {KeyboardAvoidingView, ScrollView, Text} from 'native-base'
import React, {memo, useState, useEffect, useRef, FC} from 'react'
import {View, StyleSheet, Platform, Keyboard, Image} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {OtpInput} from 'react-native-otp-entry'
import {StackActions} from '@react-navigation/native'
import {INavigatorProps} from '@/types'
import {sendOTP, verifyOTP} from './helper'
import {Authentication} from '@/core/authentication'
import {useAnalytic} from '@/core/analytic'
import {setKey} from '@/common/utils/asyncStorage'

const VerifyOTP: FC<INavigatorProps> = (props) => {
    const [resendCountdown, setResendCountdown] = useState<number>(60)
    const [keyboardHeight, setKeyboardHeight] = useState(0)
    const [keyboardVisible, setKeyboardVisible] = useState(false)
    const countdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const {data} = props.route?.params || {}
    const [optionValue, setOptionValue] = useState(
        data.phoneNumber ? 'phone' : 'email',
    )
    const analytic = useAnalytic()
    useEffect(() => {
        // Start countdown timer
        if (resendCountdown > 0) {
            countdownTimerRef.current = setTimeout(() => {
                setResendCountdown((prev) => prev - 1)
            }, 1000)
        }

        return () => {
            if (countdownTimerRef.current) {
                clearTimeout(countdownTimerRef.current)
            }
        }
    }, [resendCountdown])

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            (e) => {
                setKeyboardVisible(true)
                setKeyboardHeight(e.endCoordinates.height)
            },
        )
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false)
                setKeyboardHeight(0)
            },
        )

        return () => {
            keyboardDidShowListener.remove()
            keyboardDidHideListener.remove()
        }
    }, [])

    const pressBack = () => {
        rootNavigation.current?.goBack()
    }
    const savePasswordAuto = async (password: string) => {
        await setKey('PASSWORD_AUTO', password)
    }

    const otpFilled = (_code: string) => {
        verifyOTP({
            otpCode: _code,
            accountName: data.accountName,
            isChosen: data.isChosen,
        })
            .then((response) => {
                console.log('Verify OTP success', JSON.stringify(response))
                if (
                    response.data.status == 'OK' &&
                    response.data.data.errorMessage == null
                ) {
                    console.log('Verify OTP success', JSON.stringify(response))
                    rootNavigation.current?.dispatch?.(
                        StackActions.push('NewPass', {
                            data: {
                                accountName: data.accountName,
                                otpCode: _code,
                            },
                        }),
                    )
                    // Authentication.login(
                    //     data.accountName,
                    //     response.data.data.password,
                    //     false,
                    // )
                    //     .then((dataAuthn) => {
                    // savePasswordAuto(response.data.data.password)
                    // Authentication.saveUserData(dataAuthn)
                    // analytic.logEventLogin()
                    // Authentication.gotoChangePassword()
                    // })
                    // .catch(({error_message}) => showError(error_message))
                } else {
                    showToast({
                        status: 'error',
                        description:
                            response.data.data.errorMessage ||
                            'Đã có lỗi xảy ra vui lòng thử lại',
                    })
                }
            })
            .catch((error) => {
                showToast({
                    status: 'error',
                    description:
                        error.message || 'Đã có lỗi xảy ra vui lòng thử lại',
                })
            })
        // rootNavigation.current?.dispatch?.(StackActions.push('NewPass'))
    }

    const handleResendOTP = () => {
        if (resendCountdown === 0) {
            sendOTP({
                accountName: data.accountName || '',
                isChosen: 'EMAIL',
            })
                .then((response) => {
                    setResendCountdown(60)
                })
                .catch((error) => {
                    showToast({
                        status: 'error',
                        description: error.message || 'Đã có lỗi xảy ra',
                    })
                })
        }
    }

    const secureText = (txt) => {
        if (txt.length <= 6) return txt.replace(/./g, '*')
        return (
            txt.slice(0, 3) +
            txt.slice(3, -3).replace(/./g, '*') +
            txt.slice(-3)
        )
    }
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
                    <Text style={styles.headerTitle}>Xác thực OTP</Text>
                    <View style={styles.headerSpacer} />
                </View>
                <ScrollView bounces={false} keyboardShouldPersistTaps="handled">
                    <View style={styles.viewContent}>
                        <Text style={styles.otpInfoText}>
                            Nhập mã OTP được gửi đến{' '}
                            <Text>
                                {optionValue === 'phone'
                                    ? 'số điện thoại '
                                    : 'email '}
                            </Text>
                            <Text style={styles.phoneText}>
                                {secureText(data.phoneNumber || data.email)}
                            </Text>
                        </Text>

                        <View style={styles.otpInputContainer}>
                            <OtpInput
                                numberOfDigits={6}
                                autoFocus
                                focusColor={Colors.orange}
                                onFilled={otpFilled}
                                type="numeric"
                                theme={{
                                    containerStyle: {
                                        width: '100%',
                                        justifyContent: 'space-between',
                                    },
                                    pinCodeContainerStyle: {
                                        borderWidth: 1,
                                        borderColor: '#E8E8E8',
                                        borderRadius: 8,
                                        backgroundColor:
                                            Colors.backgroundColor2,
                                        width: 48,
                                        height: 48,
                                    },
                                    focusStickStyle: {
                                        backgroundColor: Colors.text3,
                                        height: 2,
                                    },
                                    pinCodeTextStyle: {
                                        fontSize: 20,
                                        fontWeight: '500',
                                        color: Colors.text3,
                                    },
                                }}
                            />
                        </View>

                        <BaseTouchable
                            onPress={handleResendOTP}
                            style={styles.resendContainer}
                            disabled={resendCountdown !== 0}
                        >
                            <Text style={styles.resendText}>
                                {`Gửi lại OTP ${
                                    resendCountdown == 0
                                        ? ''
                                        : ` sau ${resendCountdown}s`
                                }`}
                            </Text>
                        </BaseTouchable>

                        {/* <BaseTouchable
                            onPress={() =>
                                // setOptionValue(
                                //     optionValue === 'phone' ? 'email' : 'phone',
                                // )
                                pressBack()
                            }
                        >
                            <Text style={styles.switchMethodText}>
                                {`Đổi phương thức xác thực bằng ${
                                    optionValue === 'phone'
                                        ? 'email'
                                        : 'số điện thoại'
                                }`}
                            </Text>
                        </BaseTouchable> */}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
        paddingTop: 12,
    },
    otpInfoText: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text2,
        textAlign: 'center',
        marginBottom: 24,
    },
    phoneText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text3,
    },
    otpInputContainer: {
        marginVertical: 16,
        alignItems: 'center',
    },
    resendContainer: {
        marginTop: 16,
        marginBottom: 8,
        alignItems: 'center',
    },
    resendText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
        textAlign: 'center',
    },
    switchMethodText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.orange,
        textAlign: 'center',
        marginTop: 8,
    },
    keyboardView: {
        width: '100%',
        backgroundColor: '#B2B2B2',
    },
    fromMessagesContainer: {
        backgroundColor: '#B2B2B2',
        paddingVertical: 8,
        alignItems: 'center',
    },
    fromMessagesText: {
        fontSize: 12,
        color: '#000',
        opacity: 0.6,
    },
    messageCodeText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
    },
    keyboardImage: {
        width: '100%',
        height: 220,
    },
})

export default memo(VerifyOTP)
function showError(error_message: any): any {
    throw new Error('Function not implemented.')
}
