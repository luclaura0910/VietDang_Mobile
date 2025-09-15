/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path')
const fs = require('fs')
const projectName = 'VietDangApp' // name folder ios project include Image

const androidIconConfig = [
    {
        dir: 'mipmap-hdpi',
        resolution: 72,
    },
    {
        dir: 'mipmap-mdpi',
        resolution: 48,
    },
    {
        dir: 'mipmap-xhdpi',
        resolution: 96,
    },
    {
        dir: 'mipmap-xxhdpi',
        resolution: 144,
    },
    {
        dir: 'mipmap-xxxhdpi',
        resolution: 192,
    },
]

try {
    fs.mkdirSync(path.resolve(__dirname, 'androidTemp'))
} catch (err) {
    console.log('androidTemp already have')
}
try {
    fs.mkdirSync(path.resolve(__dirname, 'IosTemp'))
} catch (err) {
    console.log('IosTemp already have')
}

const tempOutputDirAndroid = path.resolve(__dirname, 'androidTemp')
const tempOutputDirIOS = path.resolve(__dirname, 'IosTemp')
const productionSource = path.resolve(
    __dirname,
    '../../src/assets/images/logo.png',
)

// Android specific
const androidIconRootDestination = path.resolve(
    __dirname,
    '../../android/app/src/main/res',
)

const iconName = 'ic_launcher.png'
const iconRoundName = 'ic_launcher_round.png'

module.exports = {
    projectName,
    androidIconConfig,
    tempOutputDirAndroid,
    tempOutputDirIOS,
    productionSource,
    androidIconRootDestination,
    iconName,
    iconRoundName,
}
