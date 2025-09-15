const {makeAndroidIcons} = require('./generateIcon/make_android_icons')
const {makeIOSIcons} = require('./generateIcon/make_ios_icons')

const PromiseMakeAndroidIcons = () => {
    return new Promise((resolve) => {
        makeAndroidIcons()
        resolve()
    })
}

const PromiseMakeIosIcons = () => {
    return new Promise((resolve) => {
        makeIOSIcons()
        resolve()
    })
}

async function start() {
    console.log('Generating React Native Icons')
    await Promise.all([PromiseMakeAndroidIcons(), PromiseMakeIosIcons()])
    console.log('Icons Created!!!!!!!!!!')
}

start()
