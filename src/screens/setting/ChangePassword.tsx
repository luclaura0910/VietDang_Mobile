import {Colors, rootNavigation, showToast, Spacing} from '@/common'
import {InputOutline} from '@/components'
import {Authentication, useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {throttle} from 'lodash'
import {Button, Flex, Toast} from 'native-base'
import React, {FC, memo, useRef, useState} from 'react'
import {Alert, Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native'
import {callApiChangePassword} from './helpers'
import Header from './components/Header'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import StyledInputForm from '@/components/baseInput/StyledInputForm'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_eye, ic_hide_password, ic_user} from '@/assets'
import {FormProvider, useForm} from 'react-hook-form'
import {yupResolver} from '@hookform/resolvers/yup'
import * as yup from 'yup'
import yupValidate from '@/core/utils/yupValidate'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {useAnalytic} from '@/core/analytic'

const DEFAULT_FORM: any = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
}

const ChangePassword: FC<INavigatorProps> = () => {
    const oldPassword = useRef<string>('')
    const newPassword = useRef<string>('')
    const confirmPassword = useRef<string>('')
    const {t} = useTranslation()
    const [error, setError] = useState({
        errorOldPassword: undefined,
        errorNewPassword: undefined,
        errorConfirmNewPassword: undefined,
    })

    const [showOldPassword, setShowOldPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const newPasswordRef = useRef(null)
    const confirmPasswordRef = useRef(null)

    const safeAreaInset = useSafeAreaInsets()
    const yupSchema = yup.object().shape({
        oldPassword: yupValidate.password(),
        newPassword: yupValidate.newPassword(),
        confirmPassword: yupValidate.confirmPassword(),
    })
    const analytic = useAnalytic()
    const form = useForm({
        mode: 'onChange', // validate form onChange
        defaultValues: __DEV__
            ? DEFAULT_FORM
            : {
                  oldPassword: '',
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

    const checkError = () => {
        let errorOldPassword = ''
        let errorNewPassword = ''
        let errorConfirmNewPassword = ''
        let isError = false

        if (!oldPassword.current) {
            isError = true
            errorOldPassword = t('required')
        }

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
            errorOldPassword = t('errorOldPasswordIsWrong')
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
            errorOldPassword,
            errorNewPassword,
            errorConfirmNewPassword,
        })
        return isError
    }

    const onPressContinue = ({oldPassword, newPassword, confirmPassword}) => {
        analytic.logEventChangePassword(() => {
            callApiChangePassword(oldPassword, newPassword)
                .then(() => {
                    Toast.show({
                        title: t('successChangePassword'),
                    })
                    Authentication.logout()
                    Authentication.gotoLogin()
                })
                // .catch(({error_message}) => Alert.alert('', error_message))
                .catch(({error_message}) => {
                    showToast({
                        status: 'error',
                        description: error_message || 'Lỗi không xác định',
                    })
                })
        })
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
                    title="Đổi mật khẩu"
                    onPressGoBack={() => rootNavigation.current?.goBack?.()}
                />
                <ScrollView
                    style={styles.contain}
                    contentContainerStyle={styles.scrollViewContent}
                >
                    <Text style={styles.inputTopLabel}>Mật khẩu hiện tại</Text>
                    {/* <InputOutline
                        autoCapitalize="none"
                        error={error.errorOldPassword}
                        onChangeText={onChangeTextOldPassword}
                        placeholder={'Nhập mật khẩu hiện tại'}
                        style={styles.input}
                        fontSize={14}
                        fontWeight={'400'}
                        secureTextEntry={true}
                    /> */}
                    <StyledInputForm
                        name="oldPassword"
                        customPlaceHolder="Nhập mật khẩu hiện tại"
                        keyboardType="default"
                        maxLength={20}
                        onSubmitEditing={() => newPasswordRef.current?.focus()}
                        containerStyle={styles.input}
                        secureTextEntry={!showOldPassword}
                        renderRight={() => (
                            <BaseTouchable
                                onPress={() =>
                                    // setShowPassword(!showPassword)
                                    setShowOldPassword(!showOldPassword)
                                }
                            >
                                <BaseIcon
                                    size={24}
                                    source={
                                        showOldPassword
                                            ? ic_eye
                                            : ic_hide_password
                                    }
                                />
                            </BaseTouchable>
                        )}
                    />
                    <View style={{height: 12}} />
                    <Text style={styles.inputTopLabel}>Mật khẩu mới</Text>
                    {/* <InputOutline
                        autoCapitalize="none"
                        error={error.errorNewPassword}
                        onChangeText={onChangeTextNewPassword}
                        placeholder={'Nhập mật khẩu mới'}
                        style={styles.input}
                        fontSize={14}
                        fontWeight={'400'}
                        secureTextEntry={true}
                    /> */}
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
                                        showNewPassword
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
                    {/* <InputOutline
                        autoCapitalize="none"
                        error={error.errorConfirmNewPassword}
                        onChangeText={onChangeTextConfirmNewPassword}
                        placeholder={'Nhập lại mật khẩu mới'}
                        style={styles.input}
                        fontSize={14}
                        fontWeight={'400'}
                        secureTextEntry={true}
                    /> */}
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
                                        showConfirmPassword
                                            ? ic_eye
                                            : ic_hide_password
                                    }
                                />
                            </BaseTouchable>
                        )}
                    />
                    <View style={{height: 20}} />
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '600',
                            color: Colors.text3,
                        }}
                    >
                        Lưu ý
                    </Text>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginTop: 4,
                        }}
                    >
                        {`• Độ dài mật khẩu từ 8 - 20 ký tự\n• Chứa ít nhất 01 ký tự số, ký tự viết thường, ký tự viết hoa, ký hiệu đặc biệt bao gồm @#$%`}
                    </Text>
                </ScrollView>
                <Button
                    onPress={handleSubmit(onPressContinue)}
                    // textDecoration={}
                    // width={'full'}
                    style={[
                        styles.confirmButton,
                        {marginBottom: safeAreaInset.bottom + 12},
                    ]}
                >
                    {/* {t('continue')} */}
                    <Text style={styles.confirmText}>
                        Xác nhận đổi mật khẩu
                    </Text>
                </Button>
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
        marginHorizontal: 12,
        height: 47,
        borderRadius: 12,
    },
    confirmText: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.white,
    },
})

export default memo(ChangePassword)
