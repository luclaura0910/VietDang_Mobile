import {logoVD} from '@/assets'
import {i18n} from '@/core'
import {isEmpty} from 'lodash'

export const removeAlias = (alias) => {
    let str = alias
    // str= str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a')
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e')
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i')
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o')
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u')
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y')
    str = str.replace(/đ/g, 'd')
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, 'A')
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, 'E')
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, 'I')
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, 'O')
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, 'U')
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, 'Y')
    str = str.replace(/Đ/g, 'D')
    // str= str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'| |\"|\&|\#|\[|\]|~|$|_/g,"-");
    // eslint-disable-next-line no-control-regex
    return str.replace(/[^\x00-\x7F]/g, '')
}

export const removeNonDigit = (str) => {
    return str.replace(/\D/g, '')
}

export const removeSymbols = (str) => {
    return str.replace(
        /!|`|{|}|'|\||\\|-|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'| |\"|\&|\#|\[|\]|~|$|_/g,
        '',
    )
}

export const extractStyle = (style) => {
    if (!style) return {}
    if (Array.isArray(style)) {
        let styleObject = {}
        style.forEach((s) => {
            styleObject = {...styleObject, ...s}
        })
        return styleObject
    }
    return style
}

export const mergeStyle = (style) => {
    return isEmpty(style)
        ? {}
        : Array.isArray(style)
        ? style.reduce((obj, item) => (obj = {...obj, ...item}), {})
        : style
}

export const parseData = (data) => {
    let result = data
    try {
        result = JSON.parse(data)
    } catch (error) {
        console.log('ParseData: Your data is not Json stringify')
    }
    return result
}

export const getImageSource = (source, defaultSource?: any) => {
    if (source && typeof source === 'string' && source.includes('://'))
        return {uri: source}
    if (
        source &&
        (typeof source === 'number' ||
            (typeof source === 'object' &&
                typeof source?.uri === 'string' &&
                source?.uri?.includes('://')))
    )
        return source

    if (
        source &&
        (typeof source === 'number' ||
            (typeof source === 'object' &&
                typeof source?.url === 'string' &&
                source?.url?.includes('://')))
    )
        return {uri: source?.url}

    if (defaultSource) return defaultSource
    return logoVD
}

export const removeSpace = (string) => {
    return string?.replace?.(/ /g, '') || ''
}

export const findMax = (symbol) => {
    const mapMax = {
        dd: 31,
        mm: 12,
        yyyy: 9999,
    }
    return mapMax[symbol] || 0
}

export const min = (num1, num2) => {
    if (parseInt(num2) < parseInt(num1)) return num2.toString()
    return num1.toString()
}

export const formatCurrency = (
    val: string | number = 0,
    currency: string = i18n.t('currencyUnit'),
    isRoundUp = false,
) => {
    // Làm sạch chuỗi nếu là string: giữ lại số, dấu âm và dấu chấm
    const cleaned = typeof val === 'string' ? val.replace(/[^\d.-]/g, '') : val

    const num = Number(cleaned)

    if (isNaN(num)) return `0 ${currency}`

    // Làm tròn lên hàng nghìn
    const rounded = isRoundUp
        ? Math.ceil(num / 1000) * 1000
        : Math.floor(num / 100) * 100

    // Format hiển thị
    const formatted = rounded.toLocaleString('vi-VN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    })

    return `${formatted} ${currency}`
}

export const formatNumber = (val: string | number = 0): number => {
    if (!val) return 0
    return parseInt((val + '').replace(/[^0-9]/g, ''))
}

export const formatPhoneNumberVN = (phone, prefix = '0') => {
    if (phone) {
        let phoneFormatted = `+${phone.replace(/\D/g, '')}`
        phoneFormatted = phoneFormatted.replace('+84', '0')
        phoneFormatted = phoneFormatted.replace('(+84)', '0')
        phoneFormatted = phoneFormatted.replace('(084)', '0')
        phoneFormatted = phoneFormatted.replace('(0)', '')
        phoneFormatted = phoneFormatted.replace(/\D/g, '')

        if (phoneFormatted.indexOf('00') === 0) {
            phoneFormatted = phoneFormatted.substr(1)
        }
        if (phoneFormatted.indexOf('84') === 0 && phoneFormatted.length > 3) {
            phoneFormatted = phoneFormatted.substr(2)
        }
        if (phoneFormatted.indexOf('0') !== 0) {
            phoneFormatted = `0${phoneFormatted}`
        }

        if (phoneFormatted.indexOf(prefix) === 0) {
            return phoneFormatted
        }

        phoneFormatted = prefix + phoneFormatted.substr(1)
        return phoneFormatted
    }

    return phone
}

export const getParamsUrl = (url) => {
    let hash
    const json = {}
    let hashes = url.slice(url.indexOf('://') + 1)
    hashes = url.slice(url.indexOf('?') + 1).split('&')
    for (let i = 0; i < hashes.length; i++) {
        hash = hashes[i].split('=')
        const key = decodeURI(hash[0])
        let value = decodeURIComponent(hash[1])
        if (hash.length > 2) {
            try {
                value = decodeURIComponent(
                    hashes[i].substring(hashes[i].indexOf('=') + 1),
                )
            } catch (e) {
                value = ''
            }
        }
        value = value ? value.replace(/\+/g, ' ') : value
        json[key] = value
    }
    return json
}

export const rating = (star) => '★★★★★☆☆☆☆☆'.slice(5 - star, 10 - star)
