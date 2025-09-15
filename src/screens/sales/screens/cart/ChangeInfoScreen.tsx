import {Colors, rootNavigation, showToast} from '@/common'
import React, {FC, memo, useEffect, useMemo, useState} from 'react'
import {View, Text, StyleSheet, TextInput} from 'react-native'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import Header from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import {INavigatorProps} from '@/types'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_arrow_down, icMapPointBlack, icPhoneBlack} from '@/assets'
import SelectCustomerSheet from '../../components/SelectCustomerSheet'
import {Authentication, ProductTypeCode} from '@/core'
import {cartUpdateCustomer} from './helpers'

const ChaneInfoScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const safeAreaInset = useSafeAreaInsets()
    const {customer, deliveryAddress, deliveryPhoneNumber, cart, callback} =
        params

    const [currentCustomer, setCurrentCustomer] = useState(customer)
    const [cDeliveryAddress, setCDeliveryAddress] = useState(
        deliveryAddress ?? currentCustomer.address ?? '',
    )
    const [cDeliveryPhone, setCDeliveryPhone] = useState(
        deliveryPhoneNumber ??
            currentCustomer.phoneNumber1 ??
            currentCustomer.phoneNumber2 ??
            '',
    )

    const [showSelectCustomer, setShowSelectCustomer] = useState(false)
    const [staffId, setStaffId] = useState(null)

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
        setStaffId(Authentication.getStaffData().staffId)
    }, [])

    useEffect(() => {
        setCDeliveryAddress(currentCustomer.address)
        setCDeliveryPhone(
            currentCustomer.phoneNumber1 || currentCustomer.phoneNumber2 || '',
        )
    }, [currentCustomer])

    const onSelectCustomer = (item: any) => {
        // setDataCustomerSelect(item)
        setShowSelectCustomer(false)
        setCurrentCustomer(item)
    }

    const updateCartCustomer = () => {
        cartUpdateCustomer(cart.id, {
            customerId: currentCustomer.id,
            deliveryAddress: cDeliveryAddress,
            deliveryPhoneNumber: cDeliveryPhone,
            productType: ProductTypeCode.HAS_UNIT_PRICE,
        })
            .then((response) => {
                rootNavigation.current?.goBack()
                callback?.()
            })
            .catch(() => {
                showToast({description: 'Có lỗi xảy ra', status: 'error'})
            })
    }

    const renderSelectCustomerSheet = () => {
        return (
            <Actionsheet
                isOpen={showSelectCustomer}
                onClose={() => {
                    setShowSelectCustomer(false)
                }}
            >
                <SelectCustomerSheet
                    showSelectCustomer={showSelectCustomer}
                    accountId={(staffId || 0).toString()}
                    onSelect={onSelectCustomer}
                />
            </Actionsheet>
        )
    }

    return (
        <View style={styles.container}>
            <Header
                title="Thay đổi khách hàng"
                onPressGoBack={() => rootNavigation.current?.goBack()}
            />
            <View style={{flex: 1, paddingHorizontal: 12}}>
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
                    ]}
                >
                    Chọn khách hàng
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
                        setShowSelectCustomer(true)
                    }}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                    >
                        {currentCustomer?.name || ''}
                    </Text>
                    <BaseIcon size={12} source={ic_arrow_down} />
                </BaseTouchable>
                <View
                    style={{
                        height: 46,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        backgroundColor: Colors.backgroundColor2,
                        marginTop: 8,
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 12,
                    }}
                >
                    <BaseIcon size={24} source={icPhoneBlack} />
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginLeft: 8,
                        }}
                    >
                        {currentCustomer?.phoneNumber1 ||
                            currentCustomer?.phoneNumber2 ||
                            ''}
                    </Text>
                </View>
                <View
                    style={{
                        height: 46,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        backgroundColor: Colors.backgroundColor2,
                        marginTop: 8,
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 12,
                    }}
                >
                    <BaseIcon size={24} source={icMapPointBlack} />
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginLeft: 8,
                            flexWrap: 'wrap',
                            flexShrink: 1,
                        }}
                    >
                        {currentCustomer?.address || ''}
                    </Text>
                </View>
                <View
                    style={{
                        backgroundColor: Colors.white,
                        padding: 12,
                        marginTop: 24,
                        borderRadius: 12,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '500',
                            color: Colors.text3,
                        }}
                    >
                        Thông tin giao hàng
                    </Text>
                    <View
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            backgroundColor: Colors.white,
                            marginTop: 8,
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: 12,
                        }}
                    >
                        <BaseIcon size={24} source={icPhoneBlack} />
                        <TextInput
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                                marginLeft: 8,
                            }}
                            value={cDeliveryPhone}
                            onChangeText={(text) => {
                                setCDeliveryPhone(text)
                            }}
                        />
                    </View>
                    <View
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            backgroundColor: Colors.white,
                            marginTop: 8,
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: 12,
                        }}
                    >
                        <BaseIcon size={24} source={icMapPointBlack} />
                        <TextInput
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                                marginLeft: 8,
                                flexWrap: 'wrap',
                                flexShrink: 1,
                            }}
                            value={cDeliveryAddress}
                            onChangeText={(text) => {
                                setCDeliveryAddress(text)
                            }}
                        />
                    </View>
                </View>
            </View>
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    padding: 12,
                    justifyContent: 'space-between',
                    paddingBottom: 12 + safeAreaInset.bottom,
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
                    onPress={() => updateCartCustomer()}
                >
                    <Text style={styles.confirmText}>OK</Text>
                </BaseTouchable>
            </HStack>
            {renderSelectCustomerSheet()}
        </View>
    )
}

const styles = StyleSheet.create({
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    bottomWhiteBackground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40, // You can adjust this height based on your UI
        backgroundColor: '#FFFFFF', // White background at the bottom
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
    container: {
        flex: 1,
    },
})

export default memo(ChaneInfoScreen)
