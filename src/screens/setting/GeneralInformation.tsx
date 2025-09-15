import {ic_account, ic_edit_profile, ic_phone} from '@/assets'
import React, {memo, useEffect, useState} from 'react'
import {View, StyleSheet, ScrollView} from 'react-native'
import Header from './components/Header'
import {Colors, rootNavigation, uploadImage} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import InformationItemRow from './components/InformationItemRow'
import {
    ic_address,
    ic_bill,
    ic_email,
    ic_exchange,
    ic_GPS,
    ic_payment,
    ic_tax_code,
    ic_warehouse,
} from '@/assets/images'
import {useTranslation} from 'react-i18next'
import {getDataInfoUser} from '../cart/helper'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {launchImageLibrary} from 'react-native-image-picker'
import {Authentication} from '@/core'
import {changeAvatar} from './helpers'
const GeneralInformation = ({navigator}) => {
    const [data, setData] = useState<any>({})
    const {t} = useTranslation()

    const openDocument = () => {
        launchImageLibrary({mediaType: 'photo', selectionLimit: 1}).then(
            openImageLocal,
        )
    }

    const auth = Authentication.getAuthn() || {}

    const openImageLocal = async ({assets: [image]}: any) => {
        try {
            const imageUpload = await uploadImage({
                uri: image.uri,
                type: image.type,
                name: image.fileName,
            })
            if (imageUpload.id) {
                Authentication.saveUserData({
                    ...auth,
                    avatarImageUrl: imageUpload.url,
                })
                await changeAvatar(imageUpload.id)
                setData((prev) => ({
                    ...prev,
                    avatarImage: {
                        id: imageUpload.id,
                        url: imageUpload.url,
                    },
                }))
            }
        } catch (error) {
            console.log('imageUpload error', error)
        }
    }

    useEffect(() => {}, [])

    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
        getDataInfoUser('')
            .then((dataUser) => setData(dataUser))
            .catch(() => {})
    }, [])

    return (
        <View style={styles.container}>
            <Header
                title="Tài khoản của tôi"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <View style={styles.body}>
                <BaseTouchable onPress={openDocument}>
                    <View style={styles.avatar}>
                        <BaseImage
                            source={{
                                uri: data?.avatarImage?.url ?? '',
                            }}
                            style={styles.imgAvatar}
                        />
                        <View style={styles.edit}>
                            <BaseIcon source={ic_edit_profile} size={16} />
                        </View>
                    </View>
                </BaseTouchable>
                <ScrollView
                    style={styles.information}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.contentContainerStyle}
                >
                    <InformationItemRow
                        title={'Tên chủ tài khoản'}
                        value={data?.name ?? t('product.infoUpdating')}
                        iconLeft={ic_account}
                    />
                    <InformationItemRow
                        title={'Số điện thoại'}
                        value={
                            data?.phoneNumber1 ??
                            data?.phoneNumber2 ??
                            t('product.infoUpdating')
                        }
                        iconLeft={ic_phone}
                    />
                    <InformationItemRow
                        title={'Email'}
                        value={data?.email ?? t('product.infoUpdating')}
                        iconLeft={ic_email}
                    />
                    <InformationItemRow
                        title={'Mã số thuế'}
                        value={data?.taxCode ?? t('product.infoUpdating')}
                        iconLeft={ic_tax_code}
                    />
                    <InformationItemRow
                        title={'Địa chỉ giao hoá đơn'}
                        value={data?.address ?? t('product.infoUpdating')}
                        iconLeft={ic_address}
                    />
                    <InformationItemRow
                        title={'Địa chỉ giao hàng'}
                        value={data?.address ?? t('product.infoUpdating')}
                        iconLeft={ic_GPS}
                    />
                    {/* <InformationItemRow
                        title={'Hình thức thanh toán'}
                        value={
                            data?.paymentMethod?.name ??
                            t('product.infoUpdating')
                        }
                        iconLeft={ic_bill}
                    />
                    <InformationItemRow
                        title={'Đơn vị thanh toán'}
                        value={
                            data?.exchangeRate?.code ??
                            t('product.infoUpdating')
                        }
                        iconLeft={ic_payment}
                    />
                    <InformationItemRow
                        title={'Tỷ giá'}
                        value={
                            data?.exchangeRate?.rate ??
                            t('product.infoUpdating')
                        }
                        iconLeft={ic_exchange}
                    />
                    <InformationItemRow
                        title={'Kho'}
                        value={
                            data?.warehouse?.name ?? t('product.infoUpdating')
                        }
                        iconLeft={ic_warehouse}
                    /> */}
                </ScrollView>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    contentContainerStyle: {
        paddingBottom: 50,
    },
})

export default memo(GeneralInformation)
