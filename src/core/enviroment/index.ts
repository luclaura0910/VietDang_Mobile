import {Config} from '@/common'

const ENVIRONMENT_NAME = {
    DEVELOPMENT: 'development',
    STAGING: 'staging',
    PRODUCTION: 'production',
}

const enviroment = {
    CONFIGS: {
        [ENVIRONMENT_NAME.PRODUCTION]: {
            endPoint: 'https://api.dentgo.vn/api/',
        },

        [ENVIRONMENT_NAME.STAGING]: {
            endPoint: 'https://beta.api.dentgo.vn/api/',
        },

        [ENVIRONMENT_NAME.DEVELOPMENT]: {
            endPoint: 'https://dev.api.dentgo.vn:8081/api/',
        },
    },
    CONFIGS_WEBVIEW: {
        [ENVIRONMENT_NAME.PRODUCTION]: 'https://dentgo.vn/bitrix-mobile',
        [ENVIRONMENT_NAME.STAGING]: 'https://beta.dentgo.vn/bitrix-mobile',
        [ENVIRONMENT_NAME.DEVELOPMENT]: 'https://dev.dentgo.vn/bitrix-mobile',
    },
    CONFIGS_FS: {
        [ENVIRONMENT_NAME.PRODUCTION]:
            'https://api.dentgo.vn/vietdang-mobile-fs/vietdang_pre_start_common.json',
        [ENVIRONMENT_NAME.STAGING]:
            'https://beta.api.dentgo.vn:8081/vietdang-mobile-fs/vietdang_pre_start_common.json',
        [ENVIRONMENT_NAME.DEVELOPMENT]:
            'https://dev.api.dentgo.vn:8081/vietdang-mobile-fs/vietdang_pre_start_common.json',
    },
    getEnviroment() {
        return Config.ENVIROMENT
    },
    getEnvironmentConfig() {
        return this.CONFIGS[
            this.getEnviroment() || ENVIRONMENT_NAME.DEVELOPMENT
        ]
    },
    getEnvironmentConfigFS() {
        return this.CONFIGS_FS[
            this.getEnviroment() || ENVIRONMENT_NAME.DEVELOPMENT
        ]
    },
    getEndpoint() {
        const config = this.getEnvironmentConfig()
        return config.endPoint
    },
    getUriWebView() {
        return this.CONFIGS_WEBVIEW[
            this.getEnviroment() || ENVIRONMENT_NAME.DEVELOPMENT
        ]
    },
    isEndUser() {
        return this.getEnviroment() === ENVIRONMENT_NAME.PRODUCTION && !__DEV__
    },
}

export {enviroment, ENVIRONMENT_NAME}
