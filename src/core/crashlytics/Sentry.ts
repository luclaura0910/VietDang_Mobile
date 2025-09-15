import * as Sentry from '@sentry/react-native'
import appVersionJSON from 'appVersion.json'
import {Platform} from 'react-native'

const {buildNumber, buildVersion} = appVersionJSON

const initSentry = () => {
    const {enviroment} = require('@/core')
    Sentry.init({
        // dsn: 'https://feaff4fe6b664503baa540d4df07fec1@o4505553577508864.ingest.sentry.io/4505553610932224', // TungVM Sentry token
        dsn: `https://88de68d806d1f63b5e4a403588eac05f@o4509711381626880.ingest.us.sentry.io/4509711451619328`, // RHL Sentry token
        // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring.
        // We recommend adjusting this value in production.
        release: Platform.select({
            ios: `com.vietdang.mobileapp@${buildVersion}+${buildNumber}${
                enviroment.getEnviroment() || ''
            }`,
            android: `com.vietdang@${buildVersion}+${buildNumber}${
                enviroment.getEnviroment() || ''
            }`,
        }),
        dist: buildNumber + '',
        tracesSampleRate: 1.0,
    })
}

export {Sentry, initSentry}
