import {ic_calendar_new, ic_close_modal} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet} from 'react-native'
import ChipGroupList from '../../managerSetting/components/ChipGroupList'
import DatePicker from 'react-native-date-picker'

interface Props {
    onPressedClose(): void
    onFilterSubmit(any): void
    cartType?: any
    categories?: any
    orderStatus?: any
}

const OrderFilterSheet: FC<Props> = (props) => {
    const {onPressedClose, cartType, categories, orderStatus, onFilterSubmit} =
        props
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
    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

    useEffect(() => {}, [])

    const handleFilterPress = () => {
        onFilterSubmit({
            statusIndex:
                orderStatus && statusIndex > 0 ? statusIndex - 1 : null,
            cartTypeIndex:
                transformCartType && cartTypeIndex > 0
                    ? cartTypeIndex - 1
                    : null,
            categoryIndex:
                categories && categoryIndex > 0 ? categoryIndex - 1 : null,
            startDate: startDate,
            endDate: endDate,
        })
    }

    const onDateChange = (date) => {
        setStartDate(date)
    }

    const onEndDateChange = (date) => {
        setEndDate(date)
    }

    const onResetPress = () => {
        setStatusIndex(0)
        setCartTypeIndex(0)
        setCategoryIndex(0)
        setStartDate(null)
        setEndDate(null)
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <ScrollView>
                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Bộ lọc</Text>
                        <BaseTouchable
                            onPress={() => onPressedClose()}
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
                            />
                            <View style={{height: 12}} />
                            <View
                                style={{
                                    backgroundColor: Colors.backgroundColor2,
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
                            <Text>Loại đơn đặt</Text>
                            <View style={{height: 8}} />
                            <ChipGroupList
                                data={transformCartType}
                                initialSelected={cartTypeIndex}
                                onChangeSelection={(index) =>
                                    setCartTypeIndex(index)
                                }
                            />
                            <View style={{height: 12}} />
                            <View
                                style={{
                                    backgroundColor: Colors.backgroundColor2,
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
                            />
                            <View style={{height: 12}} />
                            {/* <View style={{backgroundColor: Colors.backgroundColor2, height: 1, marginTop: 4, marginBottom: 8}}/> */}
                        </>
                    )}
                    {/* React Native Date Picker go here */}

                    <View
                        style={{
                            backgroundColor: Colors.backgroundColor2,
                            height: 1,
                            marginTop: 4,
                            marginBottom: 8,
                        }}
                    />
                    <View
                        style={{paddingTop: 12, flexDirection: 'row', gap: 12}}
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
                </ScrollView>
            </View>
        </Actionsheet.Content>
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
