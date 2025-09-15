import React from 'react'
import {ic_calendar_new, ic_close_modal} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet} from 'react-native'
import ChipGroupList from './ChipGroupList'
import DatePicker from 'react-native-date-picker'

interface Props {
    onPressedClose(): void
    onFilterSubmit(any): void
    cartType?: any
    categories?: any
    orderStatus?: any
    initFilter?: any
    isOpen: boolean
}

const startDateDefault = new Date()
const endDateDefault = new Date()
startDateDefault.setDate(startDateDefault.getDate() - 6)
const formatDateWithTime = (date, timeString) => {
    return date.toISOString().split('T')[0] + timeString
}

const OrderFilterSheet: FC<Props> = (props) => {
    const {
        onPressedClose,
        cartType,
        categories,
        orderStatus,
        onFilterSubmit,
        initFilter,
        isOpen,
    } = props
    console.log('initFilterdsdsd', initFilter)
    const [statusIndex, setStatusIndex] = useState(
        orderStatus?.selectedIndex ? orderStatus.selectedIndex + 1 : 0,
    )
    const [cartTypeIndex, setCartTypeIndex] = useState(
        cartType?.selectedIndex ? cartType.selectedIndex + 1 : 0,
    )
    const [categoryIndex, setCategoryIndex] = useState(
        categories?.selectedIndex ? categories.selectedIndex + 1 : 0,
    )
    const transformCartType = cartType ? ['Tất cả'].concat(cartType.list) : null
    const transformCategories = categories
        ? ['Tất cả'].concat(categories.list)
        : null
    const transformStatuses = orderStatus
        ? ['Tất cả'].concat(orderStatus.list)
        : null
    const [startDate, setStartDate] = useState(startDateDefault)
    const [endDate, setEndDate] = useState(endDateDefault)
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [showEndDatePicker, setShowEndDatePicker] = useState(false)

    useEffect(() => {}, [])

    const handleFilterPress = () => {
        const adjustedStartDate = startDate ? new Date(startDate) : new Date()
        adjustedStartDate.setDate(adjustedStartDate.getDate() - 1)
        const adjustedEndDate = endDate ? new Date(endDate) : new Date()
        adjustedEndDate.setDate(adjustedEndDate.getDate() - 1)
        onFilterSubmit({
            statusIndex:
                orderStatus && statusIndex > 0 ? statusIndex - 1 : null,
            cartTypeIndex:
                transformCartType && cartTypeIndex > 0
                    ? cartTypeIndex - 1
                    : null,
            categoryIndex:
                categories && categoryIndex > 0 ? categoryIndex - 1 : null,
            startDate: new Date(
                formatDateWithTime(adjustedStartDate, 'T17:00:00.000Z'),
            ),
            endDate: new Date(
                formatDateWithTime(adjustedEndDate, 'T16:59:59.999Z'),
            ),
        })
    }

    const handleClose = () => {
        // ! code following current logic (just added initFilter)

        // Khi press X hoặc vuốt xuống thì sẽ vào hàm này. Hàm này xử lý set lại giá trị ban đầu cho các biến
        // Việc + - 1 tính toán ở ngoài không tính ở đây
        onPressedClose()
        if (initFilter) {
            const statusIndex = initFilter.statusIndex
                ? initFilter.statusIndex
                : 0
            const cartTypeIndex = initFilter.cartTypeIndex
                ? initFilter.cartTypeIndex
                : 0
            const categoryIndex = initFilter.categoryIndex
                ? initFilter.categoryIndex
                : 0
            setStatusIndex(statusIndex)
            setCartTypeIndex(cartTypeIndex)
            setCategoryIndex(categoryIndex)
            if (initFilter.startDate) {
                setStartDate(initFilter.startDate)
            }
            if (initFilter.endDate) {
                setEndDate(initFilter.endDate)
            }
        }
    }

    const onDateChange = (date) => {
        setStartDate(date)
    }

    const onEndDateChange = (date) => {
        setEndDate(date)
    }

    const onResetPress = () => {
        const adjustedEndDate = endDateDefault
            ? new Date(endDateDefault)
            : new Date()
        adjustedEndDate.setDate(adjustedEndDate.getDate() - 1)
        const adjustedStartDate = startDateDefault
            ? new Date(startDateDefault)
            : new Date()
        adjustedStartDate.setDate(adjustedStartDate.getDate() - 1)
        setStatusIndex(0)
        setCartTypeIndex(0)
        setCategoryIndex(0)
        setStartDate(startDateDefault)
        setEndDate(endDateDefault)
        onFilterSubmit({
            statusIndex: null,
            cartTypeIndex: null,
            categoryIndex: null,
            startDate: new Date(
                formatDateWithTime(adjustedStartDate, 'T17:00:00.000Z'),
            ),
            endDate: new Date(
                formatDateWithTime(adjustedEndDate, 'T16:59:59.999Z'),
            ),
        })
    }
    return (
        // Move actionsheet to inside to sync control component
        <Actionsheet isOpen={isOpen} onClose={handleClose}>
            <Actionsheet.Content style={styles.sheetContent}>
                <View style={[styles.sheetWrapper, {gap: 10}]}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>Bộ lọc</Text>
                            <BaseTouchable
                                onPress={handleClose}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <View style={{height: 16}} />

                        {/* TODO: implement selection change */}
                        {orderStatus && (
                            <>
                                <Text>Trạng thái</Text>
                                <View style={{height: 8}} />
                                <ChipGroupList
                                    data={transformStatuses}
                                    initialSelected={statusIndex}
                                    onChangeSelection={(index) =>
                                        setStatusIndex(index)
                                    }
                                    key={statusIndex}
                                />
                                <View style={{height: 12}} />
                                <View
                                    style={{
                                        backgroundColor:
                                            Colors.backgroundColor2,
                                        height: 1,
                                        marginTop: 4,
                                        marginBottom: 8,
                                    }}
                                />
                                <View style={{height: 12}} />
                            </>
                        )}

                        {/* TODO: implement selection change */}
                        {cartType && (
                            <>
                                <Text>Loại đơn hàng</Text>
                                <View style={{height: 8}} />
                                <ChipGroupList
                                    data={transformCartType}
                                    initialSelected={cartTypeIndex}
                                    onChangeSelection={(index) =>
                                        setCartTypeIndex(index)
                                    }
                                    key={cartTypeIndex}
                                />
                                <View style={{height: 12}} />
                                <View
                                    style={{
                                        backgroundColor:
                                            Colors.backgroundColor2,
                                        height: 1,
                                        marginTop: 4,
                                        marginBottom: 8,
                                    }}
                                />
                                <View style={{height: 12}} />
                            </>
                        )}

                        {/* TODO: implement selection change */}
                        {categories && (
                            <>
                                <Text>Ngành hàng</Text>
                                <View style={{height: 8}} />
                                <ChipGroupList
                                    data={transformCategories}
                                    initialSelected={categoryIndex}
                                    onChangeSelection={(index) =>
                                        setCategoryIndex(index)
                                    }
                                    key={categoryIndex}
                                />
                                <View style={{height: 12}} />
                                <View
                                    style={{
                                        backgroundColor:
                                            Colors.backgroundColor2,
                                        height: 1,
                                        marginTop: 4,
                                        marginBottom: 8,
                                    }}
                                />
                            </>
                        )}
                        <View
                            style={{
                                marginVertical: 12,
                                flexDirection: 'row',
                                gap: 12,
                            }}
                        >
                            <View
                                style={{
                                    flex: 1,
                                    flexDirection: 'column',
                                    gap: 4,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                    }}
                                >
                                    Ngày bắt đầu
                                </Text>
                                <BaseTouchable
                                    onPress={() => {
                                        setShowEndDatePicker(false)
                                        setShowDatePicker(true)
                                    }}
                                >
                                    <View
                                        style={{
                                            height: 36,
                                            borderRadius: 8,
                                            borderWidth: 1,
                                            borderColor: showDatePicker
                                                ? Colors.orange
                                                : Colors.border2,
                                            flexDirection: 'row-reverse',
                                            paddingHorizontal: 12,
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 12,
                                        }}
                                    >
                                        <BaseIcon
                                            source={ic_calendar_new}
                                            size={20}
                                        />
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                                color: startDate
                                                    ? Colors.text3
                                                    : Colors.text2,
                                            }}
                                        >
                                            {startDate
                                                ? formatDate(
                                                      startDate,
                                                      'dd/MM/yyyy',
                                                  )
                                                : 'Chọn'}
                                        </Text>
                                    </View>
                                </BaseTouchable>
                            </View>
                            <View
                                style={{
                                    flex: 1,
                                    flexDirection: 'column',
                                    gap: 4,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                    }}
                                >
                                    Ngày kết thúc
                                </Text>
                                <BaseTouchable
                                    onPress={() => {
                                        setShowDatePicker(false)
                                        setShowEndDatePicker(true)
                                    }}
                                >
                                    <View
                                        style={{
                                            height: 36,
                                            borderRadius: 8,
                                            borderColor: showEndDatePicker
                                                ? Colors.orange
                                                : Colors.border2,
                                            borderWidth: 1,
                                            flexDirection: 'row-reverse',
                                            paddingHorizontal: 12,
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 12,
                                        }}
                                    >
                                        <BaseIcon
                                            source={ic_calendar_new}
                                            size={20}
                                        />
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                                color: endDate
                                                    ? Colors.text3
                                                    : Colors.text2,
                                            }}
                                        >
                                            {endDate
                                                ? formatDate(
                                                      endDate,
                                                      'dd/MM/yyyy',
                                                  )
                                                : 'Chọn'}
                                        </Text>
                                    </View>
                                </BaseTouchable>
                            </View>
                        </View>
                        {/* React Native Date Picker go here */}
                        {showDatePicker && (
                            <DatePicker
                                style={{flex: 1, width: WidthScreen}}
                                date={startDate || new Date()}
                                maximumDate={endDate || new Date()}
                                mode="date"
                                locale="vi"
                                onDateChange={onDateChange}
                                theme={'light'}
                            />
                        )}
                        {showEndDatePicker && (
                            <DatePicker
                                style={{flex: 1, width: WidthScreen}}
                                date={endDate || new Date()}
                                minimumDate={
                                    startDate || new Date('2000-01-01')
                                }
                                maximumDate={new Date()}
                                mode="date"
                                locale="vi"
                                onDateChange={onEndDateChange}
                                theme={'light'}
                            />
                        )}

                        <View
                            style={{
                                backgroundColor: Colors.backgroundColor2,
                                height: 1,
                                marginTop: 4,
                                marginBottom: 8,
                            }}
                        />
                        <View
                            style={{
                                paddingTop: 12,
                                flexDirection: 'row',
                                gap: 12,
                                paddingBottom: 12,
                            }}
                        >
                            <BaseTouchable
                                style={[
                                    styles.bottomButton,
                                    {backgroundColor: Colors.backgroundColor2},
                                ]}
                                onPress={onResetPress}
                            >
                                <Text
                                    style={{
                                        fontSize: 16,
                                        fontWeight: '500',
                                        color: Colors.text3,
                                    }}
                                >
                                    Đặt lại
                                </Text>
                            </BaseTouchable>
                            <BaseTouchable
                                style={[
                                    styles.bottomButton,
                                    {backgroundColor: Colors.orange},
                                ]}
                                onPress={handleFilterPress}
                            >
                                <Text
                                    style={{
                                        fontSize: 16,
                                        fontWeight: '500',
                                        color: Colors.white,
                                    }}
                                >
                                    Lọc
                                </Text>
                            </BaseTouchable>
                        </View>
                        <View style={{height: 50}} />
                    </ScrollView>
                </View>
            </Actionsheet.Content>
        </Actionsheet>
    )
}

const styles = StyleSheet.create({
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

export default memo(OrderFilterSheet)
