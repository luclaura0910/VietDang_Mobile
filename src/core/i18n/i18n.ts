import {LANGUAGE} from '@/common'
import i18n from 'i18next'
import {initReactI18next, useTranslation} from 'react-i18next'
import {FastStore, keyFastStore} from '../fastStore'
import * as Langs from './assets'

i18n.on('loaded', () => {
    console.logInfo('i18n initialized ', i18n.language)
})

export const initI18n = () => {
    const langInit = FastStore.getString(keyFastStore.language) || LANGUAGE.VI

    i18n.init({compatibilityJSON: 'v3'}, () => {})
    i18n.use(initReactI18next).init({
        lng: langInit,
        resources: Langs,
        supportedLngs: [LANGUAGE.VI, LANGUAGE.EN],
        fallbackLng: [LANGUAGE.EN, LANGUAGE.VI],
        defaultNS: 'common',
        keySeparator: false,
        interpolation: {escapeValue: false},
    })

    // if (__DEV__) {
    //     const {error, message} = checkLanguageIsFullData(Langs)
    //     if (error) return console.logError(message)
    // }
}

// const checkLanguageIsFullData = (languageObject) => {
//     let error = false
//     let message = ''
//     const keyLanguageObject = Object.values(LANGUAGE)
//     let listKey: string[] = []
//     let maxLength = 0

//     // check language object have all language
//     keyLanguageObject.forEach((key) => {
//         if (!languageObject[key]) {
//             error = true
//             message = `language add miss object ${key}`
//             return
//         }
//         const keyOject = Object.keys(languageObject[key])
//         listKey = [...listKey, ...keyOject]
//         maxLength = Math.max(maxLength, keyOject.length)
//     })

//     if (error) return {error, message}

//     // check language is have same key
//     const listKeyMiss = Object.entries(countBy(listKey)).filter(
//         ([_, value]) => value < 2,
//     )

//     if (listKeyMiss.length > 0) {
//         error = true
//         message = listKeyMiss.reduce((acc, [key, _]) => {
//             return acc + `${key}\n`
//         }, 'List key language add miss: \n')
//     }
//     return {error, message, listKey: uniq(listKey)}
// }

// const checkDuplicateKey = (listOriginal, listKey) => {
//     let isError = false
//     let errorMessage = ''
//     const sumKey = [...listOriginal, ...listKey]
//     // check language is have same key
//     const listKeyDuplicate = Object.entries(countBy(sumKey)).filter(
//         ([_, value]) => value > 1,
//     )

//     if (listKeyDuplicate.length > 0) {
//         isError = true
//         errorMessage = listKeyDuplicate.reduce((acc, [key, _]) => {
//             return acc + `${key}\n`
//         }, 'List key duplicate: \n')
//     }

//     return {isError, errorMessage}
// }

// export const addContentLanguage = (contentPlus) => {
//     const {Authentication} = require('../authentication')
//     if (Authentication.getAuthn().isEndUser) {
//         const {error, message, listKey} = checkLanguageIsFullData(contentPlus)
//         if (error) return console.logError(message)
//         const listOriginal = Object.keys(Localization).filter(
//             (key) => !key.includes('_'),
//         )
//         const {isError, errorMessage} = checkDuplicateKey(listOriginal, listKey)

//         if (isError) return console.logError(errorMessage)
//     }
//     // const language = Localization.getLanguage()
//     // Localization.setContent({[language]: contentPlus[language]})
// }

export {i18n, useTranslation}
