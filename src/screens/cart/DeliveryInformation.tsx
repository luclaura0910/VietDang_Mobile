import {Colors, formatCurrency, rootNavigation, Spacing} from '@/common'
import {InfoItem, InputOutline, Line} from '@/components'
import {useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {merge} from 'lodash'
import {Button, Checkbox, ScrollView, Text, View} from 'native-base'
import React, {FC, memo} from 'react'
import {Controller} from 'react-hook-form'
import {StyleSheet} from 'react-native'
import {useDeliveryInfo} from './hooks/useDeliveryInfo'
import PaymentCheckout from './PaymentCheckout'
import Header from '../setting/components/Header'

const DeliveryInformation: FC<INavigatorProps> = ({navigator, params}) => {
    const {data, control, handleSubmit, setValue, watch} =
        useDeliveryInfo(params)
    const {t} = useTranslation()

    const {
        addressContract,
        paymentMethod,
        name,
        taxCode,
        exchangeRate,
        warehouse,
        code,
    } = data

    const onPress = (dataEdit) => {
        navigator?.push?.({
            screen: PaymentCheckout,
            options: {title: t('payment.title'), headerShown: false},
            params: {dataUser: {...merge(data, dataEdit)}},
        })
    }

    const renderName = () => {
        return (
            <Controller
                control={control}
                name="buyerName"
                render={({field: {value, onChange}}) => (
                    <>
                        <InputOutline
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderRadius: 12,
                                borderColor: Colors.border2,
                                marginTop: 4,
                            }}
                        />
                        {/* <Line backgroundColor={Colors.gray[200]} /> */}
                    </>
                )}
            />
        )
    }

    const renderPhone = () => {
        return (
            <Controller
                control={control}
                name="buyerPhoneNumber"
                render={({field: {value, onChange}}) => (
                    <>
                        <InputOutline
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderRadius: 12,
                                borderColor: Colors.border2,
                                marginTop: 4,
                            }}
                        />
                        {/* <Line backgroundColor={Colors.gray[200]} /> */}
                    </>
                )}
            />
        )
    }

    const renderAddress = () => {
        return (
            <Controller
                control={control}
                name="deliveryAddress"
                render={({field: {value, onChange}}) => (
                    <>
                        <InputOutline
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderRadius: 12,
                                borderColor: Colors.border2,
                                marginTop: 4,
                            }}
                        />
                        {/* <Line backgroundColor={Colors.gray[200]} /> */}
                    </>
                )}
            />
        )
    }

    const renderNotes = () => {
        return (
            <Controller
                control={control}
                name="orderNotes"
                render={({field: {value, onChange}}) => (
                    <>
                        <InputOutline
                            multiline
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderRadius: 12,
                                borderColor: Colors.border2,
                                marginTop: 4,
                            }}
                        />
                    </>
                )}
            />
        )
    }

    const renderDescriptionRow = (title, value, titleStyle, valueStyle) => {
        return (
            <View style={styles.descRowItem}>
                <Text style={titleStyle}>{title}</Text>
                <Text style={valueStyle}>{value}</Text>
            </View>
        )
    }

    const renderOrderDescription = () => {
        return (
            <View style={[styles.descriptionContainer]}>
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Thông tin khách hàng
                    </Text>
                    {renderDescriptionRow(
                        'Người mua',
                        `${name}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'ID sale',
                        `${code}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Kho',
                        `${warehouse?.name}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                </View>
                <View style={styles.line}></View>
                <View style={styles.descriptionSectionContainer}>
                    <Text style={styles.descriptionSectionTitle}>
                        Thông tin thanh toán
                    </Text>
                    {renderDescriptionRow(
                        'Hình thức thanh toán',
                        `${paymentMethod?.name}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Mã số thuế',
                        'Đạng cập nhật',
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Địa chỉ hoá đơn',
                        `${addressContract}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Tỉ giá',
                        `${exchangeRate?.rate}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                    {renderDescriptionRow(
                        'Đơn vị thanh toán',
                        `${exchangeRate?.code}`,
                        styles.descRowTitle,
                        styles.descRowValue,
                    )}
                </View>
            </View>
        )
    }

    return (
        <View style={styles.flex1}>
            <Header
                title="Thông tin báo giá"
                onPressGoBack={() => navigator.pop()}
            />
            <ScrollView style={styles.scrollView} bounces={true}>
                <Text
                    style={{
                        marginLeft: Spacing[2],
                        fontSize: 14,
                        fontWeight: '500',
                        color: Colors.text3,
                    }}
                >
                    Thông tin nhận hàng
                </Text>
                <InfoItem
                    styleTitle={{
                        fontSize: 12,
                        fontWeight: '500',
                        color: Colors.text2,
                    }}
                    title={'Người mua'}
                    renderValue={renderName}
                />
                <InfoItem
                    styleTitle={{
                        fontSize: 12,
                        fontWeight: '500',
                        color: Colors.text2,
                    }}
                    title={t('payment.phone')}
                    renderValue={renderPhone}
                />
                <InfoItem
                    styleTitle={{
                        fontSize: 12,
                        fontWeight: '500',
                        color: Colors.text2,
                    }}
                    title={'Địa chỉ giao hàng'}
                    renderValue={renderAddress}
                />
                <InfoItem
                    styleTitle={{
                        fontSize: 12,
                        fontWeight: '500',
                        color: Colors.text2,
                    }}
                    title={'Ghi chú'}
                    renderValue={renderNotes}
                />
                <Checkbox
                    style={{marginVertical: 12, marginHorizontal: Spacing[2]}}
                    value=""
                    isChecked={watch('billing')}
                    onChange={(isGet) => setValue('billing', isGet)}
                >
                    <Text>{t('payment.getBill')}</Text>
                </Checkbox>

                {renderOrderDescription()}

                {/* <Text style={styles.title}>{t('payment.infoGuest')}</Text>
                <InfoItem title={t('setting.namePartner')} value={name} />
                <InfoItem title={t('payment.codePartner')} value={code} />
                <InfoItem
                    title={t('payment.warehouse')}
                    value={warehouse?.name}
                />
                <Text style={styles.title}>{t('payment.infoPayment')}</Text>
                <InfoItem
                    title={t('payment.paymentMethod')}
                    value={paymentMethod?.name}
                />
                <InfoItem
                    title={t('payment.MST')}
                    value={taxCode ?? t('payment.taxUpdating')}
                />
                <InfoItem
                    title={t('payment.addressContract')}
                    value={addressContract}
                />
                <InfoItem
                    title={t('payment.paymentMethod')}
                    value={paymentMethod?.name}
                />
                <InfoItem
                    title={t('payment.exchangeRate')}
                    value={exchangeRate?.rate + ''}
                />
                <InfoItem
                    title={t('payment.paymentUnit')}
                    value={exchangeRate?.code}
                /> */}
                <View style={{height: 20}} />
            </ScrollView>
            <View
                style={{
                    backgroundColor: Colors.white,
                    borderTopColor: Colors.backgroundColor2,
                    borderTopWidth: 1,
                }}
            >
                <Button
                    style={styles.viewBottom}
                    onPress={handleSubmit(onPress)}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.white,
                        }}
                    >
                        {t('continue')}
                    </Text>
                </Button>
            </View>
        </View>
    )
}

export default memo(DeliveryInformation)

const styles = StyleSheet.create({
    flex1: {flex: 1, backgroundColor: Colors.white},
    scrollView: {
        paddingHorizontal: Spacing[1],
        paddingTop: Spacing[1],
    },
    viewBottom: {
        marginVertical: Spacing[5],
        marginHorizontal: Spacing[5],
        justifyContent: 'space-around',
        borderRadius: 12,
        backgroundColor: Colors.orange,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginVertical: Spacing[3],
        paddingVertical: Spacing[2],
        textAlign: 'center',
        backgroundColor: Colors.gray[100],
    },
    descriptionContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'flex-start',
        backgroundColor: 'transparent',
        gap: 12,
        borderColor: Colors.border2,
        borderWidth: 0.5,
        borderRadius: 12,
        marginTop: 12,
        marginHorizontal: Spacing[2],
        padding: 12,
    },
    descriptionSectionContainer: {
        alignSelf: 'stretch',
        gap: 14,
        marginBottom: 12,
    },
    descriptionSectionTitle: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
    },
    descRowItem: {
        // flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    descRowTitle: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text2,
    },
    descRowValue: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
        flexWrap: 'wrap',
        flexShrink: 1,
        textAlign: 'right',
    },
    line: {
        width: '100%',
        backgroundColor: Colors.backgroundColor2,
        height: 1,
    },
})
