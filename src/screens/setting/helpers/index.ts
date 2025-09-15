import {Authentication, FastStore, keyFastStore, axiosInstance} from '@/core'

export const callApiChangePassword = (password, newPassword) => {
    return new Promise((resolve, reject) => {
        axiosInstance
            .put(
                `account/user-password/${Authentication.getAuthn().accountId}`,
                {
                    password,
                    newPassword,
                },
            )
            .then(({response}) => {
                resolve(response)
            })
            .catch(({response}) => {
                reject(response)
            })
    })
}

export const getAccountSetting = () => {
    return axiosInstance.get(
        `account-setting/get-account-setting?accountId=${
            Authentication.getAuthn().accountId
        }`,
        {
            showLoading: true,
        },
    )
}

export const updateAccountSetting = (data) => {
    return axiosInstance.put(
        `account-setting/${
            Authentication.getAuthn().accountId
        }/update-account-setting`,
        data,
        {
            showLoading: true,
        },
    )
}

export const callApiChangePasswordForgotpass = (password, newPassword) => {
    return new Promise((resolve, reject) => {
        axiosInstance
            .put(`account/password`, {
                password,
                newPassword,
            })
            .then(({response}) => {
                resolve(response)
            })
            .catch(({response}) => {
                reject(response)
            })
    })
}

export const changeAvatar = (imageId: number) => {
    return new Promise((resolve, reject) => {
        axiosInstance
            .post(`/customer/avatar-image`, {
                imageId,
            })
            .then(({response}) => {
                if (response) {
                    resolve(response)
                }
            })
            .catch(reject)
    })
}

export const getAllCustomerDetail = () => {
    return new Promise((resolve, reject) => {
        const listCustomer = FastStore.getCacheItem(
            keyFastStore.listCustomerDetail,
        )
        if (listCustomer?.length) {
            resolve(listCustomer)
            return
        }
        axiosInstance
            .get(`customer-category/by-customer`)
            .then(({response}) => {
                if (!response?.length) return
                FastStore.setCacheItem(
                    keyFastStore.listCustomerDetail,
                    response,
                )
                resolve(response)
            })
            .catch(reject)
    })
}

export const getStaffDetail = () => {
    return new Promise((resolve, reject) => {
        const detail = FastStore.getCacheItem(keyFastStore.staffDetail)
        if (detail) {
            resolve(detail)
            return
        }
        axiosInstance
            .get('staff/details')
            .then(({response}) => {
                if (!response) return
                FastStore.setCacheItem(keyFastStore.staffDetail, response)
                resolve(response)
            })
            .catch(reject)
    })
}

export const getDataLogin = () => {
    return new Promise((resolve, reject) => {
        const {accountType} = Authentication.getAuthn()
        if (accountType === 'STAFF') {
            getStaffDetail().then(resolve).catch(reject)
        } else {
            getAllCustomerDetail()
                .then(
                    (list: any) =>
                        list[0]?.customer && resolve(list[0]?.customer),
                )
                .catch(reject)
        }
    })
}
