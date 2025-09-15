const fs = require('fs');
const path = require('path');
const {deleteFolder} = require('./generateIcon/utility');
const {exec} = require('child_process');

const branchName = 'dev_tungvm';

const FileVersionName = 'appVersion.json';

const tempOutputDir = path.resolve(__dirname, `../Temp/`);

const pathAppVersion = path.resolve(__dirname, `../${FileVersionName}`);

// Path
const androidGradlePath = './android/app/build.gradle';
const iosPath = './ios/AppVersion.xcconfig';

const platform = process?.argv?.[2];
// eslint-disable-next-line no-console
console.log('Info process.argv', process.argv);

let appVersionJSON = null;

function createTempFolder() {
    return new Promise((resolve) => {
        if (!fs.existsSync('./Temp')) {
            fs.mkdirSync('./Temp');
        }
        resolve();
    });
}

function getAppVersionOld() {
    return new Promise((resolve, reject) => {
        const versionOld = fs.readFileSync(pathAppVersion, 'utf8');
        if (!versionOld) reject();
        const versionOldJSON = JSON.parse(versionOld);
        if (!versionOldJSON) reject();
        resolve(versionOldJSON);
    });
}

function writeAppNewVersion() {
    return new Promise((resolve) => {
        const tempPath = `${tempOutputDir}/${FileVersionName}`;
        fs.writeFileSync(tempPath, JSON.stringify(appVersionJSON, null, 2));
        console.log(
            'Temporarily copying ' + FileVersionName + ' to edit later',
        );
        resolve();
    });
}

function copyVersionToDestination() {
    return new Promise((resolve) => {
        const tempPath = `${tempOutputDir}/${FileVersionName}`;
        const readStream = fs.createReadStream(tempPath);
        const writeStream = fs.createWriteStream(pathAppVersion);
        writeStream.on('close', () => {
            resolve();
        });
        readStream.on('end', () => {
            writeStream.close();
        });
        readStream.pipe(writeStream);
    });
}

function updateVersion(buildVersion, buildNumber) {
    switch (platform) {
        case 'ios':
            return updateNativeIOS(buildVersion, buildNumber);
        case 'android':
            return updateNativeAndroid(buildVersion, buildNumber);
        default:
            return Promise.all([
                updateNativeAndroid(buildVersion, buildNumber),
                updateNativeIOS(buildVersion, buildNumber),
            ]);
    }
}

// MARK: IOS set version
function updateNativeIOS(buildVersion, buildNumber) {
    return new Promise((resolve, reject) => {
        try {
            const newVersionInfo = `APP_BUILD =  ${buildNumber}\nAPP_VERSION =  ${buildVersion}`;

            fs.writeFileSync(iosPath, newVersionInfo, 'utf8');
            // eslint-disable-next-line no-console
            console.log(
                `Success to update IOS: ${buildVersion} - ${buildNumber}`,
            );
            resolve();
        } catch (err) {
            // eslint-disable-next-line no-console
            console.log(`Error to update IOS native config ${err}`);
            reject();
        }
    });
}

// MARK: Android set version
function updateNativeAndroid(buildVersion, buildNumber) {
    return new Promise((resolve, reject) => {
        try {
            const buildGradle = fs.readFileSync(androidGradlePath, 'utf8');
            const newBuildGradle = buildGradle
                .replace(/versionCode \d+/g, `versionCode ${buildNumber}`)
                .replace(
                    /versionName "[^"]*"/g,
                    `versionName "${buildVersion}"`,
                );
            fs.writeFileSync(androidGradlePath, newBuildGradle, 'utf8');
            // eslint-disable-next-line no-console
            console.log(
                `Success to update Android: ${buildVersion} - ${buildNumber}`,
            );
            resolve();
        } catch (err) {
            // eslint-disable-next-line no-console
            console.log(
                `Error to update Android native config ${JSON.stringify(err)}`,
            );
            reject();
        }
    });
}

function commitVersion(buildVersion, buildNumber) {
    return new Promise((resolve, reject) => {
        const gitAdd = 'git add .';
        const gitCommit = `git commit -m "vendor: Update version ${buildVersion} ${buildNumber}"`;
        const gitPush = `git push origin ${branchName}`;
        const gitTag = `git tag -a ${buildVersion}-${buildNumber} -m "version ${buildVersion}-${buildNumber}"`;
        const gitPushTag = `git push origin ${buildVersion}-${buildNumber}`;

        try {
            exec(gitAdd).on('exit', () => {
                exec(gitCommit).on('exit', () => {
                    exec(gitPush).on('exit', () => {
                        console.log('Success to commit version');
                        exec(gitTag).on('exit', () => {
                            console.log('Success to tag version');
                            exec(gitPushTag).on('exit', () => {
                                console.log('Success to push tag version');
                                resolve();
                            });
                        });
                    });
                });
            });
        } catch (err) {
            reject(err);
        }
    });
}

function stashFile(isStash = true) {
    return new Promise((resolve) => {
        if (isStash) {
            exec('git stash -u').on('exit', () => {
                resolve();
            });
        } else {
            exec('git stash pop').on('exit', () => {
                resolve();
            });
        }
    });
}

async function start() {
    await stashFile();
    await createTempFolder();
    appVersionJSON = await getAppVersionOld();
    if (!appVersionJSON.buildNumber || !appVersionJSON.buildVersion) return;
    appVersionJSON.buildNumber = appVersionJSON.buildNumber + 1;
    await writeAppNewVersion();
    await copyVersionToDestination();
    await deleteFolder(tempOutputDir);
    await updateVersion(
        appVersionJSON.buildVersion,
        appVersionJSON.buildNumber,
    );
    await commitVersion(
        appVersionJSON.buildVersion,
        appVersionJSON.buildNumber,
    );
    await stashFile(false);
}

start();
