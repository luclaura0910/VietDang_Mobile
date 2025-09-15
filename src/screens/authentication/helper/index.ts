import {LANGUAGE} from '@/common'
import {enviroment, FastStore, keyFastStore} from '@/core'
import axios from 'axios'

// Create axios instance with configuration
const axiosInstance = axios.create({
    baseURL: enviroment.getEndpoint(),
    timeout: 60000,
    headers: {
        Accept: 'application/json',
        'Accept-Language':
            FastStore.getString(keyFastStore.language) || LANGUAGE.VI,
    },
})

// Add request interceptor for loading indicator functionality
axiosInstance.interceptors.request.use(
    (config) => {
        // Handle showLoading flag
        if (config.showLoading) {
            // Here you would trigger your loading indicator
            // Example: dispatch(setLoading(true))
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)

// Add response interceptor to hide loading
axiosInstance.interceptors.response.use(
    (response) => {
        // Hide loading indicator
        // Example: dispatch(setLoading(false))
        return response
    },
    (error) => {
        // Hide loading indicator on error too
        // Example: dispatch(setLoading(false))
        return Promise.reject(error)
    },
)

// Export the API function
export const sendOTP = async (data) => {
    try {
        const response = await fetch(
            `${enviroment.getEndpoint()}authentication/send-otp`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'Accept-Language':
                        FastStore.getString(keyFastStore.language) ||
                        LANGUAGE.VI,
                },
                body: JSON.stringify(data),
            },
        )

        const responseData = await response.json()

        if (!response.ok) {
            throw responseData
        }

        return responseData
    } catch (error) {
        console.error('Error:', JSON.stringify(error))
        if (error) {
            throw error
        } else {
            throw {
                error_message: error.message || 'An error occurred',
                status: 'ERROR',
            }
        }
    }
}
// return axiosInstance.post('authentication/send-otp', data, {
//     showLoading: true,
// })

export const verifyOTP = (data) => {
    return axiosInstance.post('authentication/verify-otp', data, {
        showLoading: true,
    })
}

export const changePassword = (data) => {
    return axiosInstance.post('account/change-password-using-otp', data, {
        showLoading: true,
    })
}
