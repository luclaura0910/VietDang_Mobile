import {Colors, Sizes} from '@/common'
import {ChevronRightIcon, Text} from 'native-base'
import React, {FC} from 'react'
import {StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'

interface Props {
    title: string
    rightComponent?: Function
    activeOpacity?: number
    style?: ViewStyle
    onPress?: () => void
}

const SelectionItem: FC<Props> = ({title, style, rightComponent, ...props}) => {
    return (
        <TouchableOpacity style={[styles.button, style]} {...props}>
            <Text>{title}</Text>
            {rightComponent ? rightComponent() : <ChevronRightIcon />}
        </TouchableOpacity>
    )
}

export {SelectionItem}

const styles = StyleSheet.create({
    button: {
        height: 50,
        paddingHorizontal: Sizes[8],
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.primary[100],
        borderRadius: Sizes[2],
        marginVertical: Sizes[1],
    },
})
