import {AppRegistry, LogBox} from 'react-native'
import App from './App'
import {name as appName} from './app.json'
import * as Sentry from '@sentry/react-native'
import {Authentication, initSentry} from '@/core'
import {log} from '@/common'

console.warn = (msg, ...params) => log(msg, 'warning', ...params)
console.error = (msg, ...params) => log(msg, 'error', ...params)
console.logError = (msg, ...params) => log(msg, 'error', ...params)
console.logStart = (msg, ...params) => log(msg, 'start', ...params)
console.logWarning = (msg, ...params) => log(msg, 'warning', ...params)
console.logSuccess = (msg, ...params) => log(msg, 'success', ...params)
console.logRender = (msg, ...params) => log(msg, 'render', ...params)
console.logInfo = (msg, ...params) => log(msg, 'info', ...params)

LogBox.ignoreLogs([
    'Cannot update a component',
    'Non-serializable values',
    'WARN: A component changed from uncontrolled to controlled',
    'We can not support a function callback',
    'Sending `onAnimatedValueUpdate` with no listeners registered.',
])

initSentry()

// Disable log on release
if (Authentication.getAuthn().isEndUser) {
    console.log = () => null
    console.warn = () => null
    console.logError = () => null
    console.logStart = () => null
    console.logWarning = () => null
    console.logSuccess = () => null
    console.logRender = () => null
    console.logInfo = () => null
}

AppRegistry.registerComponent(appName, () => Sentry.wrap(App))
