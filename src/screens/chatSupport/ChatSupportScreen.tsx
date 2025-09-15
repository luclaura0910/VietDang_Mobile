import React, {useCallback, useEffect, useState, useRef} from 'react'
import {
    View,
    StyleSheet,
    SafeAreaView,
    KeyboardAvoidingView,
} from 'react-native'
import {WebView} from 'react-native-webview'
import Header from '@/screens/setting/components/Header'
import {rootNavigation} from '@/common'
import {useDispatch} from 'react-redux'
import {settingActions} from '@/ducks'
import {enviroment} from '@/core'
const ChatSupportScreen = () => {
    const dispatch = useDispatch()
    const webViewRef = useRef<WebView>(null)

    const customUserAgent =
        'Mozilla/5.0 (Linux; Android 10; Mobile; rv:102.0) Gecko/102.0 Firefox/102.0'

    return (
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <Header
                title="Hỗ trợ"
                onPressGoBack={() => {
                    dispatch(settingActions.setIsShowChatSupport(true))
                    rootNavigation.current?.goBack()
                }}
            />
            <SafeAreaView style={styles.container}>
                <WebView
                    ref={webViewRef}
                    originWhitelist={['*']}
                    source={{uri: enviroment.getUriWebView()}}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    startInLoadingState={true}
                    sharedCookiesEnabled={true}
                    thirdPartyCookiesEnabled={true}
                    // onMessage={handleWebViewMessage}
                    style={[styles.webView]}
                    allowsBackForwardNavigationGestures={false}
                    allowsInlineMediaPlayback={true}
                    mediaPlaybackRequiresUserAction={false}
                    mixedContentMode="always"
                    cacheEnabled={false}
                    incognito={false}
                    userAgent={customUserAgent}
                />
            </SafeAreaView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
    },
    webView: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    hidden: {
        opacity: 0,
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        zIndex: 10,
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#333',
    },
    errorContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        zIndex: 10,
    },
    errorText: {
        fontSize: 16,
        color: '#f44336',
        marginBottom: 20,
        textAlign: 'center',
    },
    retryButton: {
        backgroundColor: '#2196F3',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 4,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
    },
})

export default ChatSupportScreen
