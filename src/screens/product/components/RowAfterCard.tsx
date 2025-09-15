import {ic_viewer} from '@/assets'
import { Colors } from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import React, {memo} from 'react'
import {StyleSheet, View, Text, StyleProp, ViewStyle, TextStyle} from 'react-native'

interface RowAfterCardProps {
    title?: string
    value?: string
    icon?: string
    customStyle?: StyleProp<ViewStyle>;
    customTitleStyle?: StyleProp<TextStyle>;
    customValueStyle?: StyleProp<TextStyle>;
}

const RowAfterCard = (props: RowAfterCardProps) => {
    const {
        title = '',
        value = '',
        icon = ic_viewer,
        customStyle,
        customTitleStyle,
        customValueStyle
    } = props
    return (
        <View style={[styles.container, customStyle]}>
            <BaseIcon source={icon} size={20} customStyle={styles.icon}/>
            <Text style={[styles.txtTitle, customTitleStyle]}>{title}</Text>
            <Text style={[styles.txtValue, customValueStyle]}>{value}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 24
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
        marginHorizontal: 4,
    },
    txtValue: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.text2,
    },
    icon: {
        tintColor:  Colors.text3,
    }
})

export default memo(RowAfterCard)
