import {ic_map_gray, ic_phone_gray, img_introduce} from '@/assets'
import {Colors, rootNavigation} from '@/common'
import React, {memo} from 'react'
import {
    View,
    StyleSheet,
    ImageBackground,
    Dimensions,
    Text,
    ScrollView,
} from 'react-native'
import Header from './components/Header'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {settingConstants} from './const'

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

const Introduce = () => {
    // !Render
    // Render function
    const renderSubItemInfo = (title, value) => {
        return (
            <View style={styles.subItemInfo}>
                <Text style={styles.txtTitleSubItemInfo}>{title}</Text>
                {Array.isArray(value) ? (
                    value.map((item) => (
                        <View key={item}>
                            <Text style={styles.txtValueSubItemInfo} >
                                {item}
                            </Text>
                        </View>
                    ))
                ) : (
                    <Text style={styles.txtValueSubItemInfo}>{value}</Text>
                )}
            </View>
        )
    }

    const renderSubItemInfo2 = (title, phone, address, titleActive) => {
        return (
            <View style={styles.information}>
                <Text
                    style={[
                        styles.txtTitle,
                        {color: titleActive ? Colors.orange : Colors.text3},
                    ]}
                >
                    {title}
                </Text>
                <View style={styles.borderItem}></View>
                <View style={styles.row}>
                    <BaseIcon source={ic_phone_gray} size={20} />
                    <Text style={styles.txtPhone}>{phone}</Text>
                </View>
                <View style={styles.row}>
                    <BaseIcon source={ic_map_gray} size={20} />
                    <View style={styles.address}>
                        <Text style={styles.txtPhone}>{address}</Text>
                    </View>
                </View>
            </View>
        )
    }

    // Render main
    return (
        <View style={styles.container}>
            <ImageBackground
                source={img_introduce}
                resizeMode="cover"
                style={styles.imageBackground}
            >
                <View style={styles.body}>
                    <Header
                        onPressGoBack={() => rootNavigation.current?.goBack?.()}
                    />
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        style={styles.scroll}
                    >
                        <Text style={styles.txtIntroduce}>Giới thiệu</Text>
                        <View style={styles.sloganWrapper}>
                            <Text
                                style={styles.txtName}
                            >{`Trang Thiết bị Y Nha khoa`}</Text>
                            <Text style={styles.txtName}>{`Việt Đăng`}</Text>
                        </View>
                        <Text
                            style={styles.txtDescription}
                        >{`Cam kết cung cấp các sản phẩm, dịch vụ, giải pháp và tư vấn toàn diện, nhằm nâng cao hiệu quả kinh doanh và hành nghề của khách hàng.`}</Text>
                        <View style={styles.border} />
                        <Text style={styles.txtName2}>{`Thành lập`}</Text>
                        <Text
                            style={styles.txtDescription}
                        >{`Công ty Cổ phần Trang Thiết bị Y Nha khoa Việt Đăng, thành lập năm 2000, là đơn vị phân phối sản phẩm Thiết Bị Y Nha Khoa hàng đầu tại Việt Nam, với trụ sở chính tại Thành phố Hồ Chí Minh.`}</Text>
                        <View style={[styles.itemInfo]}>
                            {settingConstants.introduceConst.aboutSectionData.map(
                                (item) => {
                                    return renderSubItemInfo(
                                        item.title,
                                        item.description,
                                    )
                                },
                            )}
                        </View>
                        <View style={styles.border} />
                        <Text
                            style={styles.txtName2}
                        >{`Trụ sở và các chi nhánh`}</Text>
                        <View style={styles.itemInfo}>
                            {settingConstants.introduceConst.headQuarterAndBranchOffice.map(
                                (item) => {
                                    return renderSubItemInfo2(
                                        item.name,
                                        item.phone,
                                        item.address,
                                        Boolean(item.isMain),
                                    )
                                },
                            )}
                        </View>
                    </ScrollView>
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
    scroll: {
        paddingHorizontal: 12,
    },
    txtIntroduce: {
        fontSize: 18,
        lineHeight: 27,
        fontWeight: '600',
        color: Colors.text3,
        textAlign: 'center',
        marginTop: 84,
    },
    txtName: {
        fontSize: 22,
        lineHeight: 33,
        fontWeight: '700',
        color: Colors.text3,
        textAlign: 'center',
    },
    txtDescription: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text2,
        textAlign: 'center',
        marginTop: 16,
    },
    border: {
        width: 65,
        height: 1,
        backgroundColor: Colors.text4,
        alignSelf: 'center',
        marginTop: 24,
    },
    txtName2: {
        fontSize: 22,
        lineHeight: 33,
        fontWeight: '700',
        color: Colors.text3,
        textAlign: 'center',
        marginTop: 24,
    },
    itemInfo: {
        paddingVertical: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    subItemInfo: {
        // 24 is padding main
        // 8 is gap
        width: (windowWidth - 24 - 8 * 2) / 3,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        flexDirection: 'column',
        paddingHorizontal: 6,
        alignItems: 'center',
        borderRadius: 12,
        height: 122,
    },
    txtTitleSubItemInfo: {
        fontSize: 24,
        lineHeight: 42,
        fontWeight: '600',
        color: Colors.text3,
    },
    txtValueSubItemInfo: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text2,
        textAlign: 'center',
    },
    information: {
        backgroundColor: Colors.white,
        height: 'auto',
        borderRadius: 12,
        padding: 12,
        width: (windowWidth - 24 - 8) / 2,
    },
    txtTitle: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
    },
    borderItem: {
        height: 1,
        width: '100%',
        marginTop: 12,
        backgroundColor: Colors.border2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: 12,
    },
    txtPhone: {
        marginLeft: 4,
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.gray5,
    },
    address: {
        flex: 1,
    },
    sloganWrapper: {
        marginTop: 16,
    },
})

export default memo(Introduce)
