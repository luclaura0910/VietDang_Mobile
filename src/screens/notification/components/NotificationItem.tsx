import {ic_arrow_right, imgShoppingCart} from '@/assets'
import {Colors, Spacing, formatDateNoti} from '@/common'
import { BaseImage } from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import React, {FC, memo} from 'react'
import {StyleSheet, TouchableOpacity, View, Text} from 'react-native'


interface Props {
    title?: string
    body?: string
    sentTime?: number
    icon?: any
    onPress?: () => void
    item?: any
}

const NotificationItem: FC<Props> = ({
    title,
    body,
    sentTime,
    icon,
    onPress,
    item,
}) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.container]}>
            <View style={styles.viewContent}>
                <View style={styles.bgIcon}>
                    <BaseImage
                        source={icon}
                        style={styles.iconNoti}
                        size="small"
                    />
                    {!item?.isRead && <View style={styles.isRead}></View>}
                </View>
                <View style={styles.flex1}>
                    <View style={styles.rowTitle}>
                        <Text
                            style={[
                                styles.txtTitle,
                                {
                                    color: !item?.isRead
                                        ? Colors.text3
                                        : Colors.text4,
                                },
                            ]}
                        >
                            {title}
                        </Text>
                        <BaseIcon source={ic_arrow_right} size={20} />
                    </View>
                    <Text
                        style={[
                            styles.txtBody,
                            {
                                color: !item?.isRead
                                    ? Colors.gray5
                                    : Colors.text4,
                            },
                        ]}
                    >
                        {body}
                    </Text>
                    <Text style={styles.txtTime}>
                        {formatDateNoti(sentTime)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(NotificationItem)

const styles = StyleSheet.create({
    flex1: {flex: 1},
    container: {
        flex: 1,
        padding: Spacing[2],
        marginVertical: Spacing[1],
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewContent: {flex: 1, flexDirection: 'row', alignItems: 'flex-start'},
    bgIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 0.5,
        borderColor: Colors.backgroundColor2,
        backgroundColor: Colors.backgroundColor3,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    iconNoti: {width: '100%', height: '100%', borderRadius: 1000},
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    txtBody: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.gray5,
        marginTop: 4,
    },
    txtTime: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text4,
        marginTop: 4,
    },
    isRead: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.orange,
        position: 'absolute',
        right: 0,
        top: 0,
    },
    rowTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
})
