import {rootNavigation} from '@/common'
import {
    BaseBottomSheet,
    BaseDialog,
    LoadingScreen,
    UpdateModal,
} from '@/components'
import {Authentication, enviroment, useCodePush} from '@/core'
import {useCheckConfig} from '@/hooks'
import {NavigationContainer} from '@react-navigation/native'
import {
    CardStyleInterpolators,
    StackNavigationOptions,
    createStackNavigator,
} from '@react-navigation/stack'
import React, {Suspense, lazy, useEffect, useRef} from 'react'
import {ActivityIndicator} from 'react-native'
import FeatureStack from './FeatureStack'
import AuthStack from './authentication/AuthStack'
import FabSalePickCart from './home/components/FabSalePickCart'
import {useAnalytic} from '@/core/analytic'
import {AppState} from 'react-native'
import {getNotifications} from './home/helper/notification'
import {FabChatSupport} from './home/components'
import {useDispatch, useSelector} from 'react-redux'
import {selectIsSettingShowChatSupport, settingActions} from '@/ducks'
const RootStack = createStackNavigator()

const FabLogAPI = lazy(() => import('./home/components/FabLogAPI'))

const App = () => {
    const analytic = useAnalytic()
    const appState = useRef(AppState.currentState)
    const hasLoggedOpen = useRef(false)
    const dispatch = useDispatch()
    const isShowSettingShowChatSupport = useSelector(
        selectIsSettingShowChatSupport,
    )

    const {
        showUpdateModal,
        isForceUpdate,
        updateVersion,
        handleUpdatePress,
        handleLaterPress,
        checkForUpdates,
    } = useCheckConfig()
    useEffect(() => {
        dispatch(settingActions.setIsShowChatSupport(true))
    }, [])
    useEffect(() => {
        if (Authentication.getAuthn().accountType === 'STAFF') {
            // Log initial app open
            const initialState = AppState.currentState
            console.log('Initial app state:', initialState)

            if (initialState === 'active' && !hasLoggedOpen.current) {
                setTimeout(() => {
                    analytic.logEventOpenApp()
                    getNotifications()
                    checkForUpdates()
                    hasLoggedOpen.current = true
                }, 1000)
            }

            const handleAppStateChange = (nextAppState) => {
                console.log(
                    'App state changed:',
                    appState.current,
                    '->',
                    nextAppState,
                )

                // App going to background (active -> background/inactive)
                if (
                    appState.current === 'active' &&
                    (nextAppState === 'background' ||
                        nextAppState === 'inactive')
                ) {
                    console.log('App going to background - logging close event')
                    analytic.logEventCloseApp()
                    hasLoggedOpen.current = false
                }

                // App coming to foreground (background/inactive -> active)
                if (
                    appState.current !== 'active' &&
                    nextAppState === 'active'
                ) {
                    console.log('App coming to foreground - logging open event')
                    if (!hasLoggedOpen.current) {
                        analytic.logEventOpenApp()
                        getNotifications()
                        checkForUpdates()
                        hasLoggedOpen.current = true
                    }
                }

                appState.current = nextAppState
            }

            // Add event listener
            const subscription = AppState.addEventListener(
                'change',
                handleAppStateChange,
            )

            // Cleanup function
            return () => {
                console.log('Cleaning up app state listener')
                // Log close event if app is still active when component unmounts
                // if (appState.current === 'active' && hasLoggedOpen.current) {
                //     analytic.logEventCloseApp()
                // }
                subscription?.remove()
            }
        } else {
            // Log initial app open
            const initialState = AppState.currentState
            console.log('Initial app state:', initialState)

            if (initialState === 'active' && !hasLoggedOpen.current) {
                setTimeout(() => {
                    checkForUpdates()
                    hasLoggedOpen.current = true
                }, 1000)
            }

            const handleAppStateChange = (nextAppState) => {
                console.log(
                    'App state changed:',
                    appState.current,
                    '->',
                    nextAppState,
                )

                // App going to background (active -> background/inactive)
                if (
                    appState.current === 'active' &&
                    (nextAppState === 'background' ||
                        nextAppState === 'inactive')
                ) {
                    hasLoggedOpen.current = false
                }

                // App coming to foreground (background/inactive -> active)
                if (
                    appState.current !== 'active' &&
                    nextAppState === 'active'
                ) {
                    console.log('App coming to foreground - logging open event')
                    if (!hasLoggedOpen.current) {
                        checkForUpdates()
                        hasLoggedOpen.current = true
                    }
                }

                appState.current = nextAppState
            }

            // Add event listener
            const subscription = AppState.addEventListener(
                'change',
                handleAppStateChange,
            )

            // Cleanup function
            return () => {
                console.log('Cleaning up app state listener')
                // Log close event if app is still active when component unmounts
                // if (appState.current === 'active' && hasLoggedOpen.current) {
                //     analytic.logEventCloseApp()
                // }
                subscription?.remove()
            }
        }
    }, [analytic])
    return (
        <NavigationContainer ref={rootNavigation}>
            <RootStack.Navigator
                initialRouteName="AuthStack"
                screenOptions={screenOptions}
            >
                <RootStack.Screen
                    name="AuthStack"
                    component={AuthStack}
                    options={optionsAuthStack}
                />
                <RootStack.Screen
                    name="FeatureStack"
                    component={FeatureStack}
                    options={optionsFeatureStack}
                />
                <RootStack.Group screenOptions={optionsGroupPopup}>
                    <RootStack.Screen
                        name="BottomPopup"
                        component={BaseBottomSheet}
                        options={popupOptions}
                    />
                    <RootStack.Screen
                        name="Popup"
                        component={BaseDialog}
                        options={popupOptions}
                    />
                </RootStack.Group>
            </RootStack.Navigator>
            {enviroment.getEnviroment() !== 'production' && (
                <Suspense fallback={<ActivityIndicator />}>
                    <FabLogAPI />
                </Suspense>
            )}

            {Authentication.getAuthn().accountType === 'STAFF' && (
                // <Suspense fallback={<ActivityIndicator />}>
                //     <FabSalePickCart />
                // </Suspense>
                <></>
            )}
            {isShowSettingShowChatSupport && <FabChatSupport />}
            <LoadingScreen />

            <UpdateModal
                visible={showUpdateModal}
                isForceUpdate={isForceUpdate}
                version={updateVersion}
                onUpdate={handleUpdatePress}
                onLater={!isForceUpdate ? handleLaterPress : undefined}
            />
        </NavigationContainer>
    )
}

const screenOptions: StackNavigationOptions = {
    headerShown: false,
    headerMode: 'screen',
    keyboardHandlingEnabled: false,
    gestureEnabled: false,
}

const optionsFeatureStack: StackNavigationOptions = {
    cardStyle: {backgroundColor: 'transparent'},
    cardStyleInterpolator: CardStyleInterpolators.forFadeFromCenter,
    cardOverlayEnabled: false,
    // headerShown: false,
}

const optionsAuthStack: StackNavigationOptions = {
    headerShown: false,
    freezeOnBlur: true,
}

const optionsGroupPopup: StackNavigationOptions = {
    presentation: 'transparentModal',
}

const popupOptions: StackNavigationOptions = {
    cardStyle: {backgroundColor: 'transparent'},
}

export default App
