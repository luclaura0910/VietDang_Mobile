import {Colors, Radius} from '@/common'
import MaskedView from '@react-native-masked-view/masked-view'
import {Text} from 'native-base'
import React, {useMemo} from 'react'
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {IconVector, IconType} from '../icon-vector'

export type IconProps = {
    name?: string
    type?: IconType
    size?: number
    start?: {x: number; y: number}
    end?: {x: number; y: number}
    colors?: string[]
    style?: StyleProp<ViewStyle>
    badgeCount?: number
    renderIcon?: any
}
export const IconGradient: React.FunctionComponent<IconProps> = (props) => {
    const {
        type = 'MaterialCommunityIcons',
        name = '',
        size = 30,
        start = {x: 0, y: 0},
        end = {x: 1, y: 0},
        style,
        colors = [
            Colors.primary[100],
            Colors.primary[500],
            Colors.primary[600],
        ],
        badgeCount = 0,
        renderIcon,
    } = props

    const sizeIcon = useMemo(() => {
        return {height: size, width: size}
    }, [size])

    return (
        <View style={style}>
            <MaskedView
                style={sizeIcon}
                androidRenderingMode={'software'}
                maskElement={
                    typeof renderIcon === 'function' ? (
                        renderIcon?.()
                    ) : (
                        <IconVector name={name} type={type} size={size} />
                    )
                }
            >
                <View style={[styles.viewGradient, sizeIcon]}>
                    <LinearGradient
                        start={start || {x: 0, y: 0}}
                        end={end || {x: 1, y: 0}}
                        colors={colors}
                        style={styles.flex1}
                    />
                </View>
            </MaskedView>
            {badgeCount > 0 && (
                <View style={styles.viewBadge}>
                    <Text fontSize={'2xs'} style={styles.textBadge}>
                        {badgeCount}
                    </Text>
                </View>
            )}
        </View>
    )
}
const styles = StyleSheet.create({
    flex1: {flex: 1},
    viewGradient: {flex: 1},
    textBadge: {color: Colors.white, fontWeight: 'bold'},
    viewBadge: {
        position: 'absolute',
        right: -6,
        top: -3,
        backgroundColor: Colors.red[500],
        width: 15,
        height: 15,
        borderRadius: Radius.full,
        justifyContent: 'center',
        alignItems: 'center',
    },
})
