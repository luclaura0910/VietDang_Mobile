import {selectedIsLoading} from '@/ducks'
import {Spinner} from 'native-base'
import React, {FC} from 'react'
import {View} from 'react-native'
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated'
import {useSelector} from 'react-redux'
import styles from './styles'

const LoadingScreen: FC = () => {
    const isLoading = useSelector(selectedIsLoading)

    const opacityAnimated = useAnimatedStyle(() => {
        return {
            opacity: withTiming(isLoading ? 1 : 0, {duration: 200}),
        }
    }, [isLoading])

    if (!isLoading) return null

    return (
        <Animated.View style={[styles.modalStyle, opacityAnimated]}>
            <View style={styles.modalMessageStyle}>
                <Spinner color="white" size="lg" />
            </View>
        </Animated.View>
    )
}

export {LoadingScreen}
