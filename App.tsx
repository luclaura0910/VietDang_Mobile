import {themesApplication} from '@/common'
import {LoadingScreen} from '@/components'
import {
    CrashHandler,
    enviroment,
    initI18n,
    useDeepLink,
    useNotification,
} from '@/core'
import {useAnalytic} from '@/core/analytic'
import {persistor, reduxStore} from '@/ducks/store'
import MainStack from '@/screens'
import {ErrorBoundary} from '@sentry/react-native'
import {NativeBaseProvider} from 'native-base'
import React from 'react'
import {StyleSheet} from 'react-native'
import CodePush, {CodePushOptions} from 'react-native-code-push'
import 'react-native-gesture-handler'
import {GestureHandlerRootView} from 'react-native-gesture-handler'
import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react/'

const codePushOptions: CodePushOptions = {
    checkFrequency: CodePush.CheckFrequency.MANUAL,
}

const App = () => {
    useNotification()
    useDeepLink()
    const beforeLift = () => {
        initI18n()
        console.log(enviroment.getEndpoint())
    }

    return (
        <GestureHandlerRootView style={styles.container}>
            <Provider store={reduxStore}>
                <NativeBaseProvider theme={themesApplication}>
                    <PersistGate
                        // loading={<LoadingScreen />}
                        persistor={persistor}
                        onBeforeLift={beforeLift}
                    >
                        <ErrorBoundary fallback={CrashHandler}>
                            <MainStack />
                        </ErrorBoundary>
                    </PersistGate>
                </NativeBaseProvider>
            </Provider>
        </GestureHandlerRootView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})

export default CodePush(codePushOptions)(App)
