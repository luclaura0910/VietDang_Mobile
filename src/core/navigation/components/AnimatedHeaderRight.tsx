import {imgIcDot} from '@/assets'
import {IconVector} from '@/components'
import React, {PureComponent} from 'react'
import {
    Animated,
    Easing,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native'

export default class RightHeader extends PureComponent<any, any> {
    animated

    constructor(props) {
        super(props)
        this.animated = new Animated.Value(0)
        this.state = {isLoading: false}
    }

    runAnimation() {
        if (this.animated) {
            const {isLoading} = this.state
            this.animated.setValue?.(0)
            Animated.timing(this.animated, {
                toValue: 4,
                duration: 1100,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start((o) => {
                if (o.finished && isLoading) {
                    this.runAnimation()
                }
            })
        }
    }

    setLoading = (isLoading) => {
        this.setState(
            {
                isLoading,
            },
            () => this.runAnimation(),
        )
    }

    showMore = () => {
        const {onAction} = this.props
        onAction?.()
    }

    onClose = () => {
        const {onClose} = this.props
        onClose?.()
    }

    renderSeeMore() {
        const dot_1 = {
            transform: [
                {
                    translateY: this.animated?.interpolate({
                        inputRange: [0, 1, 2, 3, 4],
                        outputRange: [0, -5, 0, 0, 0],
                    }),
                },
            ],
        }
        const dot_2 = {
            transform: [
                {
                    translateY: this.animated?.interpolate({
                        inputRange: [0, 1, 2, 3, 4],
                        outputRange: [0, 0, -5, 0, 0],
                    }),
                },
            ],
        }
        const dot_3 = {
            transform: [
                {
                    translateY: this.animated?.interpolate({
                        inputRange: [0, 1, 2, 3, 4],
                        outputRange: [0, 0, 0, -5, 0],
                    }),
                },
            ],
        }

        return (
            <View style={styles.wrapperDot}>
                <TouchableOpacity
                    onPress={this.showMore}
                    style={styles.wrapperDotContent}
                    hitSlop={{
                        top: 10,
                        right: 10,
                        left: 10,
                        bottom: 10,
                    }}
                >
                    <Animated.Image
                        source={imgIcDot}
                        style={[styles.dot, dot_1]}
                    />
                    <Animated.Image
                        source={imgIcDot}
                        style={[styles.dot, dot_2]}
                    />
                    <Animated.Image
                        source={imgIcDot}
                        style={[styles.dot, dot_3]}
                    />
                </TouchableOpacity>
            </View>
        )
    }

    render() {
        return (
            <View style={styles.headerRight}>
                {this.renderSeeMore()}
                <TouchableOpacity
                    onPress={this.onClose}
                    style={styles.closeButton}
                >
                    <IconVector name="close" />
                </TouchableOpacity>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    wrapperDot: {
        width: '50%',
        height: 18,
        justifyContent: 'center',
        borderRightColor: 'rgba(255, 255, 255, 0.35)',
        borderRightWidth: 1,
    },
    wrapperDotContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    dot: {width: 4, height: 4, marginHorizontal: 1.5},
    headerRight: {
        borderRadius: 15,
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
        flexDirection: 'row',
        alignItems: 'center',
        width: 76,
        height: 28,
        marginRight: 10,
        marginLeft: 20,
    },
    closeButton: {
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
})
