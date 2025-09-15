import {
    ic_arrow_down,
    ic_un_checkbox,
    icMapPointBlack,
    icPhoneBlack,
} from '@/assets'
import {Colors, rootNavigation, startFeature} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import Header from '@/screens/setting/components/Header'
import {Actionsheet, FlatList, HStack, VStack} from 'native-base'
import React, {useEffect, useState} from 'react'
import {View, StyleSheet, Text, TextInput} from 'react-native'
import PaymentProductItemCard from '../../components/PaymentProductItemCard'
import SelectPaymentMethodSheet from '../../components/SelectPaymentMethodSheet'
import {getSaleCartInfo} from './helpers'

const PaymentDraftOrderScreen: React.FC = ({navigation, params}) => {
    const {cartId} = params
    const [cartInfo, setCartInfo] = useState<any>(null)

    useEffect(() => {
        getSaleCartInfo(cartId).then((res) => {
            if (res.status === 200) {
                setCartInfo(res.response)
            }
        })
    }, [])
    const [showSelectPaymentMethod, setShowSelectPaymentMethod] =
        useState(false)
    const renderSelectPaymentMethod = () => {
        return (
            <Actionsheet
                isOpen={showSelectPaymentMethod}
                onClose={() => setShowSelectPaymentMethod(false)}
            >
                <SelectPaymentMethodSheet isOpen={showSelectPaymentMethod} />
            </Actionsheet>
        )
    }

    const renderHeader = () => {
        return (
            <View style={styles.headerContainer}>
                <HStack style={styles.headerRow}>
                    <Text style={styles.doctorName}>BS Trâm Anh</Text>
                    <BaseTouchable
                        onPress={() =>
                            startFeature({feature: 'SaleChangeCustomer'})
                        }
                    >
                        <Text style={styles.changeText}>Thay đổi</Text>
                    </BaseTouchable>
                </HStack>
                <HStack>
                    <BaseIcon
                        source={icPhoneBlack}
                        size={18}
                        tintColor={Colors.text3}
                    />
                    <Text style={styles.contactInfo}>0353205411</Text>
                </HStack>
                <HStack>
                    <BaseIcon
                        source={icMapPointBlack}
                        size={18}
                        tintColor={Colors.text3}
                    />
                    <Text style={styles.contactInfo}>
                        Vạn Thọ - Đại Nam- Tân Phú
                    </Text>
                </HStack>
            </View>
        )
    }
    const renderFooter = () => {
        return (
            <View style={{marginHorizontal: 12, marginTop: 8}}>
                <View style={styles.footerContainer}>
                    <Text style={[styles.summaryText, {fontWeight: '500'}]}>
                        Phương thức thanh toán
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
                        disabled={true}
                        onPress={() => setShowSelectPaymentMethod(true)}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '400',
                                color: Colors.text3,
                            }}
                        >
                            Công nợ 30 ngày
                        </Text>
                        <BaseIcon size={12} source={ic_arrow_down} />
                    </BaseTouchable>
                    <Text
                        style={[
                            styles.summaryText,
                            {fontWeight: '500', marginTop: 24},
                        ]}
                    >
                        Ghi chú
                    </Text>
                    <TextInput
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
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                        placeholder="Ghi chú cho nội bộ"
                        placeholderTextColor={Colors.text5}
                    />
                    <TextInput
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 12,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: 12,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                        placeholder="Ghi chú cho kế toán"
                        placeholderTextColor={Colors.text5}
                    />
                    <TextInput
                        style={{
                            height: 46,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: Colors.border2,
                            marginTop: 12,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: 12,
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                        placeholder="Ghi chú cho khách hàng"
                        placeholderTextColor={Colors.text5}
                    />
                </View>
                <BaseTouchable
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                        marginTop: 12,
                    }}
                >
                    <BaseIcon size={20} source={ic_un_checkbox} />
                    <Text
                        style={{
                            fontWeight: '400',
                            fontSize: 14,
                            color: Colors.text3,
                        }}
                    >
                        Lấy hóa đơn
                    </Text>
                </BaseTouchable>
                <Text
                    style={{
                        fontSize: 12,
                        color: Colors.gray5,
                        lineHeight: 18,
                        marginTop: 12,
                        fontStyle: 'italic',
                    }}
                >
                    Lưu ý sản phẩm trên hóa đơn
                </Text>
                <Text
                    style={{
                        fontSize: 12,
                        color: Colors.gray5,
                        lineHeight: 18,
                        fontStyle: 'italic',
                        marginTop: 4,
                    }}
                >
                    {` •  Đã bao gồm VAT`}
                </Text>
                <Text
                    style={{
                        fontSize: 12,
                        color: Colors.gray5,
                        lineHeight: 18,
                        fontStyle: 'italic',
                    }}
                >
                    {` •  Chưa bao gồm phí vận chuyển`}
                </Text>
                <View style={{height: 32}} />
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <Header
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
                title="Thanh toán"
            />
            {/* <FlatList
                data={[1, 1, 1]}
                style={styles.flatList}
                renderItem={({item}) => {
                    return (
                        <PaymentProductItemCard
                            item={itemMock}
                            onPressAddition={() => {}}
                            isPayment
                        />
                    )
                }}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={renderFooter}
            /> */}
            <VStack
                style={{
                    backgroundColor: Colors.white,
                    padding: 12,
                    paddingTop: 0,
                    borderTopWidth: 1,
                    borderColor: Colors.border2,
                    height: 260,
                }}
            >
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>
                        Tổng tiền hàng (1 sản phẩm)
                    </Text>
                    <Text style={styles.summaryPrice}>400,000 ₫</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phí giao hàng</Text>
                    <Text style={styles.summaryPrice}>0 ₫</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Phiếu giảm giá</Text>
                    <Text style={styles.summaryPrice}>400,000 ₫</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Tổng thanh toán</Text>
                    <Text style={styles.summaryPrice}>400,000 ₫</Text>
                </View>
                <HStack style={{gap: 4, marginVertical: 12}}>
                    <BaseTouchable>
                        <BaseIcon size={16} source={ic_un_checkbox} />
                    </BaseTouchable>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                    >
                        Đồng ý với{' '}
                        <Text
                            style={{
                                color: Colors.orange,
                                textDecorationLine: 'underline',
                            }}
                        >
                            chính sách mua hàng
                        </Text>{' '}
                        của Việt Đăng
                    </Text>
                </HStack>
                <BaseTouchable
                    style={[
                        styles.buttonBottom,
                        {
                            backgroundColor: Colors.orange,
                            borderRadius: 12,
                        },
                    ]}
                >
                    <Text style={styles.confirmTextBottom}>
                        Mua hàng 1,700,000 đ
                    </Text>
                </BaseTouchable>
            </VStack>
            {renderSelectPaymentMethod()}
        </View>
    )
}

const styles = StyleSheet.create({
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginTop: 12,
    },
    summaryText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        lineHeight: 18,
    },
    summaryPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        lineHeight: 21,
        maxWidth: 200,
        alignItems: 'flex-end',
        textAlign: 'right',
    },
    confirmTextBottom: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    buttonBottom: {
        height: 42,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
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
    cancelText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#DC3545', // Red color for cancel
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#F68B1E', // Orange color for confirmation
    },
    addToCart: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 12,
        gap: 12,
    },
    footerContainer: {
        padding: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        borderRadius: 12,
        margin: 12,
        marginHorizontal: 0,
    },
    footerTitle: {
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
        color: Colors.text3,
    },
    container: {
        flex: 1,
    },
    flatList: {
        flex: 1,
    },
    headerContainer: {
        padding: 12,
        backgroundColor: 'white',
        borderRadius: 12,
        gap: 12,
        marginTop: 8,
        marginHorizontal: 12,
    },
    headerRow: {
        justifyContent: 'space-between',
    },
    doctorName: {
        fontWeight: '600',
        fontSize: 14,
        color: Colors.text3,
    },
    changeText: {
        fontSize: 12,
        color: Colors.orange2,
        fontWeight: '500',
    },
    contactInfo: {
        fontWeight: '400',
        fontSize: 14,
        color: Colors.text3,
        marginLeft: 4,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    total: {
        fontSize: 18,
        marginBottom: 24,
    },
})

export default PaymentDraftOrderScreen
