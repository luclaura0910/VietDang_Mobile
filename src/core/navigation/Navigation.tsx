import {horizontalAnimation} from '@/common'
import {NavigationContainer} from '@react-navigation/native'
import {
    HeaderStyleInterpolators,
    StackNavigationOptions,
    TransitionPresets,
    createStackNavigator,
} from '@react-navigation/stack'
import React, {forwardRef, useImperativeHandle, useMemo, useRef} from 'react'
import {ModalStack, ScreenStack} from './screen'

const Stack = createStackNavigator()
const Modal = createStackNavigator()

const StackNavigator = ({route}) => {
    const {params} = route
    return (
        <Stack.Navigator
            screenOptions={{
                ...params,
                ...horizontalAnimation,
                headerStyleInterpolator: HeaderStyleInterpolators.forFade,
                gestureEnabled: true,
            }}
        >
            <Stack.Screen
                name="StackScreen"
                component={ScreenStack}
                initialParams={params}
            />
        </Stack.Navigator>
    )
}

const NavigationTemp = (props, ref) => {
    const navigatorRef = useRef(null)
    useImperativeHandle(ref, () => navigatorRef.current)

    const Stack_Options: StackNavigationOptions = useMemo(
        () => ({
            headerMode: 'screen',
            headerShown: false,
            cardStyle: {backgroundColor: 'transparent'},
        }),
        [],
    )

    return (
        <NavigationContainer ref={navigatorRef} independent>
            <Modal.Navigator initialRouteName="Stack">
                <Modal.Screen
                    name="Stack"
                    component={StackNavigator}
                    initialParams={props}
                    options={Stack_Options}
                />
                <Modal.Screen
                    name="Modal"
                    component={ModalStack}
                    initialParams={props}
                    options={{...TransitionPresets.ModalPresentationIOS}}
                />
            </Modal.Navigator>
        </NavigationContainer>
    )
}

export const Navigation = forwardRef(NavigationTemp)
