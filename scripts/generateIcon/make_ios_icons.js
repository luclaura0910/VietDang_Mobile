/* eslint-disable prefer-destructuring */
/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const appConfig = require('./config.js')
const {productionSource, tempOutputDirIOS} = appConfig

const utility = require('./utility.js')
const {clearFolder, deleteFolder} = utility

const iosIconTempOutput = `${tempOutputDirIOS}/`

const iosDestination = path.resolve(
    __dirname,
    '../../ios/' + appConfig.projectName + '/Images.xcassets/',
)

const iosImageDestinationDir = iosDestination + '/AppIcon.appiconset/'
const iosContentsJsonUrl = iosDestination + '/AppIcon.appiconset/Contents.json'

// init storage variables
// ios Contents.json file will be copied and manipulated in our script using this variable
let iOSIconSetJSON = null

const config = {
    iosMode: true,
    androidMode: true,
    iosOutputJSONFilename: 'Contents.json',
}

// Just handle production for now
const generateIOSIconsFromSource = () => {
    return new Promise((resolve, reject) => {
        console.log('Generate iOS icons from source')
        // grab source image before starting
        const sourceFile = productionSource
        const sourceImage = fs.readFileSync(sourceFile)
        // pull sizes out of iOS JSON
        let completeCount = 0
        iOSIconSetJSON.images.forEach((eachImgConfig, i) => {
            // console.log(eachImgConfig);
            const sizeString = eachImgConfig.size
            const height = sizeString.split('x')[0]
            const width = sizeString.split('x')[1]
            const scale = eachImgConfig.scale?.split?.('')?.[0] || 1
            const isMac = eachImgConfig.idiom?.includes?.('mac')
            const scaledWidth = width * scale
            const scaledHeight = height * scale
            const thisNewFilename = scaledHeight + '.png'
            const outputFileName = iosIconTempOutput + '/' + thisNewFilename
            // handle image processing
            let sharpImage = sharp(sourceImage)
                .resize(scaledWidth, scaledHeight)
                .trim()
            if (isMac) sharpImage = sharpImage.flatten({background: '#ffffff'})
            sharpImage.toFile(outputFileName, (err) => {
                if (err) reject(err)
                console.log('Resize success: ', thisNewFilename)
                // write file name into temp json
                iOSIconSetJSON.images[i].filename = thisNewFilename
                // increment count and then resolve!!
                completeCount++
                if (completeCount === iOSIconSetJSON.images.length) resolve()
            })
        })
    })
}

const writeIOSContentsJson = () => {
    return new Promise((resolve) => {
        const fileName = config.iosOutputJSONFilename
        const tempOutputFile = iosIconTempOutput + fileName
        fs.writeFileSync(
            tempOutputFile,
            JSON.stringify(iOSIconSetJSON, null, 2),
        )
        console.log('Temporarily copying ' + fileName + ' to edit later')
        resolve()
    })
}

const getIOSIconSetContentsJson = () => {
    return new Promise((resolve, reject) => {
        const contentsJsonUTF8 = fs.readFileSync(iosContentsJsonUrl, 'utf8')
        const contentsJSON = JSON.parse(contentsJsonUTF8)
        if (!contentsJSON) reject()
        resolve(contentsJSON)
    })
}

let completeCount = 0

const copyImagesToDestinationIOS = () => {
    return new Promise((resolve, reject) => {
        fs.readdir(iosIconTempOutput, (err, items) => {
            if (err) {
                reject(err)
            }
            completeCount = 0
            for (let i = 0; i < items.length; i++) {
                const eachItem = items[i]
                const thisItemFullSourceUrl = iosIconTempOutput + eachItem
                const thisItemFullDestinationUrl =
                    iosImageDestinationDir + '/' + eachItem
                // copy files to destination
                const writeStream = fs.createWriteStream(
                    thisItemFullDestinationUrl,
                )
                const readStream = fs.createReadStream(thisItemFullSourceUrl)
                writeStream.on('close', () => {
                    console.log(
                        'Successfully copied ' +
                            eachItem +
                            ' to xCode icon location',
                    )
                    completeCount++
                    if (completeCount === items.length) {
                        resolve()
                    }
                })
                readStream.on('end', () => {
                    writeStream.close()
                })
                readStream.pipe(writeStream)
            }
        })
    })
}

const copyIOSJsonDataToDestination = () => {
    return new Promise((resolve) => {
        const tempSource = iosIconTempOutput + config.iosOutputJSONFilename
        const readStream = fs.createReadStream(tempSource)
        const writeStream = fs.createWriteStream(iosContentsJsonUrl)
        writeStream.on('close', () => {
            console.log('Successfully overwrote Contents.json in xcode')
            resolve()
        })
        readStream.on('end', () => {
            writeStream.close()
        })
        readStream.pipe(writeStream)
    })
}

const copyAllIOSData = async () => {
    await copyImagesToDestinationIOS()
    await copyIOSJsonDataToDestination()
}

const makeIOSIcons = async () => {
    try {
        console.log(
            '======================== Make IOS icons ========================',
        )
        iOSIconSetJSON = await getIOSIconSetContentsJson()
        await clearFolder(iosIconTempOutput)
        await generateIOSIconsFromSource()
        await writeIOSContentsJson()
        await copyAllIOSData()
        await deleteFolder(iosIconTempOutput)
        console.log(
            '======================== Done with IOS ========================',
        )
    } catch (err) {
        console.log('Error copying ios', err)
    }
}

module.exports = {
    makeIOSIcons,
}
