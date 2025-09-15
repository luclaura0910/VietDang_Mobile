import {ic_introduce, ic_arrow_right} from '@/assets'
import {Colors} from '@/common'
import { FastImageAutoHeight } from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {memo} from 'react'
import {View, Text, StyleSheet, StyleProp, TextStyle} from 'react-native'

interface ContactItemProps {
    title?: string
    iconLeft?: string
    onPress?(): void
    customStyle?: StyleProp<TextStyle>
    tintColor?: string
}

const ContactItem = (props: ContactItemProps) => {
    const {
        iconLeft = ic_introduce,
        title = 'Giới thiệu',
        onPress,
        customStyle,
    } = props
    return (
        <BaseTouchable
            customStyle={[styles.container, customStyle]}
            onPress={onPress}
        >
            <View style={styles.leftWrapper}>
                <BaseIcon
                    source={iconLeft}
                    size={24}
                    tintColor={props.tintColor || ''}
                />
                <View style={styles.right}>
                    <Text style={styles.txtTitle}>{title}</Text>
                </View>
            </View>
            <FastImageAutoHeight
                source={ic_arrow_right}
                style={styles.iconRight} />
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginHorizontal: 12,
        marginBottom: 12,
        height: 48,
        backgroundColor: Colors.white,
        borderRadius: 12,
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    right: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginLeft: 16,
    },
    txtTitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.gray5,
    },
    leftWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconRight: {
        width: 24,
        height: 24
    }
})

export default memo(ContactItem)
