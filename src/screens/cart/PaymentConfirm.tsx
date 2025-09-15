import {Colors} from '@/common'
import React, {memo, useEffect, useState} from 'react'
import {ScrollView, StyleSheet, View, Text} from 'react-native'
import Header from '../setting/components/Header'
import {useNavigation} from '@react-navigation/native'
import {BaseImage} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {
    arrow_right_voucher,
    ic_checkbox,
    ic_un_checkbox,
    ic_voucher,
} from '@/assets'

const PaymentConfirm = ({navigator}) => {
    const navigation: any = useNavigation()
    const [selected, setSelected] = useState(false)
    useEffect(() => {
        navigator.setOptions({
            headerTransparent: true,
            headerShown: false,
        })
    }, [])

    const itemListCart = () => {
        return (
            <View style={styles.itemCart}>
                <View style={styles.right}>
                    <View style={styles.itemRight}>
                        <View>
                            <BaseImage
                                source={{
                                    uri: 'https://pics.craiyon.com/2024-01-28/kqyd0HHDTYaUxt29IOsQJA.webp',
                                }}
                                style={styles.imgProduct}
                            />
                            <View style={styles.combo}>
                                <Text style={styles.txtCombo}>Combo</Text>
                            </View>
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.productName}>
                                Combo dụng cụ chỉnh nha
                            </Text>
                            <Text style={styles.txtCountProduct}>
                                Số lượng: 01
                            </Text>
                            <Text style={styles.txtPriceProduct}>960,000₫</Text>
                        </View>
                    </View>
                    <View style={styles.itemRightSub}>
                        <View style={styles.line} />
                        <View style={styles.infoSub}>
                            <Text style={styles.txtSubName}>
                                Khí cụ chỉnh nha 1
                            </Text>
                            <View style={styles.countAndPriceSub}>
                                <Text style={styles.txtCount}>
                                    Số lượng: 01
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.itemRightSub}>
                        <View style={styles.line} />
                        <View style={styles.infoSub}>
                            <Text style={styles.txtSubName}>
                                Khí cụ chỉnh nha 1
                            </Text>
                            <View style={styles.countAndPriceSub}>
                                <Text style={styles.txtCount}>
                                    Số lượng: 01
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        )
    }

    const renderVoucher = () => {
        return (
            <BaseTouchable style={styles.selectedVoucher} onPress={() => null}>
                <BaseIcon source={ic_voucher} size={24} />
                <View style={styles.btnBottomRight}>
                    <Text style={styles.txtVoucher}>Nhập mã giảm giá</Text>
                    <BaseIcon source={arrow_right_voucher} size={24} />
                </View>
            </BaseTouchable>
        )
    }

    const renderInfoPayment = () => {
        return (
            <View style={styles.infoPayment}>
                <View style={styles.totalPrice}>
                    <Text style={styles.txtTitleTotalPrice}>
                        Tổng tiền hàng (2 sản phẩm)
                    </Text>
                    <Text style={styles.txtValueTotalPrice}>1,960,000₫</Text>
                </View>
                <View style={styles.totalPrice}>
                    <Text style={styles.txtTitleTotalPrice}>Phí giao hàng</Text>
                    <Text style={styles.txtValueTotalPrice}>0₫</Text>
                </View>
                <View style={styles.totalPrice}>
                    <Text style={styles.txtTitleTotalPrice}>
                        Phiếu giảm giá
                    </Text>
                    <Text style={styles.txtValueTotalPrice}>-260,000₫</Text>
                </View>
                <View style={styles.totalPrice}>
                    <Text style={styles.txtTitleTotalPriceReal}>
                        Tổng thanh toán
                    </Text>
                    <Text style={styles.txtValueTotalPrice}>1,700,000₫</Text>
                </View>
            </View>
        )
    }

    const renderBottom = () => {
        return (
            <View style={styles.btnBottom}>
                <View style={styles.term}>
                    <BaseTouchable onPress={() => setSelected(!selected)}>
                        <BaseIcon
                            size={16}
                            source={selected ? ic_checkbox : ic_un_checkbox}
                        />
                    </BaseTouchable>
                    {/* <Text style={styles.txtTerm}>
                        Đồng ý với
                        <Text style={styles.txtTermActive}>{" "}chính sách mua hàng{" "}</Text>
                        của Việt Đăng
                    </Text> */}
                </View>
                <BaseTouchable style={styles.btnBuy}>
                    <Text style={styles.txtBuy}>Mua hàng 1,700,000 đ</Text>
                </BaseTouchable>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Header
                onPressGoBack={() => navigation.pop()}
                title={'Thanh toán'}
            />
            <View style={styles.body}>
                <ScrollView
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                >
                    {['', '', '', ''].map((item) => itemListCart())}
                    {renderVoucher()}
                    {renderInfoPayment()}
                </ScrollView>
            </View>
            {renderBottom()}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor8,
    },
    body: {
        flex: 1,
    },
    itemCart: {
        flexDirection: 'row',
        marginHorizontal: 12,
        alignItems: 'flex-start',
        paddingVertical: 12,
        backgroundColor: Colors.white,
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    itemRight: {
        marginLeft: 12,
        flexDirection: 'row',
    },
    itemRightSub: {
        marginLeft: 12,
        flexDirection: 'row',
        paddingTop: 24,
    },
    imgProduct: {
        width: 64,
        height: 64,
        borderRadius: 4,
    },
    combo: {
        paddingHorizontal: 4,
        backgroundColor: Colors.blue2,
        position: 'absolute',
        top: 0,
        right: 0,
        alignSelf: 'flex-start',
        borderTopRightRadius: 4,
        borderBottomLeftRadius: 4,
    },
    txtCombo: {
        fontSize: 10,
        lineHeight: 15,
        fontWeight: '500',
        color: Colors.white,
    },
    info: {
        flex: 1,
        marginLeft: 12,
    },
    productName: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        color: Colors.text3,
    },

    right: {
        flex: 1,
    },
    line: {
        width: 64,
    },
    infoSub: {
        marginLeft: 12,
    },
    txtSubName: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '600',
        color: Colors.text3,
    },
    countAndPriceSub: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txtCount: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    list: {
        flexGrow: 1,
        paddingBottom: 110,
    },
    txtCountProduct: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    txtPriceProduct: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 4,
    },
    selectedVoucher: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border2,
        marginHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
    },
    txtVoucher: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text5,
        marginLeft: 8,
    },
    btnBottomRight: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    infoPayment: {
        borderWidth: 0.5,
        borderColor: Colors.border2,
        borderRadius: 12,
        marginTop: 16,
        marginHorizontal: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    txtTitleTotalPrice: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    txtTitleTotalPriceReal: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text3,
    },
    totalPrice: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    txtValueTotalPrice: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    btnBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.white,
        paddingTop: 12,
        paddingBottom: 50,
        borderTopWidth: 1,
        borderTopColor: Colors.backgroundColor2,
        paddingHorizontal: 12,
    },
    term: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtTerm: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        marginLeft: 8,
    },
    txtTermActive: {
        color: Colors.orange,
    },
    txtBuy: {
        fontSize: 18,
        lineHeight: 27,
        fontWeight: '500',
        color: Colors.white,
    },
    btnBuy: {
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        backgroundColor: Colors.orange,
        marginTop: 12,
    },
})

export default memo(PaymentConfirm)
