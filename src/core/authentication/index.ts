import {axiosInstance} from '@/core'
import {AuthState, clearPersist, setAuthState, setPersist} from '@/ducks'
import {enviroment} from '../enviroment'
import {FastStore, keyFastStore} from '../fastStore'
import {clearAllRealm} from '../storage'
import {Login, Logout} from './helper'
import {UserAuthnInfo, UserDataRespond} from './types'
// import CodePush from 'react-native-code-push'
import analytics from '@react-native-firebase/analytics'

let userAuthn: UserAuthnInfo = {
    isEndUser: enviroment.isEndUser(),
}

let staffData: any = {
    staffId: null,
}

const login = (userName: string, password: string, isRememberMe: boolean) => {
    return new Promise<UserAuthnInfo>((resolve, reject) => {
        Login(userName, password, isRememberMe)
            .then((dataUser: UserDataRespond) => {
                const userAuthn = {
                    userName,
                    isRememberMe,
                    password,
                    ...dataUser,
                }
                // TODO: Firebase Analytics here
                analytics().logEvent('app_login', userAuthn)
                resolve(userAuthn)
            })
            .catch(reject)
    })
}

const saveUserData = (userAuthn: UserAuthnInfo) => {
    setHeaderAuthn(userAuthn?.token)
    setUserAuthn(userAuthn)
}

const gotoMainScreen = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.LOGGED))
}

const gotoChangePassword = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.CHANGEPASS))
}

const setHeaderAuthn = (token) => {
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

const logout = () => {
    Logout()
    Authentication.clearStaffData()
    Authentication.clearData()
    Authentication.clearAuthn()
    // CodePush.restartApp()
}

const clearData = () => {
    // const oldFcmToken = FastStore.setString(keyFastStore.fcmToken, fcmToken);
    try {
        const oldFcmToken = FastStore.getString(keyFastStore.fcmToken)
        clearAllRealm()
        FastStore.clearMemoryCache()
        FastStore.clearStore()
        FastStore.setString(keyFastStore.fcmToken, oldFcmToken)
    } catch (error) {
        console.log(error)
    }
}

const clearAuthn = () => {
    userAuthn = {}
    delete axiosInstance.defaults.headers.common['Authorization']
    // const {reduxStore} = require('@/ducks/store')
    // reduxStore.dispatch(clearPersist())
}

const setUserAuthn = (userAuthnLocal) => {
    userAuthn = {
        ...userAuthn,
        ...userAuthnLocal,
    }
    const {reduxStore} = require('@/ducks/store')
    userAuthn?.isRememberMe && reduxStore.dispatch(setPersist(userAuthn))
}

const getAuthn = () => {
    return userAuthn
}

const setStaffData = (staffId: number) => {
    staffData = {
        ...{staffId: staffId},
    }
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setPersist(staffData))
}

const getStaffData = () => {
    return staffData
}

const clearStaffData = () => {
    staffData = {}
}

const gotoResetPassword = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.RESETPASS))
}

const gotoForgotPassword = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.FORGOTPASS))
}

const gotoLogin = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.LOGIN))
}

const getPathURL = () => {
    return userAuthn.accountType === 'CUSTOMER' ? 'customer/' : ''
}

const Authentication = {
    login,
    logout,
    saveUserData,
    setUserAuthn,
    getAuthn,
    clearAuthn,
    gotoResetPassword,
    gotoForgotPassword,
    gotoMainScreen,
    getPathURL,
    gotoLogin,
    clearData,
    setStaffData,
    getStaffData,
    clearStaffData,
    gotoChangePassword,
}

Object.freeze(Authentication)
export {Authentication}
