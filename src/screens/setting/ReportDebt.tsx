import React, {memo, useState} from 'react'
import {StyleSheet, Text, View} from 'react-native'
import Header from './components/Header'
import {Colors, formatCurrency, rootNavigation, Spacing} from '@/common'
import ContactItem from './components/ContactItem'
import {arrow_right_edit_info, ic_facebook, ic_global, ic_letter, ic_map_gray, ic_phone_calling, ic_phone_gray, ic_search_orange} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import { HStack, useDisclose, VStack } from 'native-base'
import { DatePickerInput } from '@/components'
import { useTranslation } from '@/core'
import { useCompareDebt } from '../report/hooks'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import ModalDatePicker from './components/ModalDatePicker'

const ReportDebt = () => {

    const {data, fromDate, toDate, setFromDate, setToDate} = useCompareDebt()

    const [selectedFromDate, setSelectedFromDate] = useState<any>(fromDate);
    const [selectedToDate, setSelectedToDate] = useState<any>(toDate);

    const {t} = useTranslation()

    const onChange = (typeDate: string) => (dateSelected) => {
        if (typeDate === 'fromDate') setFromDate(dateSelected)
        else setToDate(dateSelected)
    }

    const onPressedSearch = () => {
        setFromDate(selectedFromDate)
        setToDate(selectedToDate)
    }

    const {isOpen, onOpen, onClose} = useDisclose()
    
    return (
        <View style={styles.container}>
            <Header
                title="Báo cáo/Công nợ"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <View style={styles.contentContainer}>
                <HStack style={styles.viewBottom} space={3}>
                    <DatePickerInput 
                        title={t('report.fromDate')}
                        defaultDate={fromDate}
                        maxDate={toDate}
                        // onSelected={onChange('fromDate')}
                        onSelected={(dateSelected) => setSelectedFromDate(dateSelected)}
                        // onInputPressed={() => alert(1)}
                    />
                    <Text>
                        {'-'}
                    </Text>
                    <DatePickerInput
                        title={t('report.toDate')}
                        defaultDate={toDate}
                        minDate={fromDate}
                        // onSelected={onChange('toDate')}
                        onSelected={(dateSelected) => setSelectedToDate(dateSelected)}
                        // onInputPressed={() => alert(2)}
                    />

                    <BaseTouchable customStyle={styles.editInfo} onPress={onPressedSearch}>
                        <BaseIcon
                            source={ic_search_orange}
                            size={36}
                        />
                    </BaseTouchable>
                </HStack>
                <VStack style={styles.reportStackContainer} space={4}>
                    <HStack style={styles.reportHorizontalStackContainer}>
                        <View style={[styles.itemContainer, styles.marginLeft12, styles.marginRight6]}>
                            <Text style={styles.itemTitle}>
                                Công nợ đầu kỳ
                            </Text>
                            <Text style={[styles.itemValue, styles.colorRed]}>
                                {data[0]?.BeginBalance ? formatCurrency(data[0]?.BeginBalance) : '0 đ'}
                            </Text>
                        </View>
                        <View style={[styles.itemContainer, styles.marginLeft6, styles.marginRight12]}>
                            <Text style={styles.itemTitle}>
                                Công nợ cuối kỳ
                            </Text>
                            <Text style={[styles.itemValue, styles.colorRed]}>
                                {data[0]?.EndBalance ? formatCurrency(data[0]?.BeginBalance) : '0 đ'}
                            </Text>
                        </View>
                    </HStack>
                    <HStack style={styles.reportHorizontalStackContainer}>
                        <View style={[styles.itemContainer, styles.marginLeft12, styles.marginRight6]}>
                            <Text style={styles.itemTitle}>
                                Mua hàng trong kỳ
                            </Text>
                            <Text style={[styles.itemValue, styles.colorOrange]}>
                                {data[0]?.Issue ? formatCurrency(data[0]?.Issue) : '0 đ'}
                            </Text>
                        </View>
                        <View style={[styles.itemContainer, styles.marginLeft6, styles.marginRight12]}>
                            <Text style={styles.itemTitle}>
                                Thanh toán trong kỳ
                            </Text>
                            <Text style={[styles.itemValue, styles.colorGreen]}>
                                {data[0]?.Incomming ? formatCurrency(data[0]?.Incomming) : '0 đ'}
                            </Text>
                        </View>
                    </HStack>
                </VStack>
            </View>
            <ModalDatePicker
                isOpen={isOpen}
                onClose={onClose}
                params={{}}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    contentContainer: {
        flex: 1,
        marginTop: 12,
    },
    reportStackContainer: {
        marginTop: 20,
    },
    reportHorizontalStackContainer: {
        alignItems: 'center',
        justifyContent: 'space-evenly',
    },
    viewBottom: {
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16
    },
    editInfo: {
        alignItems: 'center',
    },
    itemTitle: {
        width: 'auto',
        textAlign: 'left',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 20,
        color: '#605F5F'
    },
    itemValue: {
        width: 'auto',
        marginTop: 8,
        textAlign: 'left',
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 20,
    },
    itemContainer: {
        flex: 1,
        alignItems: 'flex-start',
        flexDirection: 'column',
        padding: 12,
        backgroundColor: Colors.backgroundColor2,
        borderRadius: 10,
        elevation: 1,
    },
    marginLeft12: {
        marginLeft: 12
    },
    marginRight12: {
        marginRight: 12
    },
    marginLeft6: {
        marginLeft: 6
    },
    marginRight6: {
        marginRight: 6
    },
    colorRed: {
        color: '#DC3545'
    },
    colorGreen: {
        color: '#198754'
    },
    colorOrange: {
        color: '#F68B1E'
    },
})

export default memo(ReportDebt)
