import {
    arrow_right_edit_info,
    ic_change_pass,
    ic_guarantee,
    ic_introduce,
    ic_logout,
    ic_phone_setting,
    ic_refund,
    ic_reporting,
    ic_term_of_service,
    icGear,
    icTrash,
    icVersion,
    img_background_setting,
} from '@/assets'
import {buildVersion} from '../../../appVersion.json'
import React, {memo, useCallback, useState} from 'react'
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Dimensions,
    Alert,
    ActivityIndicator,
} from 'react-native'
import {Colors, startFeature} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import ItemSetting from './components/ItemSetting'
import {Authentication} from '@/core'
import {useAnalytic} from '@/core/analytic'
import {deleteAccount} from './helper'
import {useFocusEffect} from '@react-navigation/native'

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height
const SettingTab = () => {
    const [loading, setLoading] = useState<boolean>(false)
    const navigatePhoneSetting = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'PhoneSetting'},
        })
    }
    const navigateGeneralInformation = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'GeneralInformation'},
        })
    }
    const navigateContact = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'Contact'},
        })
    }
    const navigateGuarantee = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'Guarantee'},
        })
    }
    const navigateRefund = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'Refund'},
        })
    }
    const navigateIntroduce = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'Introduce'},
        })
    }

    const navigateReporting = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'ReportDebt'},
        })
    }

    const navigateToChangePassword = () => {
        startFeature({
            feature: 'Setting',
            params: {screen: 'ChangePassword'},
        })
    }

    const navigateTermOfService = () => {
        startFeature({
            feature: 'TermOfServiceScreen',
            params: {},
        })
    }

    const navigateSetting = () => {
        startFeature({
            feature: 'SettingDetail',
            params: {},
        })
    }
    const analytic = useAnalytic()

    const [dataUser, setDataUser] = useState<any>({})
    const [isStaff, setIsStaff] = useState<boolean>(false)

    useFocusEffect(
        useCallback(() => {
            const auth = Authentication.getAuthn() || {}
            setDataUser(auth)
            setIsStaff(auth.accountType === 'STAFF')

            // Optional: clean-up function
            return () => {}
        }, []),
    )

    const renderCustomerHeader = () => {
        return (
            <View style={styles.avatar}>
                <BaseImage
                    source={{
                        uri: dataUser?.avatarImageUrl,
                    }}
                    style={styles.imgAvatar}
                />
                <View style={styles.information}>
                    <Text style={styles.txtUsername}>
                        {dataUser?.name ?? '-'}
                    </Text>
                    {/* <Text style={styles.txtPaymentLimit}>
                        Hạn thanh toán:{' '}
                        <Text style={styles.txtDate}>09/12/2024</Text>
                    </Text> */}
                    <BaseTouchable
                        customStyle={styles.editInfo}
                        onPress={() => navigateGeneralInformation()}
                    >
                        <Text style={styles.txtEdit}>Thông tin cá nhân</Text>
                        <BaseIcon source={arrow_right_edit_info} size={18} />
                    </BaseTouchable>
                </View>
            </View>
        )
    }

    const renderStaffHeader = () => {
        return (
            <View style={styles.staffAvatar}>
                <BaseImage
                    source={{
                        uri: dataUser?.avatarImageUrl,
                    }}
                    style={styles.imgAvatar}
                />
                <Text style={styles.txtUsername}>{dataUser?.name ?? '-'}</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {loading && (
                <View style={styles.loading}>
                    <ActivityIndicator color="black" size={'large'} />
                </View>
            )}
            <ImageBackground
                source={img_background_setting}
                resizeMode="cover"
                style={styles.imageBackground}
            >
                <View style={styles.body}>
                    {isStaff ? renderStaffHeader() : renderCustomerHeader()}
                    <View style={styles.setting}>
                        {!isStaff && (
                            <ItemSetting
                                detail={true}
                                title={'Giới thiệu'}
                                iconLeft={ic_introduce}
                                onPress={() => navigateIntroduce()}
                            />
                        )}
                        <ItemSetting
                            detail={true}
                            title={'Liên hệ'}
                            iconLeft={ic_phone_setting}
                            onPress={() => navigateContact()}
                        />
                        {/* {!isStaff && (
                            <ItemSetting
                                detail={true}
                                title={'Bảo hành'}
                                iconLeft={ic_guarantee}
                                onPress={() => navigateGuarantee()}
                            />
                        )} */}
                        {/* {!isStaff && (
                            <ItemSetting
                                detail={true}
                                title={'Trả hàng/Hoàn tiền'}
                                iconLeft={ic_refund}
                                onPress={() => navigateRefund()}
                            />
                        )} */}
                        {!isStaff && (
                            <ItemSetting
                                detail={true}
                                title={'Báo cáo/Công nợ'}
                                iconLeft={ic_reporting}
                                onPress={() => navigateReporting()}
                            />
                        )}
                        <ItemSetting
                            detail={true}
                            title={'Đổi mật khẩu'}
                            iconLeft={ic_change_pass}
                            onPress={() => navigateToChangePassword()}
                        />
                        <ItemSetting
                            detail={true}
                            title={'Điều khoản & Chính sách'}
                            iconLeft={ic_term_of_service}
                            onPress={() => navigateTermOfService()}
                        />
                        <ItemSetting
                            detail={true}
                            title={'Cài đặt'}
                            iconLeft={icGear}
                            onPress={() => navigateSetting()}
                        />
                        <BaseTouchable
                            customStyle={styles.containerBtn}
                            disabled={true}
                        >
                            <BaseIcon source={icVersion} size={24} />
                            <View style={styles.right}>
                                <Text style={[styles.txtTitle]}>
                                    Phiên bản ứng dụng
                                </Text>
                            </View>
                            <Text style={[styles.txtTitle, {marginRight: 8}]}>
                                {buildVersion}
                            </Text>
                        </BaseTouchable>
                        <ItemSetting
                            detail={false}
                            title={'Đăng xuất'}
                            iconLeft={ic_logout}
                            onPress={() => {
                                analytic.logEventLogout(() => {
                                    Authentication.logout()
                                    Authentication.gotoLogin()
                                })
                            }}
                        />
                        <ItemSetting
                            detail={false}
                            title={'Xoá tài khoản'}
                            iconLeft={icTrash}
                            onPress={() => {
                                const accountId =
                                    Authentication.getAuthn().accountId
                                Alert.alert(
                                    'Xoá tài khoản',
                                    'Bạn có chắc chắn muốn xoá tài khoản?',
                                    [
                                        {
                                            text: 'Hủy',
                                            onPress: () => {},
                                            style: 'cancel',
                                        },
                                        {
                                            text: 'Đồng ý',
                                            onPress: async () => {
                                                Alert.alert(
                                                    'Yêu cầu của bạn đã được gửi',
                                                )
                                                deleteAccount(accountId)
                                            },
                                        },
                                    ],
                                )
                            }}
                            txtStyle={{color: '#D2585F'}}
                        />
                    </View>
                </View>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    containerBtn: {
        flexDirection: 'row',
        marginHorizontal: 12,
        marginBottom: 24,
    },
    right: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginLeft: 12,
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
    },
    container: {
        flex: 1,
    },
    imageBackground: {
        width: windowWidth,
        height: windowHeight,
        paddingTop: 50,
    },
    body: {
        flex: 1,
    },
    avatar: {
        marginTop: 19,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    staffAvatar: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 150,
        gap: 12,
    },
    imgAvatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 1,
        borderColor: Colors.gray4,
    },
    setting: {
        flex: 1,
        marginTop: 28,
        backgroundColor: Colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingTop: 24,
    },
    information: {
        flex: 1,
        marginLeft: 24,
    },
    txtUsername: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
    },
    txtPaymentLimit: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text3,
        marginTop: 3.5,
    },
    txtDate: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    txtEdit: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.orange,
    },
    editInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    loading: {
        width: windowWidth,
        height: windowHeight,
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        zIndex: 199,
        paddingTop: '60%',
    },
})

export default memo(SettingTab)
