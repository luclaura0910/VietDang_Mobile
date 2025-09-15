const {exec} = require('child_process')
const fs = require('fs')
const path = require('path')

const Token = '4647bda1b28b1048b367f311689da45a62669cb1'
const Enviroment = 'Staging'
const FileVersionName = 'appVersion.json'
const pathAppVersion = path.resolve(__dirname, `../${FileVersionName}`)

let VersionJSON = {}

const COLOR_LOG = {
    success: '\x1b[42m%s\x1b[0m\x1b[32m%s',
    error: '\x1b[41m%s\x1b[0m\x1b[31m%s',
    start: '\x1b[45m%s\x1b[0m\x1b[35m%s',
    info: '\x1b[46m%s\x1b[0m\x1b[36m%s',
    default: '\x1b[0m',
}

function getAppVersion() {
    return new Promise((resolve, reject) => {
        const versionOld = fs.readFileSync(pathAppVersion, 'utf8')
        if (!versionOld) reject()
        VersionJSON = JSON.parse(versionOld)
        if (!VersionJSON) reject()
        console.log(VersionJSON)
        console.log('Get app version success!')
        resolve()
    })
}

function updateCodePushIOS() {
    return new Promise((resolve, reject) => {
        console.log(
            COLOR_LOG.start,
            'Update CodePush IOS...',
            COLOR_LOG.default,
        )
        const {buildVersion} = VersionJSON || {}
        if (!buildVersion) reject()
        const scriptIOS = `appcenter codepush release-react -a tungvm-hiworld/VietDang -m -t ${buildVersion} -d ${Enviroment} --token ${Token}`
        console.log(
            COLOR_LOG.info,
            '🚀 ~ scriptIOS:',
            scriptIOS,
            COLOR_LOG.default,
        )
        exec(scriptIOS).on('exit', (status) => {
            if (status === 0) {
                console.log(
                    COLOR_LOG.success,
                    'Update CodePush IOS success!',
                    COLOR_LOG.default,
                )
                resolve()
            } else {
                console.log(
                    COLOR_LOG.error,
                    'Update CodePush IOS error!',
                    COLOR_LOG.default,
                )
                reject()
            }
        })
    })
}

function updateNativeAndroid() {
    return new Promise((resolve, reject) => {
        console.log(
            COLOR_LOG.start,
            'Update CodePush Android...',
            COLOR_LOG.default,
        )
        const {buildVersion} = VersionJSON || {}
        if (!buildVersion) reject()
        const scriptAndroid = `appcenter codepush release-react -a tungvm-hiworld/VietDang-Android -m -t ${buildVersion} -d ${Enviroment} --token ${Token}`
        console.log(
            COLOR_LOG.info,
            '🚀 ~ scriptAndroid:',
            scriptAndroid,
            COLOR_LOG.default,
        )
        exec(scriptAndroid).on('exit', (status) => {
            if (status === 0) {
                console.log(
                    COLOR_LOG.success,
                    'Update CodePush Android success!',
                    COLOR_LOG.default,
                )
                resolve()
            } else {
                console.log(
                    COLOR_LOG.error,
                    'Update CodePush Android error!',
                    COLOR_LOG.default,
                )
                reject()
            }
        })
    })
}

async function start() {
    await getAppVersion()
    await updateCodePushIOS()
    await updateNativeAndroid()
    console.log('Update CodePush success!')
}

start()
