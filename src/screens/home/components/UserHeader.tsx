import {BaseImage} from '@/components'
import React, {memo} from 'react'
import {Text, View, StyleSheet, Platform} from 'react-native'
import {Colors} from '@/common'
import {icNotification, icShoppingTab} from '@/assets'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {selectTotalCart} from '@/ducks'
import {useSelector} from 'react-redux'
interface UserHeaderProps {
    avatar?: string
    title?: string
    username?: string
    onPressSetting?: () => void
    onPressNotification: () => void
    showNewsNoti?: boolean
    onPressNavigateCart(): void
}

const UserHeader = (props: UserHeaderProps) => {
    const total = useSelector(selectTotalCart)
    const {
        avatar = 'https://yymedia.codeprime.net/media/characters/ca72466490.jpg',
        title,
        username,
        onPressNavigateCart,
        onPressNotification,
        showNewsNoti = true,
    } = props
    return (
        <View style={styles.container}>
            <View style={styles.left}>
                <View>
                    <BaseImage
                        source={{
                            uri: avatar,
                        }}
                        size="small"
                        style={styles.avatar}
                        resizeMode="cover"
                    />
                </View>
                <View style={styles.username}>
                    <Text style={styles.txtTitle}>{title}</Text>
                    <Text style={styles.txtUseName} numberOfLines={1}>
                        {username}
                    </Text>
                </View>
            </View>
            <BaseTouchable
                customStyle={styles.right}
                onPress={() => onPressNavigateCart()}
            >
                <View style={styles.icNotification}>
                    <BaseIcon
                        size={20}
                        source={icShoppingTab}
                        customStyle={styles.icShoppingTab}
                    />
                    {total.HAS_UNIT_PRICE > 0 && (
                        <View style={styles.amount}>
                            <Text style={styles.txtAmountRight}>
                                {total.HAS_UNIT_PRICE}
                            </Text>
                        </View>
                    )}
                </View>
            </BaseTouchable>
            <BaseTouchable
                customStyle={styles.right}
                onPress={() => onPressNotification()}
            >
                <View style={styles.icNotification}>
                    <BaseIcon size={20} source={icNotification} />
                    {showNewsNoti && (
                        <View style={styles.newNotification}></View>
                    )}
                </View>
            </BaseTouchable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        paddingBottom: 8,
        marginTop: Platform.OS === 'ios' ? 0 : 24,
        backgroundColor: Colors.backgroundColor4,
    },
    left: {
        flex: 1,
        flexDirection: 'row',
    },
    right: {},
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border2,
    },
    txtTitle: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: Colors.text2,
    },
    txtUseName: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.text3,
    },
    username: {
        marginLeft: 12,
        flexShrink: 1,
    },
    icNotification: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.backgroundColor2,
        backgroundColor: Colors.backgroundColor3,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    newNotification: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.orange,
        position: 'absolute',
        right: 1,
        top: 1,
    },
    icShoppingTab: {
        tintColor: Colors.gray5,
    },
    txtAmountRight: {
        fontSize: 10,
        fontWeight: '500',
        lineHeight: 15,
        color: Colors.white,
    },
    amount: {
        backgroundColor: Colors.orange,
        paddingHorizontal: 4,
        alignSelf: 'flex-end',
        borderRadius: 20,
        position: 'absolute',
        top: -5,
        right: -5,
    },
})

export default memo(UserHeader)
