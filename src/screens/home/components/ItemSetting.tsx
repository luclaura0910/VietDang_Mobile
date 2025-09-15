import {ic_introduce, ic_arrow_right} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {memo} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface ItemSettingProps {
    title?: string
    iconLeft?: string
    detail?: boolean
    onPress?(): void
    txtStyle?: any
}

const ItemSetting = (props: ItemSettingProps) => {
    const {
        iconLeft = ic_introduce,
        title = 'Giới thiệu',
        detail = false,
        onPress,
        txtStyle,
    } = props
    return (
        <BaseTouchable customStyle={styles.container} onPress={onPress}>
            <BaseIcon source={iconLeft} size={24} />
            <View style={styles.right}>
                <Text style={[styles.txtTitle, txtStyle]}>{title}</Text>
                {detail && <BaseIcon source={ic_arrow_right} size={24} />}
            </View>
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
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
})

export default memo(ItemSetting)
