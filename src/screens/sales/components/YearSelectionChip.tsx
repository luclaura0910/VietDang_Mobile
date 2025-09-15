import {ic_arrow_down, ic_arrow_down2, ic_close_modal} from '@/assets'
import {Colors, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import WheelPicker from '@quidone/react-native-wheel-picker'
import {debounce} from 'lodash'
import {Actionsheet, HStack} from 'native-base'
import React, {memo, useEffect, useState} from 'react'
import {StyleSheet, Text, View} from 'react-native'

const rangeNumberArray = (start, end, step = 1) => {
    let output: number[] = []
    if (typeof end === 'undefined') {
        end = start
        start = 0
    }
    for (let i = start; i <= end; i += step) {
        output.push(i)
    }
    return output
}

const YearSelectionChip = (props) => {
    const {currentValue, setCurrentValue} = props
    const [currentYear, setCurrentYear] = useState<number>(currentValue)
    const [showPicker, setShowPicker] = useState<boolean>(false)

    const yearArr = rangeNumberArray(2000, new Date().getFullYear())
    const yearData = yearArr.map((index) => {
        return {value: index, label: index.toString()}
    })

    const renderYearPickerSheet = () => {
        return (
            <Actionsheet
                isOpen={showPicker}
                onClose={() => setShowPicker(false)}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Chọn thời gian</Text>
                        <BaseTouchable
                            onPress={() => {
                                setShowPicker(false)
                            }}
                            customStyle={styles.closeButton}
                        >
                            <BaseIcon source={ic_close_modal} size={24} />
                        </BaseTouchable>
                    </View>
                    <WheelPicker
                        width={WidthScreen / 2}
                        data={yearData}
                        itemHeight={30}
                        value={currentYear}
                        onValueChanged={(data) => {
                            setCurrentYear(data.item.value)
                        }}
                        onValueChanging={(data) => {
                            setCurrentYear(data.item.value)
                        }}
                    />
                    <HStack
                        style={{
                            alignItems: 'center',
                            backgroundColor: Colors.white,
                            padding: 12,
                            justifyContent: 'space-between',
                        }}
                    >
                        <BaseTouchable
                            onPress={() => {
                                setShowPicker(false)
                                setCurrentValue(currentYear)
                                console.log('currentYearssssssss', currentYear)
                            }}
                            style={[
                                styles.button,
                                {
                                    backgroundColor: Colors.orange,
                                    borderRadius: 12,
                                },
                            ]}
                        >
                            <Text style={styles.confirmText}>OK</Text>
                        </BaseTouchable>
                    </HStack>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    return (
        <BaseTouchable
            style={styles.yearContainer}
            onPress={debounce(() => setShowPicker(true), 300)}
        >
            <Text style={styles.yearText}>{`Năm ${currentValue}`}</Text>
            <BaseIcon source={ic_arrow_down2} size={10} />
            {showPicker && renderYearPickerSheet()}
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        backgroundColor: 'white',
        padding: 12,
        elevation: 1,
        shadowColor: 'black',
        shadowRadius: 1,
        shadowOpacity: 0.1,
        shadowOffset: {width: 0, height: 0},
    },
    yearContainer: {
        height: 24,
        borderRadius: 12,
        borderColor: Colors.border2,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
        gap: 4,
    },
    yearText: {
        fontSize: 10,
        fontWeight: '400',
        color: Colors.text3,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 0,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        gap: 12,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
        width: '100%',
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: Colors.text3,
        lineHeight: 30,
    },
    closeButton: {
        padding: 8,
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
})

export default YearSelectionChip
