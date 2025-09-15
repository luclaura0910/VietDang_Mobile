import {
    dotLine,
    icCart,
    icProgress,
    ic_calendar_new,
    ic_close_modal,
    ic_status_cart_complete,
    ic_status_cart_success,
    ic_status_processing,
    ic_status_start,
} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'

interface Props {
    statusData: [] | null
    onPressClose?(): void
    mainStatus?: string
}

const OrderStatusSheet: FC<Props> = (props) => {
    const {statusData, onPressClose, mainStatus} = props
    const [lastStatus, setLastStatus] = useState<any | null>(null)

    useEffect(() => {
        if (statusData && statusData.length > 0) {
            setLastStatus(statusData[statusData.length - 1])
        }
    }, [statusData])

    const renderIcon = (index: number) => {
        switch (index) {
            case 0:
                return <BaseIcon size={40} source={ic_status_start} />
            case 1:
                return <BaseIcon size={40} source={ic_status_start} />
            case 2:
                return <BaseIcon size={40} source={ic_status_cart_success} />
            case 3:
                return <BaseIcon size={40} source={ic_status_processing} />
            case 4:
                return <BaseIcon size={40} source={ic_status_processing} />
            case 5:
                return <BaseIcon size={40} source={ic_status_cart_complete} />
            default:
                return <BaseIcon size={40} source={ic_status_processing} />
        }
    }

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Chi tiết trạng thái</Text>
                    <BaseTouchable
                        onPress={() => {
                            onPressClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <View style={styles.centeredContainer}>
                    <Text
                        style={[
                            styles.txtOrderCartTypeMain,
                            styles.processingText,
                        ]}
                    >
                        {mainStatus ?? lastStatus?.statusName ?? 'Đang xử lý'}
                    </Text>
                </View>
                <View style={{width: '100%', height: 12}} />
                <FlatList
                    data={statusData}
                    renderItem={({item, index}) => {
                        return (
                            <>
                                {index !== 0 && (
                                    <BaseImage
                                        style={{
                                            width: 40,
                                            height: 24,
                                            // marginLeft: 6,
                                        }}
                                        source={dotLine}
                                    />
                                )}
                                <View style={styles.rowContainer}>
                                    {renderIcon(index)}
                                    <View style={styles.textContainer}>
                                        <Text style={styles.adminText}>
                                            {item.statusName || ''}
                                        </Text>
                                        <Text style={styles.timeText}>
                                            {item.createDate
                                                ? formatDate(item.createDate)
                                                : ''}
                                        </Text>
                                    </View>
                                </View>
                            </>
                        )
                    }}
                />
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    centeredContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 8,
    },
    processingText: {
        color: '#0DCAF0',
        borderColor: '#0DCAF0',
    },
    paddingContainer: {
        padding: 12,
        paddingBottom: 0,
    },
    rowContainer: {
        flexDirection: 'row',
        // padding: 8,
        paddingBottom: 0,
        width: '100%',
    },
    iconContainer: {
        height: 44,
        width: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: Colors.green1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        marginLeft: 12,
        height: 40,
        justifyContent: 'space-between',
        width: '100%',
    },
    adminText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        width: '90%',
    },
    timeText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 4,
    },
    txtOrderCartTypeMain: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
        borderColor: Colors.orange,
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 8,
        height: 30,
        textAlign: 'center',
        paddingTop: 5,
        marginLeft: 4,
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
        paddingBottom: 200,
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
        marginLeft: 8,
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

export default memo(OrderStatusSheet)
