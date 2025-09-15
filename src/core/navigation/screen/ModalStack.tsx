import React from 'react'
import {StyleSheet, View} from 'react-native'
import {hooks} from '../assets'
import {StackNavigator} from '../navigator'

const ModalStack = ({route, navigation, ...props}) => {
    const {params, navigator, ScreenComp, defaultOptions} = hooks.useNavigator({
        navigationStyle: 'modalHeader',
        StackClass: StackNavigator,
        route,
        navigation,
        ...props,
    })

    const paddingTop = 56

    if (defaultOptions?.headerTransparent) {
        return (
            <View style={[styles.container, {paddingTop}]}>
                <ScreenComp params={params} navigator={navigator} />
            </View>
        )
    }

    return <ScreenComp params={params} navigator={navigator} />
}

const styles = StyleSheet.create({
    container: {flex: 1},
})

export {ModalStack}
