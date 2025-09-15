/* eslint-disable react/no-unused-prop-types */
import {imgIcBackAndroid, imgIcBackIos} from '@/assets'
import {Colors} from '@/common'
import {ValueUtil} from '@/core'
import {throttle} from 'lodash'
import {Text} from 'native-base'
import React from 'react'
import {Image, Platform, StyleSheet, View} from 'react-native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import Animated from 'react-native-reanimated'

const defaultIcon = Platform.select({
    ios: imgIcBackIos,
    android: imgIcBackAndroid,
})

const AnimatedImage = Animated.createAnimatedComponent(Image)

const AnimatedText = Animated.createAnimatedComponent(Text)

export default class NavigationButton extends React.PureComponent<any> {
    renderItem = ({
        title,
        titleStyle,
        icon,
        iconStyle,
        tintColor = '#fff',
        color,
    }) => {
        if (title) {
            return (
                <AnimatedText
                    style={[
                        styles.text,
                        {color: color || tintColor || '#fff'},
                        titleStyle,
                    ]}
                >
                    {title}
                </AnimatedText>
            )
        }
        if (icon) {
            const tintColorImage = color || tintColor || '#fff'
            return (
                <AnimatedImage
                    source={
                        ValueUtil.getImageSource(icon) ||
                        ValueUtil.getImageSource(defaultIcon)
                    }
                    style={[
                        styles.image,
                        {tintColor: tintColorImage},
                        iconStyle,
                    ]}
                />
            )
        }
        return null
    }

    onPress = (action) =>
        throttle(
            () => {
                action?.()
            },
            1000,
            {leading: true, trailing: false},
        )

    _getBadge = (badge) => (badge >= 100 ? '99+' : badge)

    renderBadge({badge, badgeStyle, titleBadgeStyle}) {
        if (!badge) return null
        return (
            <View pointerEvents="none" style={[styles.viewBadge, badgeStyle]}>
                <Text
                    numberOfLines={1}
                    style={[styles.textBadge, titleBadgeStyle]}
                >
                    {this._getBadge(badge)}
                </Text>
            </View>
        )
    }

    renderContent(item) {
        return (
            <View
                key={item?.index ? item?.index?.toString() : 0}
                style={item.containerStyle}
            >
                <TouchableOpacity
                    activeOpacity={0.85}
                    hitSlop={styles.hitSlop}
                    style={[item.style, styles.content]}
                    onPress={this.onPress(item.onPress)}
                >
                    {this.renderItem(item)}
                </TouchableOpacity>
                {this.renderBadge(item)}
            </View>
        )
    }

    render() {
        const {tintColor, data, color} = this.props
        if (data) {
            return (
                <View style={styles.container}>
                    {data.map((item, index) =>
                        this.renderContent({
                            ...item,
                            color,
                            tintColor,
                            index,
                        }),
                    )}
                </View>
            )
        }
        return this.renderContent({...this.props})
    }
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    hitSlop: {
        top: 10,
        left: 10,
        bottom: 10,
        right: 10,
    },
    viewBadge: {
        borderRadius: 3,
        backgroundColor: '#fa8613',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        top: 0,
        right: 10,
        paddingHorizontal: 3,
    },
    image: {
        width: 24,
        height: 24,
    },
    text: {fontSize: 16},
    textBadge: {color: Colors.white, fontSize: 10},
    content: {justifyContent: 'center'},
})
