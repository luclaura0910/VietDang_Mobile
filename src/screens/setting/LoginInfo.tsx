import {ic_account, ic_edit_profile, ic_phone, img_background_info} from '@/assets'
import React, {memo} from 'react'
import {View, Text, StyleSheet, ImageBackground, Dimensions} from 'react-native'
import Header from './components/Header'
import {useNavigation} from '@react-navigation/native'
import {Colors} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import InformationItemRow from './components/InformationItemRow'
import { ic_email, ic_faceId } from '@/assets/images'
const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height
const LoginInfo = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <ImageBackground
                source={img_background_info}
                resizeMode="cover"
                style={styles.imageBackground}
            >
                <Header
                    title="Tài khoản của tôi"
                    onPressGoBack={() => navigation.goBack()}
                />
                <View style={styles.body}>
                    <View style={styles.avatar}>
                        <BaseImage
                            source={{
                                uri: 'https://i.pinimg.com/736x/03/5d/8e/035d8e680105d2175fd2291bcdd5b0ff.jpg',
                            }}
                            style={styles.imgAvatar}
                        />
                        <View style={styles.edit}>
                            <BaseIcon source={ic_edit_profile} size={16} />
                        </View>
                    </View>
                    <View style={styles.information}>
                        <Text style={styles.txtInformation}>
                            Thông tin cá nhân
                        </Text>
                        <InformationItemRow
                            title={'Họ và tên'}
                            value={'Lê Bùi Trâm Anh'}
                            iconLeft={ic_account}
                        />
                        <InformationItemRow
                            title={'Số điện thoại'}
                            value={'+84334105721'}
                            iconLeft={ic_phone}
                        />
                        <InformationItemRow
                            title={'Email'}
                            value={'lane@example.com'}
                            iconLeft={ic_email}
                        />
                        <Text style={styles.txtSetting}>
                            Cài đặt
                        </Text>
                        <InformationItemRow
                            title={'Cho phép Face ID'}
                            value={'Sử dụng Face ID để đăng nhập'}
                            iconLeft={ic_faceId}
                        />
                    </View>
                </View>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageBackground: {
        width: windowWidth,
        height: windowHeight,
    },
    body: {
        flex: 1,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        borderWidth: 1,
        borderColor: Colors.gray4,
        marginTop: 19,
        alignSelf: 'center',
    },
    imgAvatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
    },
    information: {
        flex: 1,
        marginTop: 28,
        backgroundColor: Colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    edit: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.white_two,
        position: 'absolute',
        bottom: -5,
        right: -5,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: Colors.backgroundColor2,
    },
    txtInformation: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
        color: Colors.text2,
        textAlign: 'center',
        marginTop: 20,
    },
    txtSetting: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
        color: Colors.text2,
        textAlign: 'center',
        marginTop: 20,
    },
})

export default memo(LoginInfo)
