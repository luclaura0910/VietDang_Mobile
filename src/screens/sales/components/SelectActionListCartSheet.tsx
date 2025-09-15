import {ic_calendar_new, ic_close_modal} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'
import CancelActionSheet from './CancelActionSheet'
import ConfirmActionSheet from './ConfirmActionSheet'
import DemandCaptureSheet from './DemandCaptureSheet'
import ChangeWarehouseSheet from './ChangeWarehouseSheet'
import {Authentication} from '@/core'
import {getStaffDetail} from '@/screens/setting/helpers'

interface Props {
    onClose?(): void
    selectedItem: any
    handleSyncOrder?: () => void
    handleRewriteOrder?: () => void
    handleCancelOrder?: (text: string) => void
    handleCaptureDemand?: (text: string) => void
    handleCancelDemand?: (text: string) => void
    handleChangeWarehouse?: (data: any) => void
    selectedChangeWarehouse?: any
    sales: any[]
    warehouse: any[]
}

const SelectActionListCartSheet: FC<Props> = (props) => {
    const DATA_DEFAULT = [
        {title: 'Đồng bộ', value: 'DONG_BO'},
        {title: 'Huỷ đơn hàng', value: 'CANCEL'},
        {title: 'Ghi nhận nhu cầu', value: 'DEMAND_CAPTURE'},
        {title: 'Huỷ ghi nhận nhu cầu', value: 'CANCEL_DEMAND_CAPTURE'},
        {title: 'Soạn hộ lại đơn', value: 'REWRITE_ORDER'},
        {
            title: 'Thay đổi kho/ người phụ trách',
            value: 'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
        },
    ]
    const {onClose} = props
    const [showConfirmAction, setShowConfirmAction] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [showCancelAction, setShowCancelAction] = useState(false)
    const [showDemandCapture, setShowDemandCapture] = useState(false)
    const [typeDemandCapture, setTypeDemandCapture] = useState('demand')
    const [data, setData] = useState(DATA_DEFAULT)
    const [selectedItem, setSelectedItem] = useState('')
    const [showChangeWarehouse, setShowChangeWarehouse] = useState(false)

    useEffect(() => {
        const eOrderStatus = props.selectedItem?.orderStatus
        const customerDemandStatus = props.selectedItem?.customerDemandStatus
        const statusDemand = ['RE_TRACKED', 'INHERITED', 'TRACKED', 'DERIVED']
        let dataClone = DATA_DEFAULT

        switch (eOrderStatus) {
            case 'ChoDongBoS1SAP':
                switch (customerDemandStatus) {
                    case 'RE_TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'DEMAND_CAPTURE',
                        )
                        break
                    case 'INHERITED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'DEMAND_CAPTURE' &&
                                item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                    case 'TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'DEMAND_CAPTURE',
                        )
                        break
                    case 'CANCEL_TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                    case null:
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                }
                break
            case 'DaDongBoS1SAP':
                dataClone = dataClone.filter(
                    (item) =>
                        item.value !== 'DONG_BO' &&
                        item.value !== 'CANCEL' &&
                        item.value !== 'DEMAND_CAPTURE' &&
                        item.value !== 'CANCEL_DEMAND_CAPTURE' &&
                        item.value !== 'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                )
                break
            case 'Cancel':
                switch (customerDemandStatus) {
                    case 'RE_TRACKED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'CANCEL' &&
                                item.value !== 'DEMAND_CAPTURE' &&
                                item.value !==
                                    'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                        )
                        break
                    case 'INHERITED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'CANCEL' &&
                                item.value !== 'DEMAND_CAPTURE' &&
                                item.value !== 'CANCEL_DEMAND_CAPTURE' &&
                                item.value !==
                                    'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                        )
                        break
                    case 'TRACKED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'CANCEL' &&
                                item.value !== 'DEMAND_CAPTURE' &&
                                item.value !==
                                    'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                        )
                        break
                    case 'CANCEL_TRACKED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'DONG_BO' &&
                                item.value !== 'CANCEL' &&
                                item.value !== 'CANCEL_DEMAND_CAPTURE' &&
                                item.value !==
                                    'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                        )
                        break
                    case null:
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'DONG_BO' &&
                                item.value !== 'CANCEL' &&
                                item.value !== 'CANCEL_DEMAND_CAPTURE' &&
                                item.value !==
                                    'CHANGE_WAREHOUSE_OR_RESPONSIBLE',
                        )
                        break
                }
                break
            case 'BugCanXuLy':
                switch (customerDemandStatus) {
                    case 'RE_TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'DEMAND_CAPTURE',
                        )
                        break
                    case 'INHERITED':
                        dataClone = dataClone.filter(
                            (item) =>
                                item.value !== 'DEMAND_CAPTURE' &&
                                item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                    case 'TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'DEMAND_CAPTURE',
                        )
                        break
                    case 'CANCEL_TRACKED':
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                    case null:
                        dataClone = dataClone.filter(
                            (item) => item.value !== 'CANCEL_DEMAND_CAPTURE',
                        )
                        break
                }
                break
        }
        getStaffDetail().then((res) => {
            const role = res.staffType.code
            if (role === 'SALE') {
                dataClone = dataClone.filter(
                    (item) =>
                        item.value !== 'CHANGE_WAREHOUSE_OR_RESPONSIBLE' &&
                        item.value !== 'DONG_BO',
                )
            }
            setData(dataClone)
        })
    }, [props.selectedItem])

    const renderConfirmActionSheet = () => {
        return (
            <Actionsheet
                isOpen={showConfirmAction}
                onClose={() => setShowConfirmAction(false)}
            >
                <ConfirmActionSheet
                    onClose={() => setShowConfirmAction(false)}
                    selectedItem={selectedItem}
                    onConfirm={() => {
                        setShowConfirmAction(false)
                        onClose?.()
                        if (selectedItem === 'DONG_BO') {
                            props.handleSyncOrder?.()
                        }
                        if (selectedItem === 'REWRITE_ORDER') {
                            props.handleRewriteOrder?.()
                        }
                    }}
                />
            </Actionsheet>
        )
    }
    const renderCancelAction = () => {
        return (
            <Actionsheet
                isOpen={showCancelAction}
                onClose={() => setShowCancelAction(false)}
            >
                <CancelActionSheet
                    onClose={() => setShowCancelAction(false)}
                    onConfirm={(text) => {
                        setShowCancelAction(false)
                        onClose?.()
                        props.handleCancelOrder?.(text)
                    }}
                />
            </Actionsheet>
        )
    }
    const renderChangeWarehouseSheet = () => {
        return (
            <Actionsheet
                isOpen={showChangeWarehouse}
                onClose={() => setShowChangeWarehouse(false)}
            >
                <ChangeWarehouseSheet
                    warehouse={props.warehouse}
                    sales={props.sales}
                    selectedChangeWarehouse={props.selectedChangeWarehouse}
                    onClose={() => setShowChangeWarehouse(false)}
                    onConfirm={(data) => {
                        setShowChangeWarehouse(false)
                        onClose?.()
                        props.handleChangeWarehouse?.(data)
                    }}
                />
            </Actionsheet>
        )
    }
    const renderDemandCaptureSheet = () => {
        return (
            <Actionsheet
                isOpen={showDemandCapture}
                onClose={() => setShowDemandCapture(false)}
            >
                <DemandCaptureSheet
                    onClose={() => setShowDemandCapture(false)}
                    typeDemandCapture={typeDemandCapture}
                    onConfirm={(text) => {
                        setShowDemandCapture(false)
                        onClose?.()
                        if (typeDemandCapture === 'demand') {
                            props.handleCaptureDemand?.(text)
                        }
                        if (typeDemandCapture === 'cancel') {
                            props.handleCancelDemand?.(text)
                        }
                    }}
                    selectedItem={props.selectedItem}
                />
            </Actionsheet>
        )
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Chọn hành động</Text>
                    <BaseTouchable
                        onPress={() => {
                            onClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView>
                    <FlatList
                        data={data}
                        style={{flex: 1}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item, index}) => (
                            <BaseTouchable
                                customStyle={[
                                    styles.buttonContainer,
                                    {
                                        borderColor: '#F5F5F5',
                                    },
                                ]}
                                onPress={() => {
                                    if (
                                        item.value === 'DONG_BO' ||
                                        item.value === 'REWRITE_ORDER'
                                    ) {
                                        setSelectedIndex(index)
                                        setShowConfirmAction(true)
                                    }
                                    if (item.value === 'CANCEL') {
                                        setShowCancelAction(true)
                                    }
                                    if (item.value === 'DEMAND_CAPTURE') {
                                        setTypeDemandCapture('demand')
                                        setShowDemandCapture(true)
                                    }
                                    if (
                                        item.value === 'CANCEL_DEMAND_CAPTURE'
                                    ) {
                                        setTypeDemandCapture('cancel')
                                        setShowDemandCapture(true)
                                    }
                                    if (
                                        item.value ===
                                        'CHANGE_WAREHOUSE_OR_RESPONSIBLE'
                                    ) {
                                        setShowChangeWarehouse(true)
                                    }
                                    setSelectedItem(item.value)
                                }}
                            >
                                <Text style={styles.txtTitle}>
                                    {item.title}
                                </Text>
                            </BaseTouchable>
                        )}
                    />
                </ScrollView>
            </View>
            {renderConfirmActionSheet()}
            {renderCancelAction()}
            {renderDemandCaptureSheet()}
            {renderChangeWarehouseSheet()}
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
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

export default memo(SelectActionListCartSheet)
