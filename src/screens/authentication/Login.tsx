import {
    ic_checkbox,
    ic_eye,
    ic_hide_password,
    ic_password,
    ic_un_checkbox,
    ic_user,
    logoVD,
} from '@/assets'
import {Colors, rootNavigation, showBottomPopup, showToast} from '@/common'
import {AlertPopup, BaseImage} from '@/components'
import StyledInputForm from '@/components/baseInput/StyledInputForm'
import yupValidate from '@/core/utils/yupValidate'
import {
    KeyboardAvoidingView,
    ScrollView,
    View,
    Text,
    Actionsheet,
} from 'native-base'
import React, {memo, useEffect, useRef, useState, useCallback} from 'react'
import {FormProvider, useForm} from 'react-hook-form'
import {
    SafeAreaView,
    StyleSheet,
    Platform,
    Keyboard,
    TextInput,
    Alert,
    TouchableOpacity,
    Dimensions,
    Linking,
} from 'react-native'
import {yupResolver} from '@hookform/resolvers/yup'
import * as yup from 'yup'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Authentication, useNavigator} from '@/core'
import {useDispatch, useSelector} from 'react-redux'
import {selectPersist, setPersist} from '@/ducks'
import {showPopup} from '@/common'
import {getKey, setKey} from '@/common/utils/asyncStorage'
import ForgotPass from './ForgotPass'
import {useAnalytic} from '@/core/analytic'
import {StackActions} from '@react-navigation/native'
import BitrixFormScreen from './BitrixFormScreen'
import {buildVersion} from '../../../appVersion.json'
const {height, width} = Dimensions.get('window')

const Login = () => {
    const passwordRef = useRef<TextInput>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [savePassword, setSavePassword] = useState(false)
    const [keyboardHeight, setKeyboardHeight] = useState(0)
    const dispatch = useDispatch()
    const {userName, password, isRememberMe} = useSelector(selectPersist)
    const isRemember = useRef<boolean>(isRememberMe)
    const yupSchema = yup.object().shape({
        username: yupValidate.username(),
        password: yupValidate.password(),
    })
    const analytic = useAnalytic()
    const form = useForm({
        mode: 'onChange',
        defaultValues: {
            username: userName || '',
            password: password || '',
        },
        resolver: yupResolver(yupSchema),
        reValidateMode: 'onChange',
        criteriaMode: 'firstError',
    })
    const {
        formState: {isValid},
        handleSubmit,
        setValue,
    } = form

    const updateDefaultValues = useCallback(async () => {
        const usernameStore = await getKey('USERNAME')
        const passwordStore = await getKey('PASSWORD')
        setValue('username', usernameStore || '')
        setValue('password', passwordStore || '')
    }, [setValue])

    useEffect(() => {
        updateDefaultValues()
    }, [updateDefaultValues])

    useEffect(() => {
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

    const navigateForgotPassword = useCallback(() => {
        Authentication.gotoForgotPassword()
        // Alert.alert('Cảnh báo', 'Vui lòng liên hệ Việt Đăng để được hổ trợ')
        // showForgotAlert()
    }, [])

    const navigateRegister = useCallback(() => {
        // TODO: Implement register navigation
    }, [])

    const showError = useCallback((errorMessage) => {
        showPopup({
            renderContent: AlertPopup,
            content: errorMessage,
        })
    }, [])

    const showForgotAlert = useCallback(() => {
        showBottomPopup({
            propsContent: {style: styles.backgroundBottom},
            renderContent: () => (
                <View style={{alignItems: 'center'}}>
                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: '600',
                            color: Colors.text3,
                        }}
                    >
                        Cảnh báo
                    </Text>
                    <Text
                        style={[
                            {
                                fontSize: 14,
                                fontWeight: '500',
                                color: Colors.text3,
                            },
                            {marginVertical: 30},
                        ]}
                    >
                        Vui lòng liên hệ Việt Đăng để được hổ trợ
                    </Text>
                </View>
            ),
        })
    }, [])

    const onPressLogin = useCallback(
        ({username, password}) => {
            Authentication.login(username, password, isRemember.current)
                .then((dataAuthn) => {
                    Authentication.saveUserData(dataAuthn)
                    const {isFirstLogin} = dataAuthn || {}
                    analytic.logEventLogin()
                    if (isFirstLogin) return Authentication.gotoResetPassword()
                    Authentication.gotoMainScreen()

                    savePassToStore(username, password)
                })
                .catch(({error_message}) => showError(error_message))
        },
        [showError],
    )

    const saveDataUser = useCallback(() => {
        dispatch(setPersist(Authentication.getAuthn()))
    }, [dispatch])

    const deleteSaveUserName = useCallback(() => {
        dispatch(setPersist({}))
    }, [dispatch])

    const savePassToStore = useCallback(
        async (username, password) => {
            saveDataUser()
            if (isRemember.current) {
                await setKey('USERNAME', username)
                await setKey('PASSWORD', password)
                return
            }
            deleteSaveUserName()
            await setKey('USERNAME', '')
            await setKey('PASSWORD', '')
        },
        [saveDataUser, deleteSaveUserName],
    )

    useEffect(() => {
        isRemember.current = savePassword
    }, [savePassword])

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
                keyboardVerticalOffset={-keyboardHeight}
            >
                <ScrollView bounces={false} keyboardShouldPersistTaps="handled">
                    <View style={styles.viewContent}>
                        <BaseImage source={logoVD} style={styles.imgLogoVD} />
                        <Text style={styles.txtTitle}>Xin chào</Text>
                        <Text style={styles.txtSubTitle}>
                            Chào mừng bạn đến với Viet Dang
                        </Text>
                        <FormProvider {...form}>
                            <StyledInputForm
                                name="username"
                                customPlaceHolder="Nhập tên tài khoản"
                                keyboardType="default"
                                maxLength={32}
                                onSubmitEditing={() =>
                                    passwordRef.current?.focus()
                                }
                                textContentType="username"
                                autoComplete="username"
                                containerStyle={styles.inputUserName}
                                renderLeft={() => (
                                    <BaseIcon size={24} source={ic_user} />
                                )}
                            />
                            <StyledInputForm
                                name="password"
                                customPlaceHolder="Nhập mật khẩu"
                                ref={passwordRef}
                                secureTextEntry={!showPassword}
                                returnKeyType="done"
                                maxLength={20}
                                containerStyle={styles.inputPassword}
                                textContentType="password"
                                autoComplete="password"
                                renderLeft={() => (
                                    <BaseIcon size={24} source={ic_password} />
                                )}
                                renderRight={() => (
                                    <BaseTouchable
                                        onPress={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        <BaseIcon
                                            size={24}
                                            source={
                                                showPassword
                                                    ? ic_eye
                                                    : ic_hide_password
                                            }
                                        />
                                    </BaseTouchable>
                                )}
                            />
                            <View style={styles.savePassword}>
                                <BaseTouchable
                                    customStyle={styles.savePasswordLeft}
                                    onPress={() =>
                                        setSavePassword(!savePassword)
                                    }
                                >
                                    <BaseIcon
                                        size={24}
                                        source={
                                            savePassword
                                                ? ic_checkbox
                                                : ic_un_checkbox
                                        }
                                    />
                                    <Text style={styles.txtSavePassword}>
                                        Lưu mật khẩu
                                    </Text>
                                </BaseTouchable>
                                <BaseTouchable onPress={navigateForgotPassword}>
                                    <Text style={styles.txtForgotPassword}>
                                        Quên mật khẩu
                                    </Text>
                                </BaseTouchable>
                            </View>
                            <BaseTouchable
                                style={styles.btnLogin}
                                onPress={handleSubmit(onPressLogin)}
                            >
                                <Text style={styles.txtLogin}>Đăng nhập</Text>
                            </BaseTouchable>
                            <Text style={styles.txtQuestion}>
                                Chưa có tài khoản?{' '}
                                <TouchableOpacity
                                    onPress={() => {
                                        // showBottomPopup({
                                        //     propsContent: {
                                        //         style: {
                                        //             height: height - 200,
                                        //             width: width,
                                        //         },
                                        //     },
                                        //     renderContent: () => {
                                        //         return <BitrixFormScreen />
                                        //     },
                                        // })
                                        Linking.openURL(
                                            'https://b24-gsgdsv.bitrix24.site/crm_form_ra3ay/',
                                        )
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.txtRegister,
                                            {marginTop: 4, fontSize: 12},
                                        ]}
                                    >
                                        Đăng ký ngay
                                    </Text>
                                </TouchableOpacity>
                            </Text>
                            <Text style={styles.txtDescription}>
                                {'Hoặc liên hệ '}
                                <Text style={styles.txtPhone}>
                                    028 6292 2245
                                </Text>
                                {' để được hỗ trợ'}
                            </Text>
                        </FormProvider>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            <Text
                style={[
                    styles.txtQuestion,
                    {
                        position: 'absolute',
                        bottom: 32,
                        width: '100%',
                        paddingHorizontal: 16,
                        fontSize: 11,
                    },
                ]}
            >
                {`MST/GPĐKKD: 0312024302 do Sở kế hoạch & Đầu tư TP.HCM cấp ngày 25/10/2012, đăng ký thay đổi lần thứ 12 ngày 16/10/2023`}
                {`\n Phiên bản ${buildVersion}`}
            </Text>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    txtVersion: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text3,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    viewContent: {
        flex: 1,
        paddingHorizontal: 24,
    },
    imgLogoVD: {
        width: 66.34,
        height: 68,
        resizeMode: 'contain',
        marginTop: 38,
        alignSelf: 'center',
    },
    txtTitle: {
        fontSize: 24,
        lineHeight: 36,
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 12,
        color: Colors.text3,
    },
    txtSubTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        textAlign: 'center',
        marginTop: 12,
        color: Colors.text2,
    },
    inputPassword: {
        marginTop: 24,
    },
    inputUserName: {
        marginTop: 40,
    },
    savePassword: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 24,
    },
    savePasswordLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    txtSavePassword: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.text4,
        marginLeft: 8,
    },
    txtForgotPassword: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.orange,
    },
    btnLogin: {
        height: 47,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.orange,
        marginTop: 28,
        borderRadius: 12,
    },
    txtLogin: {
        fontSize: 18,
        lineHeight: 27,
        fontWeight: '500',
        color: Colors.white,
    },
    txtQuestion: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        textAlign: 'center',
        marginTop: 40.5,
    },
    txtRegister: {
        color: Colors.orange,
    },
    txtDescription: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 11,
        textAlign: 'center',
    },
    txtPhone: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text3,
        textDecorationLine: 'underline',
    },
    backgroundBottom: {
        backgroundColor: Colors.backgroundColor2,
    },
})

export default memo(Login)
