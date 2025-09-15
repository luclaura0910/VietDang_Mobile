import {hooks} from '../assets'
import React from 'react'
import {NavigationContainerRefContext} from '../context'
import {StackNavigator} from '../navigator'

const ScreenStack = ({route, navigation, ...props}) => {
    const {params, navigator, ScreenComp} = hooks.useNavigator({
        route,
        navigation,
        StackClass: StackNavigator,
        ...props,
    })

    return (
        <NavigationContainerRefContext.Provider value={navigator}>
            <ScreenComp params={params} navigator={navigator} />
        </NavigationContainerRefContext.Provider>
    )
}

export {ScreenStack}
