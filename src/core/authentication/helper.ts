import {axiosInstance} from '@/core'
import {UserDataRespond} from './types'
import {FastStore, keyFastStore} from '../fastStore'
// import RNDeviceInfo from '@/core/nativemodule/DeviceInfo'
import DeviceInfo from 'react-native-device-info'

const LoginURL = 'authentication/login'
const LogoutURL = 'authentication/logout'

export const Login = (username, password, isRememberMe) => {
    return new Promise<UserDataRespond>((resolve, reject) => {
        const notificationToken = FastStore.getString(keyFastStore.fcmToken)
        DeviceInfo.getUniqueId().then((uniqueId) => {
            axiosInstance
                .post(LoginURL, {
                    username,
                    password,
                    isRememberMe,
                    notificationToken,
                    deviceId: uniqueId,
                })
                .then(({response}) => {
                    resolve(response)
                })
                .catch(reject)
        })
    })
}

export const Logout = () => {
    return axiosInstance.post(LogoutURL, null, {showLoading: false})
}
