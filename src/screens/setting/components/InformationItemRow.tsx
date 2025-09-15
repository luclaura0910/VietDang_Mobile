import { Colors } from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {memo} from 'react'
import {View, StyleSheet, Text, StyleProp, ViewStyle} from 'react-native'
interface InformationItemRowProps {
    title?: string
    onPressGoBack?(): void
    value?: string
    customStyle?: StyleProp<ViewStyle>;
    iconLeft?: any;
}
const InformationItemRow = (props: InformationItemRowProps) => {
    const {title, value,customStyle, iconLeft} = props;
    return (
        <BaseTouchable style={[styles.container, customStyle]}>
            <BaseIcon source={iconLeft} size={24}/>
            <View style={styles.center}>
                <Text style={styles.txtTitle}>{title}</Text>
                <Text style={styles.txtValue}>{value}</Text>
            </View>
            {/* <BaseIcon source={ic_arrow_right} size={24}/> */}
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginHorizontal: 20,
        alignItems: 'center',
        marginTop: 24,
    },
    center: {
        flex: 1,
        marginLeft: 12,
    },
    txtTitle:{
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '500',
        color: Colors.text2
    },
    txtValue: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 2,
    }
})

export default memo(InformationItemRow)
