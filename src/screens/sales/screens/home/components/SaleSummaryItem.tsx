import {Colors} from '@/common'
import SaleCardContainer from '@/screens/sales/components/SaleCardContainer'
import React, {memo} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface SummaryItemProps {
    // avatar?: string
    // title?: string
    // username?: string
    // onPressSetting?: () => void
    // onPressNotification: () => void
    // showNewsNoti?: boolean
    // onPressNavigateCart(): void
    title?: string
    data?: any
    check?: boolean
}

const SaleSummaryItem = (props: SummaryItemProps) => {
    return (
        <SaleCardContainer style={styles.container}>
            <Text
                style={{fontSize: 14, fontWeight: '400', color: Colors.text3}}
            >
                {props?.title || ''}
            </Text>
            <Text style={styles.textValue}>{props?.data?.total || '0'}</Text>
            <View style={{flexDirection: 'row', gap: 4}}>
                <View
                    style={[
                        styles.percentContainer,
                        {
                            backgroundColor: props?.data?.check
                                ? Colors.green2o2
                                : Colors.red2o2,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.textPercent,
                            {
                                color: props?.data?.check
                                    ? Colors.green2
                                    : Colors.red2,
                            },
                        ]}
                    >
                        {props?.data?.percent || '+0%'}
                    </Text>
                </View>
                <View style={styles.lastYearContainer}>
                    <Text style={[styles.textPercent, {color: Colors.text2}]}>
                        Với năm trước
                    </Text>
                    <Text
                        style={[
                            styles.textPercent,
                            {color: Colors.text3, fontSize: 12},
                        ]}
                    >
                        {props?.data?.lastYear || '0'}
                    </Text>
                </View>
            </View>
        </SaleCardContainer>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-evenly',
        gap: 12,
    },
    percentContainer: {
        width: 45,
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
    },
    textPercent: {
        fontSize: 10,
        fontWeight: '500',
    },
    textValue: {
        fontSize: 20,
        fontWeight: '500',
        color: Colors.text3,
    },
    lastYearContainer: {
        flexGrow: 1,
        borderRadius: 8,
        backgroundColor: Colors.backgroundColor2,
        paddingHorizontal: 8,
        paddingVertical: 8,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
})

export default memo(SaleSummaryItem)
