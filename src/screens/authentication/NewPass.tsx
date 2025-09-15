import {Colors, rootNavigation, showToast, Spacing} from '@/common'
import {BaseImage, InputOutline} from '@/components'
import {Authentication, useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {throttle} from 'lodash'
import {Button, Flex, Toast} from 'native-base'
import React, {FC, memo, useRef, useState} from 'react'
import {Alert, Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import StyledInputForm from '@/components/baseInput/StyledInputForm'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_eye, ic_hide_password, ic_password_dots, ic_user} from '@/assets'
import {FormProvider, useForm} from 'react-hook-form'
import {yupResolver} from '@hookform/resolvers/yup'
import * as yup from 'yup'
import yupValidate from '@/core/utils/yupValidate'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import Header from '../setting/components/Header'
import {useAnalytic} from '@/core/analytic'
import {callApiChangePasswordForgotpass} from '../setting/helpers'
import {getKey} from '@/common/utils/asyncStorage'
import {changePassword} from './helper'

const DEFAULT_FORM: any = {
    newPassword: '',
    confirmPassword: '',
}

const NewPass: FC<INavigatorProps> = (props) => {
    const {data} = props.route?.params || {}
    const oldPassword = useRef<string>('')
    const newPassword = useRef<string>('')
    const confirmPassword = useRef<string>('')
    const {t} = useTranslation()
    const [error, setError] = useState({
        errorNewPassword: undefined,
        errorConfirmNewPassword: undefined,
    })

    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const newPasswordRef = useRef(null)
    const confirmPasswordRef = useRef(null)

    const safeAreaInset = useSafeAreaInsets()
    const yupSchema = yup.object().shape({
        newPassword: yupValidate.newPassword(),
        confirmPassword: yupValidate.confirmPassword(),
    })
    const form = useForm({
        mode: 'onChange', // validate form onChange
        defaultValues: __DEV__
            ? DEFAULT_FORM
            : {
                  newPassword: '',
                  confirmPassword: '',
              },
        resolver: yupResolver(yupSchema),
        reValidateMode: 'onChange',
        criteriaMode: 'firstError', // first error from each field will be gathered.
    })
    const {
        formState: {isValid},
        handleSubmit,
    } = form

    const analytic = useAnalytic()

    const checkError = () => {
        let errorNewPassword = ''
        let errorConfirmNewPassword = ''
        let isError = false

        if (!newPassword.current) {
            isError = true
            errorNewPassword = t('required')
        }

        if (!confirmPassword.current) {
            isError = true
            errorConfirmNewPassword = t('required')
        }

        if (
            !isError &&
            oldPassword.current !== Authentication.getAuthn().password
        ) {
            isError = true
        }

        if (!isError && oldPassword.current === confirmPassword.current) {
            isError = true
            errorNewPassword = t('errorNewPasswordMustBeDifferent')
        }

        if (!isError && newPassword.current !== confirmPassword.current) {
            isError = true
            errorConfirmNewPassword = t('errorConfirmPasswordNotMatch')
        }

        setErrorMessage({
            errorNewPassword,
            errorConfirmNewPassword,
        })
        return isError
    }

    const onPressContinue = async ({newPassword, confirmPassword}) => {
        if (data) {
            changePassword({
                accountName: data.accountName,
                otpCode: data.otpCode,
                newPassword: newPassword,
            })
                .then((response) => {
                    console.log(
                        'Change password success',
                        JSON.stringify(response),
                    )
                    showToast({
                        status: 'success',
                        description: 'Thay đổi mật khẩu thành công',
                    })
                    Authentication.gotoLogin()
                })
                .catch((error) => {
                    showToast({
                        status: 'error',
                        description: error.message || 'Lỗi không xác định',
                    })
                })
        } else {
            showToast({
                status: 'error',
                description: 'Lỗi không xác định',
            })
        }

        // Authentication.gotoLogin()
        // showToast({title: 'Thay đổi mật khẩu thành công', status: 'success'})

        // TODO: api below + remove navigate above
        // callApiChangePassword(oldPassword, newPassword)
        //     .then(() => {
        //         Toast.show({
        //             title: t('successChangePassword'),
        //         })
        //         Authentication.logout()
        //         Authentication.gotoLogin()
        //     })
        //     // .catch(({error_message}) => Alert.alert('', error_message))
        //     .catch(({error_message}) => {
        //         showToast({
        //             status: 'error',
        //             description: error_message || 'Lỗi không xác định',
        //         })
        //     })
        // const oldPassword = (await getKey('PASSWORD_AUTO')) || ''
        // if (oldPassword) {
        //     analytic.logEventChangePassword(() => {
        //         callApiChangePasswordForgotpass(oldPassword, newPassword)
        //             .then(() => {
        //                 Toast.show({
        //                     title: t('successChangePassword'),
        //                 })
        //                 Authentication.logout()
        //                 Authentication.gotoLogin()
        //             })
        //             // .catch(({error_message}) => Alert.alert('', error_message))
        //             .catch(({error_message}) => {
        //                 showToast({
        //                     status: 'error',
        //                     description: error_message || 'Lỗi không xác định',
        //                 })
        //             })
        //     })
        // } else {
        //     showToast({
        //         status: 'error',
        //         description: 'Lỗi không xác định',
        //     })
        // }
    }

    const setErrorMessage = (errorMessage: any) => {
        setError((prev) => {
            return {...prev, ...errorMessage}
        })
    }

    const setErrorMessageThrottle = throttle(setErrorMessage, 1000, {
        leading: false,
        trailing: true,
    })

    const onChangeTextOldPassword = (text: string) => {
        oldPassword.current = text
        setErrorMessageThrottle({errorOldPassword: undefined})
    }

    const onChangeTextNewPassword = (text: string) => {
        newPassword.current = text
        setErrorMessageThrottle({errorNewPassword: undefined})
    }

    const onChangeTextConfirmNewPassword = (text: string) => {
        confirmPassword.current = text
        setErrorMessageThrottle({errorConfirmNewPassword: undefined})
    }

    return (
        <Flex style={styles.container}>
            <FormProvider {...form}>
                <Header
                    title="Tạo mật khẩu mới"
                    onPressGoBack={() => {
                        Authentication.gotoLogin()
                    }}
                />
                <ScrollView
                    style={styles.contain}
                    contentContainerStyle={styles.scrollViewContent}
                >
                    <Text style={styles.inputTopLabel}>Mật khẩu mới</Text>
                    <StyledInputForm
                        ref={newPasswordRef}
                        name="newPassword"
                        customPlaceHolder="Nhập mật khẩu mới"
                        keyboardType="default"
                        maxLength={20}
                        onSubmitEditing={() =>
                            confirmPasswordRef.current?.focus()
                        }
                        containerStyle={styles.input}
                        secureTextEntry={!showNewPassword}
                        renderLeft={() => (
                            <BaseIcon size={20} source={ic_password_dots} />
                        )}
                        renderRight={() => (
                            <BaseTouchable
                                onPress={() =>
                                    // setShowPassword(!showPassword)
                                    setShowNewPassword(!showNewPassword)
                                }
                            >
                                <BaseIcon
                                    size={24}
                                    source={
                                        !showNewPassword
                                            ? ic_eye
                                            : ic_hide_password
                                    }
                                />
                            </BaseTouchable>
                        )}
                    />
                    <View style={{height: 12}} />
                    <Text style={styles.inputTopLabel}>
                        Xác nhận mật khẩu mới
                    </Text>
                    <StyledInputForm
                        ref={confirmPasswordRef}
                        name="confirmPassword"
                        customPlaceHolder="Nhập lại mật khẩu mới"
                        keyboardType="default"
                        returnKeyType="go"
                        maxLength={20}
                        onSubmitEditing={() =>
                            // newPasswordRef.current?.focus()
                            {
                                Keyboard.dismiss()
                            }
                        }
                        secureTextEntry={!showConfirmPassword}
                        containerStyle={styles.input}
                        renderLeft={() => (
                            <BaseIcon size={20} source={ic_password_dots} />
                        )}
                        renderRight={() => (
                            <BaseTouchable
                                onPress={() =>
                                    // setShowPassword(!showPassword)
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            >
                                <BaseIcon
                                    size={24}
                                    source={
                                        !showConfirmPassword
                                            ? ic_eye
                                            : ic_hide_password
                                    }
                                />
                            </BaseTouchable>
                        )}
                    />
                    <View style={{height: 20}} />
                    {/* <Text style={{fontSize: 16, fontWeight: '600', color: Colors.text3}}>Lưu ý</Text>
                    <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text3, marginTop: 4}}>
                        {`• Độ dài mật khẩu từ 8 - 20 ký tự\n• Chứa ít nhất 01 ký tự số, ký tự viết thường, ký tự viết hoa, ký hiệu đặc biệt bao gồm @#$%`}
                    </Text> */}
                    <Button
                        onPress={handleSubmit(onPressContinue)}
                        style={[styles.confirmButton]}
                    >
                        <Text style={styles.confirmText}>Tiếp tục</Text>
                    </Button>
                </ScrollView>
            </FormProvider>
        </Flex>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // alignItems: 'center',
        // padding: Spacing[5],
    },
    contain: {flex: 1, width: '100%'},
    scrollViewContent: {
        paddingTop: 34,
        paddingBottom: 34,
        paddingHorizontal: 12,
    },
    input: {
        marginTop: 12,
        borderRadius: 12,
        height: 46,
    },
    inputTopLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    confirmButton: {
        // marginHorizontal: 12,
        height: 47,
        borderRadius: 12,
        backgroundColor: Colors.orange,
    },
    confirmText: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.white,
    },
})

export default memo(NewPass)
