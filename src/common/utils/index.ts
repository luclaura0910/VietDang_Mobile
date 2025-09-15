import {cloneDeep, get, identity, isArray, isEmpty, omit} from 'lodash'
import {Platform} from 'react-native'
import {TYPE_IMAGES} from '../constants/constants'
import {HeightScreen, WidthScreen} from '../constants/theme'
import {Item, ItemType, MergeData} from './type'
export * from './StringUtil'
export * from './log'
export * from './navigator'
export * from './toast'
export * from './DateUtil'
export * from './task'
export * from './permission'
export * from './config'

export const isPlatformIOS = Platform.OS === 'ios'

const isMobile = Platform.OS === 'ios' && !Platform.isPad && !Platform.isTV

export const isIphoneXOver = isMobile && HeightScreen >= 812

export const IMG_DEFAULT = {uri: `https://via.placeholder.com/150`}

export const randomString = (length: number) => {
    return Math.round(
        Math.pow(36, length + 1) - Math.random() * Math.pow(36, length),
    )
        .toString(36)
        .slice(1)
}

export const randomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * convert to short date format
 * @param dateTime dd/mm/yyyy hh:mm:ss
 * @returns {string dd/mm/yyyy}
 */
export function formatShortDate(dateTime: string) {
    if (!dateTime) return ''

    return dateTime.slice(0, 10)
}

/**
 * format add zero
 * @param value
 * @returns {string}
 */
export const addZero = (value: string | number) => {
    if (!value) return ''
    return value && Number(value) <= 9 ? `0${value}` : value.toString()
}

/**
 * format add zero
 * @param value
 * @returns {string}
 */
export const parseArrStringToArrNumber = (value: string[]): number[] => {
    if (value.length === 0) return []
    return value.map((item) => {
        return Number(item)
    })
}

export function formatMoneyToNumber(money, currencyUnit) {
    if (money && money.length > 0) {
        const moneyString = money
            .replace(currencyUnit, '')
            .replace(/,/g, '')
            .replace(/đ/g, '')
            .replace(/\./g, '')
            .replace(/ /g, '')
        const number = Number(moneyString)
        if (isNaN(number)) {
            return 0
        }
        return number
    }

    return money
}

export function isNumeric(str: string) {
    const reg = new RegExp('([0-9])')
    return reg.test(str)
}

export function validateStringNumber(str: string) {
    // validate string have number, string, uppercase, lowercase, special characters but string can vietnamese
    const reg = new RegExp(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~]).{8,}$',
    )
    return reg.test(str)
}

export function validateFullName(str: string) {
    const reg = new RegExp('^[a-zA-Z ]+ [a-zA-Z]+$')
    const len = str.length
    if (len <= 64 && reg.test(str)) return true
    return false
}

export function validatePhone(phone: string) {
    const patternPhone = new RegExp(
        '\\+?((84[1])+(\\d{9})|(84[98])+(\\d{8})|(09|08|07|05|03|01)+(\\d{8}))\\b',
    )
    return patternPhone.test(phone)
}

export const validateLength = (value: string, length: number) => {
    if (value.length > length) {
        return false
    }
    return true
}

export function validatePassword(password: string) {
    const patternPassword = new RegExp(
        '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$',
    )
    return patternPassword.test(password)
}

export function validateValueVietNamese(value: string) {
    const patternVietnamCharacter =
        'ẮẰẲẴẶĂẤẦẨẪẬÂÁÀÃẢĐẾỀỂỄỆÊÉÈẺẼÍÌỈĨỐỒỔỖỘÔỚỜỞỠỢƠÓÒÕỎỨỪỬỮỰƯÚÙỦŨỤÝỲỶỸỴắằẳẵặăấầẩẫậâáàãảđếềểễệêéèẻẽíìỉĩốồổỗộôớờởỡợơóòõỏứừửữựưúùủũụýỳỷỹỵ'
    const arrayCheck = value.split('')
    let check = true
    arrayCheck.map((item) => {
        if (patternVietnamCharacter.indexOf(item) > -1) check = false
    })
    return check
}

export function validateWhiteSpace(value: string) {
    return value.indexOf(' ') < 0
}

export function validateUserName(value: string) {
    const regex = new RegExp('^[a-zA-Z0-9]{3,20}$') // not special character and vietnamese, limit 3 -> 20 letters
    return regex.test(value)
}

export function validateSpecialCharacters(value: string) {
    const regex = new RegExp('^[_A-z0-9]*((-|\\s)*[_A-z0-9])*$') // not special character and vietnamese
    return regex.test(value)
}

export const sortDescendingByFieldName = (array: any[], fieldName: string) => {
    try {
        return array.sort((value1: any, value2: any) => {
            if (value1[fieldName] > value2[fieldName]) return -1

            if (value1[fieldName] < value2[fieldName]) return 1
            return 0
        })
    } catch {
        return []
    }
}

export function onRemoveCommaDot(value: string) {
    return value.replace(/[.,\s]/g, '')
}

export function onRemoveComma(value: string) {
    return value.replace(/,/g, '')
}

export function onRemoveDot(value: string) {
    return value.replace(/\./g, '')
}

export const getDataHours = () => {
    const data: Item[] = []
    for (let i = 0; i <= 23; i += 1) {
        const name = i <= 9 ? `0${i}` : i
        data.push({
            id: name.toString(),
            name: `${name.toString()}`,
        })
    }
    return data
}

export const getDataMinutes = () => {
    const data: Item[] = []
    for (let i = 0; i <= 59; i += 1) {
        const name = i <= 9 ? `0${i}` : i
        data.push({
            id: name.toString(),
            name: `${name.toString()}`,
        })
    }
    return data
}

export const getMonthOfYear = () => {
    const data: Item[] = []
    for (let i = 1; i <= 12; i += 1) {
        const name = i <= 9 ? `0${i}` : i
        data.push({
            id: i.toString(),
            name: `${name.toString()}`,
        })
    }
    return data
}

export const getQuarterOfYear = () => {
    const data: Item[] = []
    for (let i = 1; i <= 4; i += 1) {
        const name = i <= 9 ? `0${i}` : i
        data.push({
            id: i.toString(),
            name: name.toString(),
        })
    }
    return data
}

export const getYears = () => {
    const yearArr = Array<any>()
    for (let i = 2010; i < 2030; i += 1) {
        yearArr.push({
            name: i.toString(),
            id: i.toString(),
        })
    }
    return yearArr
}

/**
 * merge data when CRUD success
 * create and update include: arr, obj, type
 * delete include: arr, id, type
 * @param arr, obj, type, id
 * @returns {array}
 */

export const onMergeData = ({arr, obj, type, id = 0}: MergeData) => {
    let result: any[] = []
    switch (type) {
        case 'create':
            return [obj, ...arr]
        case 'update':
            if (!obj || !obj.id) return arr
            result = arr.map((item) => {
                let objClone = {...item}
                if (obj.id === objClone.id) {
                    objClone = obj
                }
                return objClone
            })

            return result
        case 'delete':
            result = arr.filter((item) => item.id !== id)
            return result
        default:
            return []
    }
}

export const brReplacer = (html: string) =>
    html
        .replace(/<br\/>/gi, '<invalid1>b</invalid1>')
        .replace(/<br\/>/gi, '<invalid2>b</invalid2>')

export const isArrayNotEmpty = (fieldArray: Array<any>) => {
    return isArray(fieldArray) && fieldArray.length !== 0
}

export const isObjectNotEmpty = (obj: object) => {
    return typeof obj === 'object' && !isEmpty(obj)
}

export const isSuccessResponse = (apiResModel: any) => {
    return apiResModel && apiResModel.result
}

export const isSuccessResponseArray = (apiResModel: any) => {
    return apiResModel && apiResModel.result && isArray(apiResModel.data)
}

export const isSuccessResponseObject = (apiResModel: any) => {
    return (
        apiResModel && apiResModel.result && isObjectNotEmpty(apiResModel.data)
    )
}

export const getTypeImages = (url: string) => {
    if (!url || !url.includes('.')) return ''
    const type = `image/${url.substr(url.lastIndexOf('.') + 1)}`
    const typeLowerCase = type.toLocaleLowerCase()
    const compareType = TYPE_IMAGES.includes(typeLowerCase)

    if (!compareType) return ''

    return typeLowerCase
}

export const renderFileName = (path: string) => {
    if (!path) return ''
    return path.split('/')[path.split('/').length - 1]
}

export const localeDate = (date: string | Date) => {
    const d = new Date(date)
    const a = d.toLocaleDateString('vi-VN').toString()
    const s = a.split('/')
    return s.map((i: string) => addZero(i)).join('/')
}

export const reverseDate = (date: string, symbol = '/') => {
    const r = date.split(symbol)
    const d = `${r[2]}/${r[1]}/${r[0]}`
    return new Date(d)
}

export const formatToVietNamDate = (date: string | Date) => {
    const d = localeDate(date)
    return d
}

export const formatToVNDate = (date: string | Date, symbol = '/') => {
    const d = localeDate(date)
    const r = d.split(symbol)
    return `${r[0]} tháng ${r[1]} năm ${r[2]}`
}

export const getNameOfDay = (date: string) => {
    const d = new Date(date)
    const weekdays = new Array(7)
    weekdays[0] = 'Chủ nhật'
    weekdays[1] = 'Thứ hai'
    weekdays[2] = 'Thứ ba'
    weekdays[3] = 'Thứ tư'
    weekdays[4] = 'Thứ năm'
    weekdays[5] = 'Thứ sáu'
    weekdays[6] = 'Thứ bảy'
    return weekdays[d.getDay()]
}

export const getFullName = (
    firstName?: string,
    middleName?: string,
    lastName?: string,
) => {
    return `${firstName ? `${firstName} ` : ''}${
        middleName ? ` ${middleName} ` : ''
    }${lastName ? `${lastName} ` : ''}`
}

export const formatNumberPhone = (numberPhone: string) => {
    const removeSpace = numberPhone.toString().replace(/\s/g, '')
    let legalNumberPhone = removeSpace
    if (removeSpace.includes('+')) {
        legalNumberPhone = removeSpace.replace(/(\+84)/g, '0')
    }
    return legalNumberPhone
}

export const regionFrom = (lat: number, lon: number, distance: number) => {
    distance /= 2
    const circumference = 40075
    const oneDegreeOfLatitudeInMeters = 111.32 * 1000
    const angularDistance = distance / circumference

    const latitudeDelta = distance / oneDegreeOfLatitudeInMeters
    const longitudeDelta = Math.abs(
        Math.atan2(
            Math.sin(angularDistance) * Math.cos(lat),
            Math.cos(angularDistance) - Math.sin(lat) * Math.sin(lat),
        ),
    )

    return {
        latitude: lat,
        longitude: lon,
        latitudeDelta,
        longitudeDelta,
    }
}

export const getItemFromValue = (
    value?: string,
    items?: ItemType[],
): ItemType | undefined => {
    if (items && isArray(items) && value) {
        return (
            items.find((i: ItemType) => i.value === value.toString()) ||
            undefined
        )
    }
    return undefined
}

export const convertResponseToDropdown = (data: any[]): ItemType[] | [] => {
    if (isArray(data)) {
        return data.map((i) => ({
            label: i.name,
            value: i.code + '',
        }))
    }
    return []
}

/**
 * validate email
 * @param email
 * @returns {boolean}
 */
export const validateEmail = (value: string): boolean => {
    const re =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return re.test(String(value).toLowerCase())
}

export const getFullAddress = (
    province: string,
    district: string,
    ward: string,
): string => {
    if (district && ward && province) {
        return `${district}, ${ward}, ${province}`
    }
    return ''
}

/**
 * validate location
 * @param location
 * @returns {boolean}
 */
export const validateLocation = (location: string): boolean => {
    const re = /^[\d|.]+$/
    return re.test(String(location).toLowerCase())
}

export const validateLink = (value: string) => {
    const re = /(http|https)(\:\/\/)+?/gim
    return re.test(String(value).toLowerCase())
}

export const getPayloadName = (payload: string): string => {
    // google maps
    const mapsRegex = /^(comgooglemapsurl)+/gim
    const maps = mapsRegex.test(String(payload).toLowerCase())

    // number phone
    const phoneRegex = /^(tel:)+/gim
    const phone = phoneRegex.test(String(payload).toLowerCase())

    // message
    const messageRegex = /^(sms:)+/gim
    const message = messageRegex.test(String(payload).toLowerCase())

    // facebook
    const facebookRegex = /(http|www|https)?[:]?[\/\/]?(facebook|fb\.com)+?/gim
    const facebook = facebookRegex.test(String(payload).toLowerCase())

    // instagram
    const instagramRegex = /(http|www|https)?[:]?[\/\/]?(instagram)+?/gim
    const instagram = instagramRegex.test(String(payload).toLowerCase())

    // youtube
    const youtubeRegex = /(http|www|https)?[:]?[\/\/]?(youtube)+?/gim
    const youtube = youtubeRegex.test(String(payload).toLowerCase())

    // tiktok
    const tiktokRegex = /(http|www|https)?[:]?[\/\/]?(tiktok)+?/gim
    const tiktok = tiktokRegex.test(String(payload).toLowerCase())

    // steam
    const steamRegex = /(http|www|https)?[:]?[\/\/]?(steampowered)+?/gim
    const steam = steamRegex.test(String(payload).toLowerCase())

    // github
    const githubRegex = /(http|www|https)?[:]?[\/\/]?(github)+?/gim
    const github = githubRegex.test(String(payload).toLowerCase())

    // website
    const websiteRegex = /(http|www|https)?[:]?[\/\/]+?/gim
    const website = websiteRegex.test(String(payload).toLowerCase())

    if (maps) {
        return 'maps'
    } else if (phone) {
        return 'tel'
    } else if (message) {
        return 'message'
    } else if (facebook) {
        return 'facebook'
    } else if (instagram) {
        return 'instagram'
    } else if (youtube) {
        return 'youtube'
    } else if (tiktok) {
        return 'tiktok'
    } else if (steam) {
        return 'steam'
    } else if (github) {
        return 'github'
    } else if (website) {
        return 'website'
    }
    return ''
}

export const formatToPhoneNumber = (val: string): string => {
    return val.replace('tel:', '')
}

export const formatToGoogleMapsUri = (val: string): string => {
    return val.replace('comgooglemapsurl://', 'https://')
}

export const formatToMessage = (val: string) => {
    const regex = new RegExp('^sms:(.*?)?&body=(.*?)?$', 'gim')
    const payload = regex.exec(val)
    if (payload && payload?.length > 2) {
        return {
            phone: payload[1],
            message: decodeURIComponent(payload[payload.length - 1]),
        }
    }
    return {
        phone: '',
        message: '',
    }
}

export const getExtensionFromType = (type: string) => {
    switch (type) {
        case 'image/jpeg':
            return 'jpg'
        case 'image/png':
            return 'png'
        default:
            return ''
    }
}

export const wait = (timeout: number | undefined) => {
    return new Promise((resolve) => setTimeout(resolve, timeout))
}

export const checkNotificationRead = (id: string, _array: string[]) => {
    if (isArray(_array) && _array.length > 0) {
        return _array.includes(id)
    }
    return false
}

export const countNotification = (local: string[], root: Array<any>) => {
    let total = 0
    root.forEach((i) => {
        if (i.id && !local.includes(i.id)) {
            total = total + 1
        }
    })
    return total
}

export const truncateString = (str: string | null, num = 50) => {
    if (str) {
        if (str.length <= num) {
            return str
        }
        return str.slice(0, num) + '...'
    }
    return ''
}

export const getKeyValue =
    <T extends object, U extends keyof T>(obj: T) =>
    (key: U) =>
        obj[key]

export const shallowEqual = (
    o1: {[x: string]: any},
    o2: {[x: string]: any},
) => {
    const k1 = Object.keys(o1)
    const k2 = Object.keys(o2)
    if (k1.length !== k2.length) {
        return false
    }
    for (const k of k1) {
        if (o1[k] !== o2[k]) {
            return false
        }
    }
    return true
}

export const formatDataBeforeCompare = (
    obj1: {[x: string]: any},
    obj2: {[x: string]: any},
) => {
    const o1 = cloneDeep(obj1)
    const k1 = typeof o1 === 'object' ? Object.keys(o1) : []
    for (const k of k1) {
        const v1 = getKeyValue(o1)(k)
        const v2 = getKeyValue(obj2)(k)
        if (v1 === v2) {
            continue
        } else {
            o1[k] = `${v1}`
        }
    }
    return {
        obj1: o1,
        obj2,
    }
}

export const sameDataCheck = (object1: any, object2: any) => {
    let cloneO1 = cloneDeep(object1)
    const cloneO2 = cloneDeep(object2)
    for (const k in cloneO1) {
        if (!cloneO2.hasOwnProperty(k)) {
            cloneO1 = omit(cloneO1, k)
        }
    }
    const obj = formatDataBeforeCompare(cloneO1, cloneO2)
    if (shallowEqual(obj.obj1, obj.obj2)) {
        return true
    }
    return false
}

export const getGenderName = (gender_id: string | number) => {
    const g = +gender_id
    switch (g) {
        case 1:
            return 'Nam'
        case 2:
            return 'Nữ'
        case 3:
            return 'Khác'
        default:
            return ''
    }
}

export const ScaleSizeHorizontal = (
    fontSize,
    customWidth,
    standardScreenHeight = 375,
) => {
    const heightPercent = Math.round(
        (fontSize * (customWidth || WidthScreen)) / standardScreenHeight,
    )
    return heightPercent > fontSize + 5 ? fontSize + 5 : heightPercent
}

export const addOpacity = (hex: string, opacity: number) => {
    return hex + Math.round(opacity * 255).toString(16)
}

export const findPath = (o, key, value) => {
    let path = ''
    for (const i in o) {
        if (o[i] && typeof o[i] === 'object') {
            path = findPath(o[i], key, value)
            if (path !== '') {
                path = i + '.' + path
                break
            }
        } else if (i === key && o[key] === value) {
            path = i
            break
        }
    }
    return path
}

export const editParamRecursive = (o, key, value) => {
    for (const i in o) {
        if (typeof o[i] === 'object') {
            editParamRecursive(o[i], key, value)
        } else if (i === key) {
            o[i] = value
        }
    }
}

export const removeParamRecursive = (o, key) => {
    for (const i in o) {
        if (typeof o[i] === 'object') {
            removeParamRecursive(o[i], key)
        } else if (key.includes(i)) {
            delete o[i]
        }
    }
}

export const listPathValid = (listPath, o) => {
    return listPath.filter((path) => identity(get(o, path)))
}

export const uploadImage = (image: {
    uri: string
    name: string
    type: string
}): Promise<{
    id: number
    name: string
    url: string
}> => {
    return new Promise((resolve, reject) => {
        const {axiosInstance} = require('@/core')
        const formData = new FormData()
        formData.append('file', {
            uri: image.uri,
            name: image.name,
            type: image.type,
        } as any)
        axiosInstance
            .post('image/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    // 'Content-Encoding': 'gzip', 
                },
            })
            .then(({response}) => resolve(response))
            .catch(reject)
    })
}
