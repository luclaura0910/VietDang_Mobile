import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {AuthState} from '@/ducks'

export const Stack = createStackNavigator()

const AuthStacks = {
    [AuthState.WELCOME]: (
        <Stack.Screen name="WELCOME">
            {(props) => {
                const Component = require('../Welcome').default
                return <Component {...props} />
            }}
        </Stack.Screen>
    ),
    [AuthState.LOGIN]: (
        <>
            <Stack.Screen name="Login">
                {(props) => {
                    const Component = require('../Login').default
                    return <Component {...props} />
                }}
            </Stack.Screen>
            <Stack.Screen name="Register">
                {(props) => {
                    const Component = require('../BitrixFormScreen').default
                    return <Component {...props} />
                }}
            </Stack.Screen>
        </>
    ),
    [AuthState.LOGGED]: (
        <Stack.Screen name="MainScreen">
            {(props) => {
                const Component = require('@/screens/home/TabHome').default
                return <Component {...props} />
            }}
        </Stack.Screen>
    ),
    [AuthState.RESETPASS]: (
        <Stack.Screen name="ResetPass">
            {(props) => {
                const Component = require('../ResetPass').default
                return <Component {...props} />
            }}
        </Stack.Screen>
    ),
    [AuthState.FORGOTPASS]: (
        <>
            <Stack.Screen name="ForgotPass">
                {(props) => {
                    const Component = require('../ForgotPass').default
                    return <Component {...props} />
                }}
            </Stack.Screen>
            <Stack.Screen name="VerifyOTP">
                {(props) => {
                    const Component = require('../VerifyOTP').default
                    return <Component {...props} />
                }}
            </Stack.Screen>
            <Stack.Screen name="NewPass">
                {(props) => {
                    const Component = require('../NewPass').default
                    return <Component {...props} />
                }}
            </Stack.Screen>
        </>
    ),
    // [AuthState.CHANGEPASS]: (
    //     <Stack.Screen name="NewPass">
    //         {(props) => {
    //             const Component = require('../NewPass').default
    //             return <Component {...props} />
    //         }}
    //     </Stack.Screen>
    // ),
}

export default AuthStacks
