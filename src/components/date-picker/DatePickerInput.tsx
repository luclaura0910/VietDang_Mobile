import {
    Colors,
    DATE_FORMAT,
    Sizes,
    Spacing,
    TDateFormat,
    showBottomPopup,
} from '@/common'
import {IRenderContentPopup} from '@/types'
import {isEmpty} from 'lodash'
import {Text} from 'native-base'
import React, {FC, memo, useState} from 'react'
import {StyleSheet, TouchableOpacity, View, ViewStyle} from 'react-native'
import {IconVector} from '../icon-vector'
import DatePicker from './DatePicker'
import BaseIcon from '../baseIcon/BaseIcon'
import { ic_calendar_new } from '@/assets'

interface Props {
    defaultDate?: string
    format?: TDateFormat
    icon?: any
    maxDate?: string
    minDate?: string
    onClose?: any
    onSelected?: any
    style?: ViewStyle
    textStyle?: ViewStyle
    error?: boolean
    disabled?: boolean
    minuteArray?: string[]
    showIcon?: 'left' | 'right' | 'none'
    title?: string
    onInputPressed?(): void
}

const DatePickerInputTemp: FC<Props> = ({
    defaultDate,
    maxDate,
    minDate,
    format = DATE_FORMAT.normal,
    onSelected,
    onClose,
    error,
    disabled,
    minuteArray,
    title,
    showIcon = 'right',
    onInputPressed
}) => {
    const [selected, setSelected] = useState(defaultDate || '')

    const renderContent = ({onClosePopup}: IRenderContentPopup) => (
        <DatePicker
            dragDisabled={true}
            minDate={minDate}
            maxDate={maxDate}
            format={format}
            requestClose={onClosePopup}
            title={title}
            selectedDate={selected}
            onClose={onClose}
            minuteArray={minuteArray}
            onSelected={(dateSelected) => {
                onSelected?.(dateSelected)
                setSelected(dateSelected)
            }}
        />
    )

    const onPress = () => {
        showBottomPopup({renderContent})
    }

    let otherStyle = {}
    if (error) otherStyle = styles.error
    if (disabled) otherStyle = styles.disabled

    return (
        <TouchableOpacity
            disabled={disabled}
            onPress={onInputPressed ?? onPress}
            style={[styles.container, otherStyle]}
        >
            {showIcon === 'left' ? (
                <IconVector
                    style={styles.iconCalendarLeft}
                    name="calendar-month-outline"
                    size={Sizes[6]}
                />
            ) : (
                <View />
            )}
            <Text style={[isEmpty(selected) ? {color: Colors.black_09} : {}]}>
                {isEmpty(selected) ? format : selected}
            </Text>
            {showIcon === 'right' ? (
                // <IconVector
                //     style={styles.iconCalendarRight}
                //     name="calendar-month-outline"
                //     size={Sizes[6]}
                // />
                <BaseIcon
                    source={ic_calendar_new}
                    size={20}
                    customStyle={styles.calendarIcon}
                />
            ) : (
                <View />
            )}
        </TouchableOpacity>
    )
}

export const DatePickerInput = memo(DatePickerInputTemp)

export default DatePickerInput

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        height: 44,
        borderRadius: 8,
        borderColor: Colors.black_06,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent:'flex-start',
        paddingHorizontal: 8,
        backgroundColor: Colors.black_01,
    },
    error: {
        borderColor: Colors.red_05,
    },
    disabled: {
        backgroundColor: Colors.black_05,
        borderWidth: 0,
    },
    iconCalendarRight: {
        marginLeft: Spacing[2],
    },
    iconCalendarLeft: {
        marginRight: Spacing[2],
    },
    calendarIcon: {
        position: 'absolute', 
        alignSelf: 'center', 
        right: 8
    },
})
