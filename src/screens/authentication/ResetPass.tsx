import {imgBgLogin} from '@/assets'
import {FontSizes, Radius, Spacing, showPopup, showToast} from '@/common'
import {AlertPopup, SecurityInput, VersionApp} from '@/components'
import {Authentication, useTranslation} from '@/core'
import {selectPersist, setPersist} from '@/ducks'
import {Button, KeyboardAvoidingView, ScrollView, Text} from 'native-base'
import React, {memo} from 'react'
import {Controller, useForm} from 'react-hook-form'
import {View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {useDispatch, useSelector} from 'react-redux'
import {
    callApiChangePassword,
    callApiChangePasswordForgotpass,
} from '../setting/helpers'
import {styles} from './styles'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'

const ResetPass = () => {
    const {isSaveAccount} = useSelector(selectPersist)
    const {t} = useTranslation()

    const dispatch = useDispatch()
    const {
        control,
        watch,
        handleSubmit,
        formState: {errors},
    } = useForm({
        defaultValues: {
            oldPass: '',
            newPass: '',
            confirmPass: '',
        },
    })

    const onPressSave = ({oldPass, newPass}) => {
        callApiChangePasswordForgotpass(oldPass, newPass)
            .then(changeSuccess)
            .catch(changeError)
    }

    const changeError = ({error_message}) => {
        showPopup({
            renderContent: AlertPopup,
            content: error_message || t('errorChangePassword'),
        })
    }

    const changeSuccess = () => {
        showToast({
            description: t('successChangePassword'),
            status: 'success',
        })
        if (isSaveAccount) {
            dispatch(setPersist({passwordStore: watch('newPass')}))
        }
        Authentication.logout()
        Authentication.gotoLogin()
    }

    const validateOldPass = (value) => {
        return Authentication.getAuthn()?.password !== value
            ? t('errorOldPasswordIsWrong')
            : undefined
    }

    const validateNewPass = (value) => {
        return watch('oldPass') === value
            ? t('errorNewPasswordMustBeDifferent')
            : undefined
    }

    const validateConfirmNewPass = (val) => {
        return watch('newPass') !== val
            ? t('errorConfirmPasswordNotMatch')
            : undefined
    }

    return (
        <View style={styles.container}>
            <ScrollView bounces={false}>
                <KeyboardAvoidingView>
                    <FastImage source={imgBgLogin} style={styles.bgLogin} />
                    <View style={styles.viewContent}>
                        <Text
                            fontSize={FontSizes['2xl']}
                            style={styles.titleCardView}
                        >
                            {t('changePasswordFirstTime')}
                        </Text>
                        <Controller
                            name="oldPass"
                            control={control}
                            rules={{
                                required: t('required'),
                                validate: validateOldPass,
                            }}
                            render={({field: {onChange, value}}) => (
                                <SecurityInput
                                    autoCapitalize="none"
                                    onChangeText={onChange}
                                    value={value}
                                    error={errors.oldPass?.message}
                                    style={styles.inputPass}
                                    placeholder={t('setting.oldPassword')}
                                />
                            )}
                        />

                        <Controller
                            name="newPass"
                            control={control}
                            rules={{
                                required: t('required'),
                                validate: validateNewPass,
                            }}
                            render={({field: {onChange, value}}) => (
                                <SecurityInput
                                    onChangeText={onChange}
                                    value={value}
                                    error={errors.newPass?.message}
                                    style={styles.inputPass}
                                    placeholder={t('setting.newPassword')}
                                />
                            )}
                        />

                        <Controller
                            name="confirmPass"
                            control={control}
                            rules={{
                                required: t('required'),
                                validate: validateConfirmNewPass,
                            }}
                            render={({field: {onChange, value}}) => (
                                <SecurityInput
                                    onChangeText={onChange}
                                    value={value}
                                    error={errors.confirmPass?.message}
                                    style={styles.inputPass}
                                    placeholder={t('setting.confirmPassword')}
                                />
                            )}
                        />

                        <Button
                            onPress={handleSubmit(onPressSave)}
                            borderRadius={Radius['3xl']}
                            style={{marginVertical: Spacing[5]}}
                        >
                            <Text style={styles.buttonText}>
                                {t('saveNewPass')}
                            </Text>
                        </Button>
                    </View>
                </KeyboardAvoidingView>
            </ScrollView>
            {/* <View style={styles.viewAppVersion}>
                <VersionApp />
            </View> */}
        </View>
    )
}

export default memo(ResetPass)
