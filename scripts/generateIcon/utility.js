const {exec} = require('child_process')
const fs = require('fs')
var rimraf = require('rimraf')

const clearFolder = (path) => {
    return new Promise((resolve, reject) => {
        // yeah, lets avoid this
        if (path === '/') {
            reject('Please do not delete this: ' + path)
        }
        console.log('Clearing files from ' + path)
        const dir = fs.readdirSync(path)
        if (dir.length === 0) {
            resolve()
        }
        let deletedCount = 0
        dir.forEach((elem) => {
            rimraf(path + elem, () => {
                deletedCount++
                console.log('deleted: ', path + elem)
                if (deletedCount == dir.length) {
                    resolve()
                }
            })
        })
    })
}

const deleteFolder = (path) => {
    return new Promise((resolve, reject) => {
        // yeah, lets avoid this
        if (path === '/') {
            reject('Please do not delete this: ' + path)
        }

        exec('rm -rf ' + path, (err) => {
            if (err) {
                reject(err)
            } else {
                resolve()
            }
        })
    })
}

module.exports = {
    clearFolder,
    deleteFolder,
}
