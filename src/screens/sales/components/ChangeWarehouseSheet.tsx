import {
    ic_alert,
    ic_arrow_down,
    ic_calendar_new,
    ic_close_modal,
} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from 'react-native'
import SelectSaleSheet from './SelectSaleSheet'

interface Props {
    onClose?(): void
    onConfirm?(data: any): void
    selectedChangeWarehouse?: any
    sales: any[]
    warehouse: any[]
}

const ChangeWarehouseSheet: FC<Props> = (props) => {
    const [selectedWarehouse, setSelectedWarehouse] = useState({
        name: 'Tất cả',
        id: null,
    })
    const [selectedSale, setSelectedSale] = useState({
        name: 'Tất cả',
        id: null,
    })
    const [selectedSaleAdmin, setSelectedSaleAdmin] = useState({
        name: 'Tất cả',
        id: null,
    })
    const [showSelectSale, setShowSelectSale] = useState(false)
    const [selectedType, setSelectedType] = useState('staff')
    useEffect(() => {
        if (props.selectedChangeWarehouse) {
            setSelectedWarehouse(props.selectedChangeWarehouse.warehouse)
            setSelectedSale(props.selectedChangeWarehouse.sale)
            setSelectedSaleAdmin(props.selectedChangeWarehouse.admin)
        }
    }, [props.selectedChangeWarehouse])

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
                    dataWarehouse={props.warehouse}
                    type={selectedType}
                    selectedSale={selectedSale.id}
                    selectedSaleAdmin={selectedSaleAdmin.id}
                    selectedWarehouse={selectedWarehouse.id}
                    onSelectSale={(sale) => {
                        if (selectedType === 'staff') {
                            setSelectedSale(sale)
                        } else if (selectedType === 'admin') {
                            setSelectedSaleAdmin(sale)
                        } else {
                            setSelectedWarehouse(sale)
                        }
                        setShowSelectSale(false)
                    }}
                    isHiddenTotal={true}
                />
            </Actionsheet>
        )
    }
    const reset = () => {
        if (props.selectedChangeWarehouse) {
            setSelectedWarehouse(props.selectedChangeWarehouse.warehouse)
            setSelectedSale(props.selectedChangeWarehouse.sale)
            setSelectedSaleAdmin(props.selectedChangeWarehouse.admin)
        }
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>
                        Thay đổi kho/người phụ trách
                    </Text>
                    <BaseTouchable
                        onPress={() => {
                            props.onClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
                    ]}
                >
                    Chọn nhân viên sale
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
                        marginTop: 12,
                    }}
                />
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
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
                            color: selectedSale.id
                                ? Colors.text3
                                : Colors.text4,
                        }}
                    >
                        {selectedSaleAdmin.id ? selectedSaleAdmin.name : 'Chọn'}
                    </Text>
                    <BaseIcon size={12} source={ic_arrow_down} />
                </BaseTouchable>
                <View
                    style={{
                        height: 1,
                        backgroundColor: Colors.backgroundColor2,
                        width: '100%',
                        marginTop: 12,
                    }}
                />
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
                    ]}
                >
                    Kho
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
                        setSelectedType('warehouse')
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
                        {selectedWarehouse.id ? selectedWarehouse.name : 'Chọn'}
                    </Text>
                    <BaseIcon size={12} source={ic_arrow_down} />
                </BaseTouchable>
                <View
                    style={{
                        height: 1,
                        backgroundColor: Colors.backgroundColor2,
                        width: '100%',
                        marginTop: 12,
                    }}
                />
                <View
                    style={{
                        flexDirection: 'row',
                        paddingTop: 12,
                        gap: 12,
                        marginTop: 12,
                    }}
                >
                    <BaseTouchable
                        style={[
                            styles.bottomButton,
                            {backgroundColor: Colors.backgroundColor2},
                        ]}
                        onPress={() => {
                            reset()
                        }}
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
                        onPress={() => {
                            props.onConfirm?.({
                                warehouse: selectedWarehouse,
                                sale: selectedSale,
                                admin: selectedSaleAdmin,
                            })
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '500',
                                color: Colors.white,
                            }}
                        >
                            Đồng ý
                        </Text>
                    </BaseTouchable>
                </View>
            </View>
            {renderSelectSale()}
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12, // Optional, to add some spacing between buttons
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
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
})

export default memo(ChangeWarehouseSheet)
