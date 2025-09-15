import {Colors, rootNavigation, startFeature} from '@/common'
import React, {FC, memo, useEffect, useMemo, useState} from 'react'
import {View, Text, StyleSheet, TextInput} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import Header, {HeaderText} from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_arrow_down, ic_plus, icMapPointBlack, icPhoneBlack} from '@/assets'
import {Actionsheet, HStack} from 'native-base'
import SelectCustomerSheet from '../../components/SelectCustomerSheet'
import SelectCartSheet from '../../components/SelectCartSheet'

const ChangeCustomerScreen: FC<INavigatorProps> = ({navigator}) => {
    const [showSelectCustomer, setShowSelectCustomer] = useState(false)
    const [showSelectCart, setShowSelectCart] = useState(false)
    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])
    const renderSelectCustomerSheet = () => {
        return (
            <Actionsheet
                isOpen={showSelectCustomer}
                onClose={() => {
                    setShowSelectCustomer(false)
                }}
            >
                <SelectCustomerSheet />
            </Actionsheet>
        )
    }
    const renderSelectCartSheet = () => {
        return (
            <Actionsheet
                isOpen={showSelectCart}
                onClose={() => {
                    setShowSelectCart(false)
                }}
            >
                <SelectCartSheet />
            </Actionsheet>
        )
    }

    const gotoSelectProduct = () => {
        startFeature({feature: 'SaleSelectProduct'})
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header
                title="Thay đổi khách hàng"
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
            />
            <View style={{flex: 1}}>
                <Text
                    style={[
                        styles.summaryText,
                        {
                            marginTop: 12,
                            fontWeight: '500',
                            marginHorizontal: 12,
                        },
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
                        marginHorizontal: 12,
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
                        BS Trâm Anh
                    </Text>
                    <BaseIcon size={12} source={ic_arrow_down} />
                </BaseTouchable>
                <View style={{flex: 1, paddingHorizontal: 12}}>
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
                            0353205411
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
                            }}
                        >
                            Vạn Thọ - Đại Nam- Tân Phú
                        </Text>
                    </View>
                    <View
                        style={{justifyContent: 'center', alignItems: 'center'}}
                    >
                        <BaseTouchable
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginTop: 8,
                            }}
                        >
                            <BaseIcon
                                size={18}
                                source={ic_plus}
                                tintColor={Colors.orange}
                            />
                            <Text
                                style={{
                                    fontSize: 12,
                                    fontWeight: '500',
                                    color: Colors.orange,
                                }}
                            >
                                Thêm thông tin giao hàng
                            </Text>
                        </BaseTouchable>
                    </View>
                    <View
                        style={{
                            backgroundColor: Colors.white,
                            padding: 12,
                            marginTop: 12,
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
                                value="0353205411"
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
                                }}
                                value="Vạn Thọ - Đại Nam- Tân Phú"
                            />
                        </View>
                    </View>
                </View>
            </View>
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    padding: 12,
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
                    onPress={gotoSelectProduct}
                >
                    <Text style={styles.confirmText}>OK</Text>
                </BaseTouchable>
            </HStack>
        </SafeAreaView>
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

export default memo(ChangeCustomerScreen)
