import {
    backToTop,
    Colors,
    HeightScreen,
    rootNavigation,
    showToast,
    startFeature,
} from '@/common'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    FlatList,
    Keyboard,
    Alert,
    TouchableOpacity,
} from 'react-native'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import {HeaderText} from '../../../setting/components/Header'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    ic_arrow_down,
    ic_emptyIcon,
    icMapPointBlack,
    icPhoneBlack,
} from '@/assets'
import {Actionsheet, HStack} from 'native-base'
import SelectCustomerSheet from '../../components/SelectCustomerSheet'
import SelectCartSheet from '../../components/SelectCartSheet'
import SelectAdditionalSheet from '../../components/SelectAdditionalSheet'
import {Authentication} from '@/core'
import {getCustomerSale} from '../../helper'
import CustomerItemCard from '../../components/CustomerItemCard'
import {useDispatch, useSelector} from 'react-redux'
import {saleDraftOrderActions} from '@/ducks'
import {
    getConfigPaymentMethod,
    getPaymentMethod,
    updateSaleCart,
    validateCustomer,
} from './helpers'
import {TouchableWithoutFeedback} from 'react-native-gesture-handler'
import {getStaffDetail} from '@/screens/setting/helpers'
import SelectShippingAddressSheet from '../../components/SelectShippingAddressSheet'
import {getDetailCustomer} from '../search/helper'

const DraftOrderScreen: FC<INavigatorProps> = ({navigator, params}) => {
    const {isEditMode, cartId, title, callback} = params
    const [showSelectCustomer, setShowSelectCustomer] = useState(false)
    const [showSelectCart, setShowSelectCart] = useState(false)
    const [showAddressSheet, setShowAddressSheet] = useState(false)
    const [dataUser, setDataUser] = useState<any>({})
    const [isStaff, setIsStaff] = useState<boolean>(false)
    const [dataCustomer, setDataCustomer] = useState<any>([])
    const [dataCustomerSelect, setDataCustomerSelect] = useState<any>(null)
    const [phone, setPhone] = useState<string>('')
    const [address, setAddress] = useState<string>('')
    const [productType, setProductType] = useState<string>('HAS_UNIT_PRICE')
    const [currentCartId, setCurrentCartId] = useState<boolean>(false)
    const [staffId, setStaffId] = useState(null)
    const [shippingAddressList, setShippingAddressList] = useState<any>([])
    const shouldBackToRoot = params.shouldBackToRoot || false
    const customer = useSelector(
        (state: RootState) => state.saleDraftOrder.customer,
    )
    const [role, setRole] = useState('SALE')
    const dispatch = useDispatch()
    const paymentData = useSelector(
        (state: RootState) => state.saleDraftOrder.paymentData,
    )
    useEffect(() => {
        setDataUser(Authentication.getAuthn() || {})
        setStaffId(Authentication.getStaffData().staffId)
        setIsStaff(Authentication.getAuthn().accountType === 'STAFF' || false)
        getStaffDetail().then((res) => {
            const role = res.staffType.code
            setRole(role)
        })
        if (isEditMode) {
            setDataCustomerSelect(customer)
            setShippingAddressList(customer.shippingAddressList || [])
            formatPhone(customer.deliveryPhoneNumber || customer.phoneNumber),
                setAddress(customer.deliveryAddress || '')
            getListShipping()
        }
    }, [])

    const getListShipping = async () => {
        if (customer.shippingAddressList.length == 0) {
            const customerRes = await getDetailCustomer(customer.customerId)
            const {response} = customerRes
            if (response && response.shippingAddressList) {
                setShippingAddressList(response.shippingAddressList || [])
                setDataCustomerSelect({
                    ...customer,
                    shippingAddressList: response.shippingAddressList || [],
                })
            }
        }
    }

    function formatPhone(phoneNumber) {
        // let numericText = phoneNumber.replace(/[^0-9]/g, '')
        // if (numericText.startsWith('84')) {
        //     numericText = numericText.slice(2)
        // }
        // if (numericText.startsWith('0')) {
        //     numericText = numericText.slice(1)
        // }
        // if (numericText.length < 9) {
        //     setPhone(numericText)
        // } else {
        //     const formattedText =
        //         '+84 ' +
        //         numericText.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3')
        //     setPhone(formattedText)
        // }
        setPhone(phoneNumber)
    }
    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])
    useEffect(() => {
        getSuggestCustomer()
    }, [dataUser])
    const getSuggestCustomer = () => {
        if (!staffId) return
        getCustomerSale({saleId: staffId}).then((res) => {
            if (res.status == 200 && res.response && res.response.items) {
                setDataCustomer(res.response.items)
            }
        })
    }
    function getRawPhone(formattedPhone) {
        // if (!formattedPhone) return ''

        // let numericText = formattedPhone.replace(/[^0-9]/g, '')

        // if (numericText.startsWith('84')) {
        //     numericText = numericText.slice(2)
        // }

        return formattedPhone
    }
    const onSelectCustomer = (item: any) => {
        validateCustomer(item.id)
            .then((_) => {
                setShippingAddressList(item.shippingAddressList || [])
                setDataCustomerSelect({
                    name: item.name,
                    customerId: item.id,
                    deliveryAddress: item.address,
                    deliveryPhoneNumber: item.phoneNumber1 || item.phoneNumber2,
                    address: item.address,
                    phoneNumber: item.phoneNumber1 || item.phoneNumber2,
                    shippingAddressList: item.shippingAddressList || [],
                    paymentMethodName: item.paymentMethodName,
                })
                let numericText = item.phoneNumber1 || item.phoneNumber2 || ''
                // if (numericText.startsWith('84')) {
                //     numericText = numericText.slice(2)
                // }
                // if (numericText.startsWith('0')) {
                //     numericText = numericText.slice(1)
                // }
                // if (numericText.length < 9) {
                //     setPhone(numericText)
                // } else {
                //     const formattedText =
                //         '+84 ' +
                //         numericText.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3')
                //     setPhone(formattedText)
                // }
                setPhone(numericText)
                setAddress(item.address)
                setShowSelectCustomer(false)
            })
            .catch((error) => {
                showToast({
                    description: error.error_message,
                    status: 'error',
                })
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

    const gotoSelectProduct = async () => {
        let dataPayment: any[] = []
        let dataConfigPayment: any = null
        let paymentData: any = null

        // Try to get payment methods, but continue if it fails
        try {
            const paymentResponse = await getPaymentMethod()
            dataPayment = paymentResponse?.response || paymentResponse || []
        } catch (error) {
            console.log('Error getting payment methods:', error)
            dataPayment = []
        }

        // Try to get payment config, but continue if it fails
        try {
            const configResponse = await getConfigPaymentMethod()
            dataConfigPayment = configResponse?.response || configResponse
        } catch (error) {
            console.log('Error getting payment config:', error)
            dataConfigPayment = null
        }

        // Find payment data if available
        if (dataPayment.length > 0 && dataCustomerSelect.paymentMethodName) {
            paymentData = dataPayment.find(
                (item) => item.name === dataCustomerSelect.paymentMethodName,
            )
        }

        const getIsEnablePaymentChange = (data) => {
            if (data && data.value.enable) {
                return data?.object?.isVisible?.enable || false
            }
            return false
        }

        // Prepare customer data with fallback values
        const customerData = {
            ...dataCustomerSelect,
            productType: productType,
            deliveryPhoneNumber: getRawPhone(phone),
            deliveryAddress: address,
            address: dataCustomerSelect.address,
            phoneNumber: dataCustomerSelect.phoneNumber,
            customerId: dataCustomerSelect.customerId,
            paymentMethodId: paymentData?.id || null,
            paymentData: paymentData || null,
            isEnablePaymentChange: getIsEnablePaymentChange(dataConfigPayment),
        }

        await dispatch(saleDraftOrderActions.updateCustomer(customerData))

        await startFeature({
            feature: 'SaleSelectProduct',
            params: {
                cartId: '',
            },
        })
    }

    const onPressConfirm = () => {
        if (phone.trim() == '') {
            Alert.alert('Cảnh báo!', 'Số điện thoại không được bỏ trống')
        } else if (address.trim() == '') {
            Alert.alert('Cảnh báo!', 'Địa chỉ không được bỏ trống')
        } else if (
            phone.length < 4 ||
            phone.length > 13 ||
            phone.trim() == '' ||
            !/^[0-9]+$/.test(phone)
        ) {
            Alert.alert('Cảnh báo!', 'Số điện thoại không đúng định dạng')
        } else {
            if (isEditMode) {
                dispatch(
                    saleDraftOrderActions.updateCustomer({
                        ...dataCustomerSelect,
                        productType: productType,
                        deliveryPhoneNumber: phone,
                        deliveryAddress: address,
                        address: dataCustomerSelect.address,
                        phoneNumber: dataCustomerSelect.phoneNumber,
                        customerId: dataCustomerSelect.customerId,
                    }),
                )
                updateSaleCart(cartId, {
                    ...dataCustomerSelect,
                    productType: productType,
                    deliveryPhoneNumber: getRawPhone(phone),
                    deliveryAddress: address,
                    customerId: dataCustomerSelect.customerId,
                    paymentMethodId: paymentData.paymentMethod.id,
                })
                    .then((res) => {
                        if (res.status == 200) {
                            rootNavigation.current?.goBack()
                            callback?.()
                        }
                    })
                    .catch((err) => {
                        console.log('err', err)
                    })
            } else {
                gotoSelectProduct()
            }
        }
    }

    return (
        <View style={styles.container}>
            <HeaderText
                title={title || 'Soạn hộ đơn hàng'}
                icRight={
                    <Text
                        style={{fontSize: 12, fontWeight: '500', marginTop: 8}}
                    >
                        Huỷ
                    </Text>
                }
                onPressRight={() => {
                    if (shouldBackToRoot) {
                        backToTop()
                    } else {
                        rootNavigation.current?.goBack()
                    }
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
                            color: dataCustomerSelect
                                ? Colors.text3
                                : Colors.text5,
                            flex: 1,
                        }}
                        numberOfLines={1}
                    >
                        {dataCustomerSelect?.name || 'Chọn khách hàng'}
                    </Text>
                    <BaseIcon size={12} source={ic_arrow_down} />
                </BaseTouchable>
                {dataCustomerSelect == null ? (
                    <View
                        style={{
                            backgroundColor: Colors.white,
                            flex: 1,
                            borderTopLeftRadius: 12,
                            borderTopRightRadius: 12,
                            marginTop: 24,
                        }}
                    >
                        <Text
                            style={{
                                marginTop: 12,
                                fontWeight: '500',
                                marginHorizontal: 12,
                                color: Colors.text2,
                            }}
                        >
                            Gợi ý
                        </Text>
                        <FlatList
                            style={{flex: 1}}
                            data={dataCustomer}
                            renderItem={({item}) => {
                                return (
                                    <CustomerItemCard
                                        item={item}
                                        onPress={() => {
                                            onSelectCustomer(item)
                                        }}
                                    />
                                )
                            }}
                            keyExtractor={(item) => item.id.toString()}
                        />
                    </View>
                ) : (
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
                                {dataCustomerSelect?.phoneNumber}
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
                                    flex: 1,
                                }}
                                numberOfLines={1}
                            >
                                {dataCustomerSelect?.address}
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
                            <TouchableWithoutFeedback
                                onPress={Keyboard.dismiss}
                            >
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '500',
                                        color: Colors.text3,
                                    }}
                                >
                                    Thông tin giao hàng{' '}
                                    <Text style={{color: 'red'}}>*</Text>
                                </Text>
                            </TouchableWithoutFeedback>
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
                                        flex: 1,
                                        padding: 0, // Add padding 0 to fix text not showing on Android
                                    }}
                                    // maxLength={13}
                                    placeholderTextColor={Colors.text2}
                                    value={phone}
                                    onChangeText={setPhone}
                                    // onBlur={() => {
                                    //     let numericText = phone.replace(
                                    //         /[^0-9]/g,
                                    //         '',
                                    //     )

                                    //     // Nếu bắt đầu bằng '84', loại bỏ '84'
                                    //     if (numericText.startsWith('84')) {
                                    //         numericText = numericText.slice(2)
                                    //     }

                                    //     // Nếu bắt đầu bằng '0', loại bỏ '0'
                                    //     if (numericText.startsWith('0')) {
                                    //         numericText = numericText.slice(1)
                                    //     }

                                    //     if (numericText.length < 9) {
                                    //         setPhone(numericText)
                                    //     } else {
                                    //         const formattedText =
                                    //             '+84 ' +
                                    //             numericText.replace(
                                    //                 /(\d{3})(\d{3})(\d{3})/,
                                    //                 '$1.$2.$3',
                                    //             )
                                    //         setPhone(formattedText)
                                    //     }
                                    // }}
                                    keyboardType="numeric"
                                    placeholder="Nhập số điện thoại"
                                />
                            </View>
                            <TouchableOpacity
                                style={{
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: Colors.border2,
                                    backgroundColor: Colors.white,
                                    marginTop: 8,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    padding: 12,
                                    minHeight: 46,
                                    height: 'auto',
                                }}
                                onPress={() => {
                                    setShowAddressSheet(true)
                                    Keyboard.dismiss()
                                }}
                            >
                                <BaseIcon size={24} source={icMapPointBlack} />
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '400',
                                        color: address
                                            ? Colors.text3
                                            : Colors.text2,
                                        marginLeft: 8,
                                        flex: 1,
                                    }}
                                    numberOfLines={3}
                                >
                                    {address || 'Nhập địa chỉ'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {!isEditMode && (
                            <View style={{marginVertical: 8}}>
                                <HStack
                                    style={{
                                        paddingVertical: 12,
                                        gap: 16,
                                    }}
                                >
                                    <BaseTouchable
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                        onPress={() => {
                                            setProductType('HAS_UNIT_PRICE')
                                        }}
                                    >
                                        <View
                                            style={[
                                                {
                                                    height: 18,
                                                    width: 18,
                                                    borderRadius: 9,
                                                },
                                                productType == 'HAS_UNIT_PRICE'
                                                    ? {
                                                          borderWidth: 4,
                                                          borderColor:
                                                              Colors.orange,
                                                      }
                                                    : {
                                                          borderWidth: 1,
                                                          borderColor:
                                                              Colors.border2,
                                                      },
                                            ]}
                                        />
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '400',
                                                color: Colors.text3,
                                                marginLeft: 8,
                                            }}
                                        >
                                            Đơn hàng niêm yết
                                        </Text>
                                    </BaseTouchable>
                                    <BaseTouchable
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                        onPress={() => {
                                            // setProductType('NO_UNIT_PRICE')
                                            Alert.alert(
                                                'Cảnh báo!',
                                                'Đơn hàng báo giá đang phát triển',
                                            )
                                        }}
                                    >
                                        <View
                                            style={[
                                                {
                                                    height: 18,
                                                    width: 18,
                                                    borderRadius: 9,
                                                },
                                                productType == 'NO_UNIT_PRICE'
                                                    ? {
                                                          borderWidth: 4,
                                                          borderColor:
                                                              Colors.orange,
                                                      }
                                                    : {
                                                          borderWidth: 1,
                                                          borderColor:
                                                              Colors.border2,
                                                      },
                                            ]}
                                        />
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '400',
                                                color: Colors.text3,
                                                marginLeft: 8,
                                            }}
                                        >
                                            Đơn hàng báo giá
                                        </Text>
                                    </BaseTouchable>
                                </HStack>
                            </View>
                        )}
                        {/* <Text
                            style={[
                                styles.summaryText,
                                {
                                    marginTop: 12,
                                    fontWeight: '500',
                                },
                            ]}
                        >
                            Mua theo giỏ hàng yêu thích (Không bắt buộc)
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
                                backgroundColor: Colors.white,
                            }}
                            onPress={() => {
                                setShowSelectCart(true)
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 14,
                                    fontWeight: '400',
                                    color: Colors.text2,
                                }}
                            >
                                Chọn giỏ hàng
                            </Text>
                            <BaseIcon size={12} source={ic_arrow_down} />
                        </BaseTouchable> */}
                    </View>
                )}
            </View>
            {renderSelectCustomerSheet()}
            {renderSelectCartSheet()}
            <Actionsheet
                isOpen={showAddressSheet}
                onClose={() => setShowAddressSheet(false)}
            >
                <SelectShippingAddressSheet
                    isOpen={showAddressSheet}
                    addressList={shippingAddressList}
                    selectedAddress={address}
                    onClose={() => setShowAddressSheet(false)}
                    onPress={(item) => {
                        setAddress(item.addressDetail)
                        setShowAddressSheet(false)
                    }}
                />
            </Actionsheet>
            {dataCustomerSelect != null && (
                <HStack
                    style={{
                        alignItems: 'center',
                        backgroundColor: Colors.white,
                        padding: 12,
                        justifyContent: 'space-between',
                        paddingBottom: useSafeAreaInsets().bottom + 12,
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
                        onPress={() => {
                            onPressConfirm()
                        }}
                    >
                        <Text style={styles.confirmText}>Tiếp</Text>
                    </BaseTouchable>
                </HStack>
            )}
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

export default DraftOrderScreen
