import {Colors, Spacing} from '@/common'
import {Circle, Text} from 'native-base'
import * as React from 'react'
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native'
import {IconVector, IconType} from '../icon-vector'

type Props = {
    name: string
    badgeCount: number
    color: string
    size: number
    containerStyle?: StyleProp<ViewStyle>
    type?: IconType
}

const IconBadge: React.FC<Props> = ({
    name,
    badgeCount,
    color,
    size,
    containerStyle,
    type = 'MaterialCommunityIcons',
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            <IconVector name={name} type={type} color={color} size={size} />
            {badgeCount > 0 && (
                <Circle size={4} bg="red.500" style={styles.viewBadge}>
                    <Text fontSize={'2xs'} style={styles.textBadge}>
                        {badgeCount}
                    </Text>
                </Circle>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {width: 24, height: 24, margin: 5},
    viewBadge: {
        position: 'absolute',
        right: -Spacing['1.5'],
        top: -Spacing['1.5'],
        justifyContent: 'center',
        alignItems: 'center',
    },
    textBadge: {
        color: Colors.white,
        fontWeight: 'bold',
    },
})

export {IconBadge}
