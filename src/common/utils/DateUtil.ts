import {format, formatDistance, isValid} from 'date-fns'
import {vi} from 'date-fns/locale'

export const DATE_FORMAT = {
    normal: 'dd/MM/yyyy',
    short: 'dd/MM',
    long: 'dd/MM/yyyy HH:mm',
    long12: 'dd/MM/yyyy hh:mm aaa',
    monthYear: 'MM/yyyy',
    time: 'HH:mm',
    time12: 'hh:mm',
    year: 'yyyy',
    day: 'dd',
    month: 'MM',
} as const

type TypeKeyFormat = typeof DATE_FORMAT

type keyFormat = keyof TypeKeyFormat

export type TDateFormat = TypeKeyFormat[keyFormat]

export const formatDate = (
    dateValue: any,
    formatString: TDateFormat = DATE_FORMAT.long,
) => {
    try {
        const date = new Date(dateValue)
        return isValid(date) ? format(date, formatString) : ''
    } catch (e) {
        return ''
    }
}

export const formatDistanceDate = (dateValue: any) => {
    try {
        const date = new Date(dateValue)
        return isValid(date)
            ? formatDistance(date, new Date(), {
                  addSuffix: true,
                  locale: vi,
              })
            : ''
    } catch (e) {
        return ''
    }
}


export const formatDateNoti = (timestamp) => {
    return format(new Date(timestamp), "dd/MM/yyyy hh:mm a");
  };