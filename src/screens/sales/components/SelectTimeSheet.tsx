import {
    dotLine,
    icCart,
    icProgress,
    ic_calendar_new,
    ic_close_modal,
} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List, VStack} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'
import DatePicker from 'react-native-date-picker'

interface Props {
    onSelectDate: (date: Date) => void
    onClose: () => void
}

const SelectTimeSheet: FC<Props> = (props) => {
    const [date, setDate] = useState(new Date())
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>Chọn thời gian</Text>
                <BaseTouchable
                    onPress={() => {
                        props.onClose()
                    }}
                    customStyle={styles.closeButton}
                >
                    <BaseIcon source={ic_close_modal} size={24} />
                </BaseTouchable>
            </View>
            <DatePicker
                // minimumDate={new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)} // 10 days ago
                maximumDate={new Date(Date.now() + 24 * 60 * 60 * 1000)} // 1 day from now
                mode="date"
                date={date}
                onDateChange={setDate}
                theme={'light'}
            />
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    justifyContent: 'space-between',
                }}
            >
                <BaseTouchable
                    style={[
                        styles.button,
                        {
                            backgroundColor: Colors.orange,
                            borderRadius: 12,
                        },
                    ]}
                    onPress={() => {
                        props.onSelectDate(date)
                    }}
                >
                    <Text style={styles.confirmText}>OK</Text>
                </BaseTouchable>
            </HStack>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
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
    txtTitle: {
        color: '#121212',
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
    },
    buttonContainer: {
        height: 45,
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        paddingLeft: 12,
        borderColor: '#F5F5F5',
        backgroundColor: '#F5F5F5',
    },
    container: {
        flex: 1,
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
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(SelectTimeSheet)
