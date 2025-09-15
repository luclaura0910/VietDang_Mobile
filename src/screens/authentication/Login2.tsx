import {imgBgLogin} from '@/assets'
import {Radius, Spacing, showPopup} from '@/common'
import {AlertPopup, InputOutline, SecurityInput, VersionApp} from '@/components'
import {Authentication, useTranslation} from '@/core'
import {selectPersist, setPersist} from '@/ducks'
import {
    Button,
    Checkbox,
    KeyboardAvoidingView,
    ScrollView,
    Text,
} from 'native-base'
import React, {memo, useRef} from 'react'
import {Controller, useForm} from 'react-hook-form'
import {View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {useDispatch, useSelector} from 'react-redux'
import {styles} from './styles'

const Login = () => {
    const {userName, password, isRememberMe} = useSelector(selectPersist)
    const isRemember = useRef<boolean>(isRememberMe)
    const {t} = useTranslation()
    const dispatch = useDispatch()

    const {
        control,
        handleSubmit,
        formState: {errors},
    } = useForm({
        defaultValues: {
            userName: userName || '',
            password: password || '',
        },
    })

    const onPressLogin = ({userName, password}) => {
        Authentication.login(userName, password, isRemember.current)
            .then((dataAuthn) => {
                Authentication.saveUserData(dataAuthn)
                const {isFirstLogin} = dataAuthn || {}
                if (isFirstLogin) return Authentication.gotoResetPassword()
                Authentication.gotoMainScreen()
                savePassToStore()
            })
            .catch(({error_message}) => showError(error_message))
    }

    const savePassToStore = () => {
        isRemember.current ? saveDataUser() : deleteSaveUserName()
    }

    const showError = (errorMessage) => {
        showPopup({
            renderContent: AlertPopup,
            content: errorMessage,
        })
    }

    const saveDataUser = () => {
        dispatch(setPersist(Authentication.getAuthn()))
    }

    const deleteSaveUserName = () => {
        dispatch(setPersist({}))
    }

    const onChangeRemember = (remember) => {
        isRemember.current = remember
    }

    return (
        <>
            <ScrollView bounces={false}>
                <KeyboardAvoidingView>
                    <FastImage source={imgBgLogin} style={styles.bgLogin} />
                    <View style={styles.viewContent}>
                        <Controller
                            control={control}
                            rules={{required: true}}
                            render={({field: {onChange, value}}) => (
                                <InputOutline
                                    autoCapitalize="none"
                                    onChangeText={onChange}
                                    value={value}
                                    error={
                                        errors.userName
                                            ? t('userNameNotEmpty')
                                            : undefined
                                    }
                                    placeholder={t('account')}
                                />
                            )}
                            name="userName"
                        />

                        <Controller
                            control={control}
                            rules={{required: true}}
                            render={({field: {onChange, value}}) => (
                                <SecurityInput
                                    onChangeText={onChange}
                                    value={value}
                                    placeholder={t('password')}
                                    error={
                                        errors.password
                                            ? t('passwordNotEmpty')
                                            : undefined
                                    }
                                    style={styles.inputPass}
                                />
                            )}
                            name="password"
                        />

                        <Button
                            onPress={handleSubmit(onPressLogin)}
                            borderRadius={Radius['3xl']}
                            style={{marginVertical: Spacing[5]}}
                        >
                            <Text style={styles.buttonText}>{t('login')}</Text>
                        </Button>
                        <Checkbox
                            value=""
                            style={styles.checkBox}
                            defaultIsChecked={isRemember.current}
                            onChange={onChangeRemember}
                        >
                            <Text>{t('saveAccount')}</Text>
                        </Checkbox>
                        <Text
                            italic
                            color={'blue.500'}
                            style={{marginVertical: Spacing[5]}}
                        >
                            {t('forgotPassword')}
                        </Text>
                    </View>
                </KeyboardAvoidingView>
            </ScrollView>
            <View style={styles.viewAppVersion}>
                <VersionApp />
            </View>
        </>
    )
}

export default memo(Login)
