import React, {memo} from 'react'
import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import Header from './components/Header'
import {Colors, rootNavigation, Sizes} from '@/common'
import ContactItem from './components/ContactItem'
import {settingConstants} from './const'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_map_gray, ic_phone_gray, img_head_office} from '@/assets'
import FastImage from 'react-native-fast-image'
import {FontAwesomeIcon} from '@/components/icon'
import { introduceConst } from './const/introduce'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'

const Contact = () => {
    const handleViewMap = () => {
        Linking.openURL(introduceConst.MAP_LINK.main)
    }

    const handlePressContact = (link: string) => {
        Linking.openURL(link)
    }

    return (
        <View style={styles.container}>
            <Header
                title="Liên hệ"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <ScrollView style={styles.body}>
                <Text style={styles.txtDescription}>
                    Để cập nhật các thông tin sản phẩm, hội thảo và khuyến mãi
                    mới nhất, vui lòng liên hệ tới:
                </Text>
                <View style={styles.customStyle}>
                    {settingConstants.socialList.map((item) => {
                        return (
                            <ContactItem
                                title={item.title}
                                iconLeft={item.image}
                                key={item.id}
                                onPress={() => handlePressContact(item.link)}
                            />
                        )
                    })}
                </View>

                <View style={styles.information}>
                    <Text style={styles.txtTitle}>Trụ sở chính</Text>
                    <View style={styles.border}></View>
                    <View style={styles.row}>
                        <BaseIcon source={ic_phone_gray} size={20} />
                        <Text style={styles.txtPhone}>(028) 6292 2245</Text>
                    </View>
                    <View style={styles.row}>
                        <BaseIcon source={ic_map_gray} size={20} />
                        <Text style={styles.txtPhone}>
                            17 Sông Thương, Phường 02, Quận Tân Bình, TP. Hồ Chí
                            Minh
                        </Text>
                    </View>
                </View>

                <View style={styles.mapHeadOfficeWrapper}>
                    <FastImage
                        source={img_head_office}
                        style={styles.mapHeadOffice}
                    />
                    <BaseTouchable
                        style={styles.buttonMap}
                        onPress={handleViewMap}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.textViewMap}>Xem bản đồ</Text>
                        <FontAwesomeIcon
                            iconName="location-arrow"
                            size={Sizes[5]}
                            color={Colors.orange}
                            style={{
                                transform: [{rotate: '45deg'}],
                            }}
                        />
                    </BaseTouchable>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
    },
    txtDescription: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.gray5,
        textAlign: 'center',
    },
    customStyle: {
        marginTop: 16,
    },
    information: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 12,
        marginHorizontal: 12,
    },
    txtTitle: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
    },
    border: {
        height: 1,
        width: '100%',
        marginTop: 12,
        backgroundColor: Colors.border2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
    },
    txtPhone: {
        marginLeft: 4,
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.gray5,
    },
    mapHeadOfficeWrapper: {
        position: 'relative',
        paddingVertical: 20,
        paddingHorizontal: 12,
    },
    mapHeadOffice: {
        width: '100%',
        height: 192,
        borderRadius: 16,
    },
    buttonMap: {
        position: 'absolute',
        bottom: 20 + 12,
        backgroundColor: Colors.white,
        left: 12 + 12,
        flexDirection: 'row',
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    textViewMap: {
        color: Colors.orange,
        fontSize: 12,
        lineHeight: 18,
    }
})

export default memo(Contact)
