/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs')
const sharp = require('sharp')

const appConfig = require('./config.js')
const {
    tempOutputDirAndroid,
    productionSource,
    androidIconConfig,
    androidIconRootDestination,
    iconName,
    iconRoundName,
} = appConfig

const utility = require('./utility.js')
const {clearFolder, deleteFolder} = utility

const androidIconTempOutput = `${tempOutputDirAndroid}/`

const createTempDirectories = () => {
    return new Promise((resolve) => {
        androidIconConfig.forEach((elem) => {
            const dirToMake = androidIconTempOutput + elem.dir
            console.log('Make temp dir: ', dirToMake)
            fs.mkdirSync(dirToMake)
        })
        resolve()
    })
}

const generateAndroidIconsFromSource = () => {
    return new Promise((resolve, reject) => {
        const sourceFile = productionSource
        // read source image
        const sourceImage = fs.readFileSync(sourceFile)
        let copyCompletedCount = 0
        // iterate through options
        androidIconConfig.forEach((elem) => {
            const thisNewFilename = elem.dir + '/' + iconName
            const outputFileName = androidIconTempOutput + thisNewFilename
            // // handle image processing
            sharp(sourceImage)
                .resize(elem.resolution, elem.resolution)
                .toFile(outputFileName, (err) => {
                    if (err) reject(err)
                    copyCompletedCount++
                    console.log('Resize success: ', thisNewFilename)
                    if (copyCompletedCount >= androidIconConfig.length) {
                        resolve()
                    }
                })
        })
    })
}

const generateAndroidIconsFromSourceRound = () => {
    return new Promise((resolve, reject) => {
        const sourceFile = productionSource
        // read source image
        const sourceImage = fs.readFileSync(sourceFile)
        let copyCompletedCount = 0
        // iterate through options
        androidIconConfig.forEach((elem) => {
            const thisNewFilename = elem.dir + '/' + iconRoundName
            const outputFileName = androidIconTempOutput + thisNewFilename
            // // handle image processing
            sharp(sourceImage)
                .resize(elem.resolution, elem.resolution)
                .toFile(outputFileName, (err) => {
                    if (err) reject(err)
                    copyCompletedCount++
                    console.log('Resize success: ', thisNewFilename)
                    if (copyCompletedCount >= androidIconConfig.length) {
                        resolve()
                    }
                })
        })
    })
}

const copyImagesToDestinationAndroid = () => {
    return new Promise((resolve) => {
        console.log('Copy images to android destination')
        let completeCount = 0
        androidIconConfig.forEach((elem) => {
            const thisItemFullSourceUrl =
                androidIconTempOutput + elem.dir + '/' + iconName
            const destRootFolder = androidIconRootDestination
            const thisItemFullDestinationUrl =
                destRootFolder + '/' + elem.dir + '/' + iconName
            // copy files to destination
            const writeStream = fs.createWriteStream(thisItemFullDestinationUrl)
            const readStream = fs.createReadStream(thisItemFullSourceUrl)
            writeStream.on('close', () => {
                console.log(
                    'Successfully copied to android destination: ',
                    elem.dir,
                )
                completeCount++
                if (completeCount >= androidIconConfig.length) {
                    resolve()
                }
            })
            readStream.on('end', () => {
                writeStream.close()
            })
            readStream.pipe(writeStream)
        })
    })
}

const copyImagesToDestinationAndroidRound = () => {
    return new Promise((resolve) => {
        console.log('Copy images to android destination')
        let completeCount = 0
        androidIconConfig.forEach((elem) => {
            const thisItemFullSourceUrl =
                androidIconTempOutput + elem.dir + '/' + iconRoundName
            const destRootFolder = androidIconRootDestination
            const thisItemFullDestinationUrl =
                destRootFolder + '/' + elem.dir + '/' + iconRoundName
            // copy files to destination
            const writeStream = fs.createWriteStream(thisItemFullDestinationUrl)
            const readStream = fs.createReadStream(thisItemFullSourceUrl)
            writeStream.on('close', () => {
                console.log(
                    'Successfully copied to android destination: ',
                    elem.dir,
                )
                completeCount++
                if (completeCount >= androidIconConfig.length) {
                    resolve()
                }
            })
            readStream.on('end', () => {
                writeStream.close()
            })
            readStream.pipe(writeStream)
        })
    })
}

const makeAndroidIcons = async () => {
    try {
        console.log(
            '======================== Make android icons ========================',
        )
        await clearFolder(androidIconTempOutput)
        await createTempDirectories()
        await generateAndroidIconsFromSource()
        await generateAndroidIconsFromSourceRound()
        await copyImagesToDestinationAndroid()
        await copyImagesToDestinationAndroidRound()
        await copyImagesToDestinationAndroid(true)
        await copyImagesToDestinationAndroidRound(true)
        await deleteFolder(androidIconTempOutput)
        console.log(
            '======================== Done with Android ========================',
        )
    } catch (err) {
        console.log('Error copying android', err)
    }
}

module.exports = {
    makeAndroidIcons,
}
