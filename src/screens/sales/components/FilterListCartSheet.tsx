import {
    ic_arrow_down,
    ic_calendar_new,
    ic_checkbox,
    ic_close_modal,
} from '@/assets'
import {Colors, formatDate} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {getStaffDetail} from '@/screens/setting/helpers'
import {Actionsheet, ScrollView} from 'native-base'
import React, {FC, memo, useEffect, useState} from 'react'
import {FlatList, StyleSheet, Text, View} from 'react-native'
import {getCategories} from '../helper'
import SelectSaleSheet from './SelectSaleSheet'
import SelectTimeSheet from './SelectTimeSheet'

interface Props {
    onPressedClose(): void
    onFilterSubmit(any): void
    filterValue: any
    displayGroup: any[]
    onSelectSale?(type: string): void
    warehouse: any[]
    sales: any[]
    showFilter: boolean
}

const init = {
    baseCartType: '',
    categoryId: '',
    pickCartStatus: '',
    staffId: '',
    saleAdminId: '',
    dateFrom: null,
    dateTo: null,
    platform: '',
}

interface IInitFilterValueClone {
    baseCartType?: string
    categoryId?: string
    pickCartStatus?: string
    staffId?: string
    saleAdminId?: string
    dateFrom?: string | null
    dateTo?: string | null
    platform?: string
}
const startDateDefault = new Date()
const endDateDefault = new Date()
startDateDefault.setDate(startDateDefault.getDate() - 6)
const formatDateWithTime = (date, timeString) => {
    return date.toISOString().split('T')[0] + timeString
}
const FilterListCartSheet: FC<Props> = (props) => {
    const {onPressedClose, onFilterSubmit} = props
    const [startDate, setStartDate] = useState<Date | null>(startDateDefault)
    const [endDate, setEndDate] = useState<Date | null>(endDateDefault)
    const [selectedSale, setSelectedSale] = useState({name: 'Tất cả', id: null})
    const [selectedSaleAdmin, setSelectedSaleAdmin] = useState({
        name: 'Tất cả',
        id: null,
    })
    const [showSelectSale, setShowSelectSale] = useState(false)
    const [selectedType, setSelectedType] = useState('staff')
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [currentTypeSelect, setCurrentTypeSelect] = useState('startDate')
    const [filterValueClone, setFilterValueClone] =
        useState<IInitFilterValueClone>(init)
    const [role, setRole] = useState('SALE')
    const [dataCategory, setDataCategory] = useState<any[]>([])
    useEffect(() => {
        getCategories().then(({response}) => {
            if (response && response.length > 0) {
                setDataCategory([
                    {id: 0, name: 'Tất cả'},
                    ...response.filter((item: any) => item.isUserCategory),
                ])
            }
        })
        if (props.filterValue.dateFrom) {
            const dateFrom = new Date(props.filterValue.dateFrom)
            // dateFrom.setDate(dateFrom.getDate() - 1)
            setStartDate(dateFrom)
        }
        if (props.filterValue.dateTo) {
            const dateTo = new Date(props.filterValue.dateTo)
            setEndDate(dateTo)
        }
    }, [])

    useEffect(() => {
        getStaffDetail().then((res) => {
            const role = res.staffType.code
            setRole(role)
        })
        setFilterValueClone(props.filterValue)
        if (props.filterValue.staffId == '') {
            setSelectedSale({name: 'Tất cả', id: null})
        }
        if (props.filterValue.saleAdminId == '') {
            setSelectedSaleAdmin({name: 'Tất cả', id: null})
        }
    }, [props.filterValue])

    useEffect(() => {
        if (props.showFilter) {
            getStaffDetail().then((res) => {
                const role = res.staffType.code
                setRole(role)
            })
            setFilterValueClone(props.filterValue)
            if (props.filterValue.staffId == '') {
                setSelectedSale({name: 'Tất cả', id: null})
            } else {
                const saleData = props.sales.find(
                    (sale) => sale.id == props.filterValue.staffId,
                ) || {name: 'Tất cả', id: null}
                setSelectedSale(saleData)
            }
            if (props.filterValue.saleAdminId == '') {
                setSelectedSaleAdmin({name: 'Tất cả', id: null})
            } else {
                const saleAdmin = props.sales.find(
                    (sale) => sale.id == props.filterValue.saleAdminId,
                ) || {name: 'Tất cả', id: null}
                setSelectedSaleAdmin(saleAdmin)
            }
            // if (props.filterValue.dateFrom) {
            //     setStartDate(new Date(props.filterValue.dateFrom))
            // }
            // if (props.filterValue.dateTo) {
            //     setEndDate(new Date(props.filterValue.dateTo))
            // }
        }
    }, [props.showFilter])

    const formatDateWithTime = (date, timeString) => {
        return date.toISOString().split('T')[0] + timeString
    }

    const handleFilterPress = () => {
        const adjustedStartDate = startDate ? new Date(startDate) : new Date()
        adjustedStartDate.setDate(adjustedStartDate.getDate() - 1)
        const data = {
            ...filterValueClone,
            dateFrom: startDate
                ? formatDateWithTime(adjustedStartDate, 'T17:00:00.000Z')
                : null,
            dateTo: endDate
                ? formatDateWithTime(endDate, 'T16:59:59.999Z')
                : null,
        }

        onFilterSubmit(data)
    }

    const onDateChange = (date) => {
        if (currentTypeSelect === 'startDate') {
            setStartDate(date)
            setFilterValueClone({
                ...filterValueClone,
                dateFrom: date?.toISOString().split('T')[0] + 'T17:00:00.000Z',
            })
        } else {
            setEndDate(date)
            const adjustedEndDate = new Date(date)
            adjustedEndDate.setDate(date.getDate())
            setFilterValueClone({
                ...filterValueClone,
                dateTo:
                    adjustedEndDate?.toISOString().split('T')[0] +
                    'T16:59:59.999Z',
            })
        }
        setShowDatePicker(false)
    }

    const onResetPress = () => {
        const startDateD = new Date(
            formatDateWithTime(startDateDefault, 'T17:00:00.000Z'),
        )
        startDateD.setDate(startDateD.getDate() - 1)
        const endDateD = new Date(
            formatDateWithTime(endDateDefault, 'T16:59:59.999Z'),
        )
        setFilterValueClone({
            ...init,
            dateFrom: formatDateWithTime(startDateDefault, 'T17:00:00.000Z'),
            dateTo: formatDateWithTime(endDateDefault, 'T16:59:59.999Z'),
        })
        setSelectedSaleAdmin({name: 'Tất cả', id: null})
        setSelectedSale({name: 'Tất cả', id: null})
        setStartDate(startDateD)
        setEndDate(endDateD)
        const data = {
            ...filterValueClone,
            dateFrom: formatDateWithTime(startDateD, 'T17:00:00.000Z'),
            dateTo: formatDateWithTime(endDateDefault, 'T16:59:59.999Z'),
        }
        onFilterSubmit(data)
    }
    const renderSelectSale = () => {
        return (
            <Actionsheet
                isOpen={showSelectSale}
                onClose={() => {
                    setShowSelectSale(false)
                }}
            >
                <SelectSaleSheet
                    dataSales={props.sales}
                    type={selectedType}
                    selectedSale={filterValueClone.staffId}
                    selectedSaleAdmin={filterValueClone.saleAdminId}
                    onSelectSale={(sale) => {
                        if (selectedType === 'staff') {
                            setFilterValueClone({
                                ...filterValueClone,
                                staffId: sale.id,
                            })
                            setSelectedSale(sale)
                        } else {
                            setFilterValueClone({
                                ...filterValueClone,
                                saleAdminId: sale.id,
                            })
                            setSelectedSaleAdmin(sale)
                        }
                        setShowSelectSale(false)
                    }}
                />
            </Actionsheet>
        )
    }
    const renderSelectTimeSheet = () => {
        return (
            <Actionsheet
                isOpen={showDatePicker}
                onClose={() => {
                    setShowDatePicker(false)
                }}
            >
                <SelectTimeSheet
                    onSelectDate={onDateChange}
                    onClose={() => {
                        setShowDatePicker(false)
                    }}
                />
            </Actionsheet>
        )
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10, height: '100%'}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Bộ lọc</Text>
                    <BaseTouchable
                        onPress={() => onPressedClose()}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Text
                        style={[
                            styles.summaryText,
                            {marginTop: 12, fontWeight: '500'},
                        ]}
                    >
                        Chọn nhân viên sale
                    </Text>
                    <BaseTouchable
                        style={styles.select}
                        onPress={() => {
                            setSelectedType('staff')
                            setShowSelectSale(true)
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: selectedSale.id
                                    ? Colors.text3
                                    : Colors.text4,
                            }}
                        >
                            {selectedSale.id ? selectedSale.name : 'Chọn'}
                        </Text>
                        <BaseIcon size={12} source={ic_arrow_down} />
                    </BaseTouchable>
                    <View
                        style={{
                            height: 1,
                            backgroundColor: Colors.backgroundColor2,
                            width: '100%',
                            marginVertical: 12,
                        }}
                    />

                    {role !== 'SALE' && (
                        <>
                            <Text
                                style={[
                                    styles.summaryText,
                                    {fontWeight: '500'},
                                ]}
                            >
                                Chọn nhân viên sale-admin
                            </Text>
                            <BaseTouchable
                                style={{
                                    height: 46,
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: Colors.border2,
                                    marginTop: 4,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: 12,
                                }}
                                onPress={() => {
                                    setSelectedType('admin')
                                    setShowSelectSale(true)
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '400',
                                        color: selectedSaleAdmin.id
                                            ? Colors.text3
                                            : Colors.text4,
                                    }}
                                >
                                    {selectedSaleAdmin.id
                                        ? selectedSaleAdmin.name
                                        : 'Chọn'}
                                </Text>
                                <BaseIcon size={12} source={ic_arrow_down} />
                            </BaseTouchable>

                            <View
                                style={{
                                    height: 1,
                                    backgroundColor: Colors.backgroundColor2,
                                    width: '100%',
                                    marginVertical: 12,
                                }}
                            />
                        </>
                    )}
                    <>
                        <Text>Nền tảng</Text>
                        <View style={styles.spacing} />
                        <View style={styles.containerRow}>
                            {[
                                {id: '', title: 'Tất cả'},
                                {id: 'WEB', title: 'Web'},
                                {id: 'MOBILE', title: 'Mobile'},
                            ].map((item) => {
                                console.log(
                                    'filterValueClone.platform',
                                    filterValueClone.platform,
                                    item.id,
                                )
                                return (
                                    <BaseTouchable
                                        key={item.id}
                                        style={[
                                            styles.buttonFilter,
                                            filterValueClone.platform ===
                                            item.id
                                                ? styles.buttonFilterActive
                                                : {},
                                        ]}
                                        onPress={() => {
                                            setFilterValueClone({
                                                ...filterValueClone,
                                                platform: item.id,
                                            })
                                        }}
                                    >
                                        {filterValueClone.platform ===
                                        item.id ? (
                                            <View style={styles.checked}>
                                                <BaseIcon
                                                    size={12}
                                                    source={ic_checkbox}
                                                />
                                            </View>
                                        ) : (
                                            <View />
                                        )}
                                        <Text
                                            style={[
                                                styles.buttonTitle,
                                                filterValueClone.platform ===
                                                item.id
                                                    ? styles.buttonTitleActive
                                                    : {},
                                            ]}
                                        >
                                            {item.title}
                                        </Text>
                                    </BaseTouchable>
                                )
                            })}
                        </View>
                        <View style={styles.line} />
                    </>

                    <>
                        <Text>Loại đơn đặt</Text>
                        <View style={{height: 8}} />
                        <FlatList
                            data={[
                                {id: '', title: 'Tất cả'},
                                {id: 'MAIN', title: 'Đơn hàng chính'},
                                // {id: 'DEMO', title: 'Đơn hàng mẫu'},
                                // {id: 'SUGGEST', title: 'Đơn hàng gợi ý'},
                                {id: 'PICK', title: 'Đơn hàng soạn hộ'},
                            ]}
                            numColumns={3}
                            contentContainerStyle={{
                                gap: 8,
                            }}
                            columnWrapperStyle={
                                {
                                    // justifyContent: 'space-between',
                                }
                            }
                            renderItem={({item}) => {
                                if (item.id === null) {
                                    return <View style={{width: '32%'}} />
                                }
                                return (
                                    <BaseTouchable
                                        style={{
                                            height: 34,
                                            borderWidth: 1,
                                            marginRight: 6,
                                            borderColor:
                                                filterValueClone.baseCartType ==
                                                item.id
                                                    ? Colors.orange
                                                    : Colors.border2,
                                            marginTop: 8,
                                            borderRadius: 8,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            overflow: 'hidden',
                                            width: '32%',
                                        }}
                                        onPress={() => {
                                            setFilterValueClone({
                                                ...filterValueClone,
                                                baseCartType: item.id,
                                            })
                                        }}
                                    >
                                        {filterValueClone.baseCartType ==
                                            item.id ||
                                        (filterValueClone.baseCartType == '' &&
                                            item.id == '') ? (
                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    top: -1,
                                                    right: -1,
                                                    borderTopRightRadius: 8,
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                <BaseIcon
                                                    size={12}
                                                    source={ic_checkbox}
                                                />
                                            </View>
                                        ) : null}
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                                color:
                                                    filterValueClone.baseCartType ==
                                                    item.id
                                                        ? Colors.orange
                                                        : Colors.text3,
                                            }}
                                        >
                                            {item.title}
                                        </Text>
                                    </BaseTouchable>
                                )
                            }}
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
                    <>
                        <Text>Ngành hàng</Text>
                        <View style={{height: 8}} />
                        <FlatList
                            // data={[
                            //     {id: 0, name: 'Tất cả'},
                            //     ...props.displayGroup,
                            // ]}
                            data={dataCategory}
                            numColumns={3}
                            contentContainerStyle={{
                                gap: 8,
                            }}
                            columnWrapperStyle={
                                {
                                    // justifyContent: 'space-between',
                                }
                            }
                            renderItem={({item}) => {
                                if (item.id === null) {
                                    return <View style={{width: '32%'}} />
                                }
                                return (
                                    <BaseTouchable
                                        style={{
                                            height: 34,
                                            borderWidth: 1,
                                            marginRight: 6,
                                            borderColor:
                                                filterValueClone.categoryId ==
                                                    item.name ||
                                                (filterValueClone.categoryId ==
                                                    '' &&
                                                    item.name == 'Tất cả')
                                                    ? Colors.orange
                                                    : Colors.border2,
                                            marginTop: 8,
                                            borderRadius: 8,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            overflow: 'hidden',
                                            width: '32%',
                                        }}
                                        onPress={() => {
                                            setFilterValueClone({
                                                ...filterValueClone,
                                                categoryId:
                                                    item.name == 'Tất cả'
                                                        ? ''
                                                        : item.name,
                                            })
                                        }}
                                    >
                                        {(filterValueClone.categoryId ==
                                            item.name ||
                                            (filterValueClone.categoryId ==
                                                '' &&
                                                item.name == 'Tất cả')) && (
                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    top: -1,
                                                    right: -1,
                                                    borderTopRightRadius: 8,
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                <BaseIcon
                                                    size={12}
                                                    source={ic_checkbox}
                                                />
                                            </View>
                                        )}
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: '400',
                                                color:
                                                    filterValueClone.categoryId ==
                                                        item.name ||
                                                    (filterValueClone.categoryId ==
                                                        '' &&
                                                        item.name == 'Tất cả')
                                                        ? Colors.orange
                                                        : Colors.text3,
                                            }}
                                        >
                                            {item?.name}
                                        </Text>
                                    </BaseTouchable>
                                )
                            }}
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
                                    setCurrentTypeSelect('startDate')
                                    setShowDatePicker(true)
                                }}
                            >
                                <View
                                    style={{
                                        height: 36,
                                        borderRadius: 8,
                                        borderWidth: 1,
                                        borderColor: Colors.border2,
                                        flexDirection: 'row-reverse',
                                        paddingHorizontal: 12,
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: 12,
                                    }}
                                >
                                    <View
                                        style={{flexDirection: 'row', gap: 4}}
                                    >
                                        {startDate && (
                                            <BaseTouchable
                                                onPress={() => {
                                                    setStartDate(null)
                                                }}
                                                style={{
                                                    padding: 4,
                                                    paddingTop: 3,
                                                }}
                                            >
                                                <BaseIcon
                                                    source={ic_close_modal}
                                                    size={16}
                                                />
                                            </BaseTouchable>
                                        )}
                                        <BaseIcon
                                            source={ic_calendar_new}
                                            size={20}
                                        />
                                    </View>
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
                                    setCurrentTypeSelect('endDate')
                                    setShowDatePicker(true)
                                }}
                            >
                                <View
                                    style={{
                                        height: 36,
                                        borderRadius: 8,
                                        borderColor: Colors.border2,
                                        borderWidth: 1,
                                        flexDirection: 'row-reverse',
                                        paddingHorizontal: 12,
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: 12,
                                    }}
                                >
                                    <View
                                        style={{flexDirection: 'row', gap: 4}}
                                    >
                                        {endDate && (
                                            <BaseTouchable
                                                onPress={() => {
                                                    setEndDate(null)
                                                }}
                                                style={{
                                                    padding: 4,
                                                    paddingTop: 3,
                                                }}
                                            >
                                                <BaseIcon
                                                    source={ic_close_modal}
                                                    size={16}
                                                />
                                            </BaseTouchable>
                                        )}
                                        <BaseIcon
                                            source={ic_calendar_new}
                                            size={20}
                                        />
                                    </View>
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
                                            ? formatDate(endDate, 'dd/MM/yyyy')
                                            : 'Chọn'}
                                    </Text>
                                </View>
                            </BaseTouchable>
                        </View>
                    </View>
                </ScrollView>
                <View
                    style={{
                        backgroundColor: Colors.backgroundColor2,
                        height: 1,
                        marginTop: 4,
                        marginBottom: 8,
                        position: 'absolute',
                        bottom: 0,
                        width: '100%',
                    }}
                />
                <View
                    style={{
                        flexDirection: 'row',
                        paddingTop: 12,
                        paddingBottom: 24, // Added bottom padding to avoid overlap with navigation bar
                        gap: 12,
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
            </View>
            {renderSelectSale()}
            {renderSelectTimeSheet()}
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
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
    buttonFilter: {
        height: 34,
        borderWidth: 1,
        marginRight: 6,
        borderColor: Colors.border2,
        marginTop: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        width: '32%',
    },
    buttonFilterActive: {
        borderColor: Colors.orange,
    },
    buttonTitle: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text3,
    },
    buttonTitleActive: {
        color: Colors.orange,
    },
    checked: {
        position: 'absolute',
        top: -1,
        right: -1,
        borderTopRightRadius: 8,
        overflow: 'hidden',
    },
    containerRow: {
        flexDirection: 'row',
    },
    spacing: {
        height: 12,
    },
    line: {
        backgroundColor: Colors.backgroundColor2,
        height: 1,
        marginTop: 12,
        marginBottom: 16,
    },
    select: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        marginTop: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
    },
})

export default memo(FilterListCartSheet)
