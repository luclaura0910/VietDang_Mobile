import {
    StyleSheet,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native'
import React, {FC, memo, useMemo} from 'react'
import {Text} from 'native-base'
import {Colors, Spacing} from '@/common'

interface Props {
    style?: ViewStyle
    styleValue?: TextStyle
    title?: string
    value?: string
    renderValue?: any
    onPress?: any
    styleTitle?: TextStyle
}

const InfoItem: FC<Props> = memo(
    ({style, styleValue, renderValue, title = '', value = '', onPress, styleTitle}) => {
        const Comp = useMemo(
            () => (onPress ? TouchableOpacity : View) as any,
            [],
        )

        return (
            <Comp onPress={onPress} style={[styles.container, style]}>
                <Text fontSize={'xs'} style={[{color:Colors.gray[400]}, styleTitle]} >
                    {title}
                </Text>
                {renderValue && typeof renderValue === 'function' ? (
                    renderValue()
                ) : (
                    <Text style={styleValue} bold>
                        {value}
                    </Text>
                )}
            </Comp>
        )
    },
)

export {InfoItem}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        width: '100%',
        padding: Spacing[2],
    },
})
