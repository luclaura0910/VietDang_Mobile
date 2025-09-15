import {ic_back} from '@/assets'
import {Colors, dismiss, HeightScreen, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {useState, useRef} from 'react'
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    ActivityIndicator,
    Platform,
    StatusBar,
    TouchableOpacity,
    Alert,
} from 'react-native'
import {WebView} from 'react-native-webview'

// HTML content cho form Bitrix
const htmlContent = `
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <meta name="keywords" content=""/>
    <meta name="description" content="Công ty CP Trang Thiết Bị Y Nha Khoa Việt Đăng - đơn vị cung cấp trang thiết bị y nha khoa trên toàn quốc. Liên hệ nhận thông tin sản phẩm, chương trình ưu đãi."/>
    <meta property="og:image" content="/favicon.png"/>
    <meta name="robots" content="index, follow"/>
    <title>CÔNG TY CỔ PHẦN TRANG THIẾT BỊ Y NHA KHOA VIỆT ĐĂNG</title>
    <link href="https://fonts.cdnfonts.com/css/sf-pro-display" rel="stylesheet">
    <style>
        body {
            line-height: 1.5 !important;
            font-size: 13px;
            margin: 0;
            padding: 0;
            font-family: 'SF Pro Display', sans-serif;
        }
    </style>
</head>
<body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
    
    <!-- Container cho form Bitrix -->
    <div id="b24-form-container" style="width:100%; height:100vh;"></div>
    
    <script>
        // Hàm để debug - gửi logs về React Native
        function debugLog(message) {
            if (window.ReactNativeWebView) {
                window.ReactNativeWebView.postMessage(JSON.stringify({
                    type: 'debug',
                    message: message
                }));
            }
            console.log(message);
        }
        
        debugLog('Page loading started');
        
        // Chạy trực tiếp script Bitrix24FormLoader  
        (function(w,d,u,b){
            debugLog('Loading Bitrix form loader');
            w['Bitrix24FormObject']=b;
            w[b] = w[b] || function(){
                arguments[0].ref=u;
                (w[b].forms=w[b].forms||[]).push(arguments[0]);
                debugLog('Form initialized with: ' + JSON.stringify(arguments[0]));
            };
            if(w[b]['forms']) return;
            var s=d.createElement('script');
            s.async=1;
            s.src=u+'?'+(1*new Date());
            s.onload = function() {
                debugLog('Bitrix form loader script loaded');
            };
            s.onerror = function() {
                debugLog('Bitrix form loader script failed to load');
            };
            var h=d.getElementsByTagName('script')[0];
            h.parentNode.insertBefore(s,h);
        })(window,document,'https://office.vietdangdental.com/bitrix/js/crm/form_loader.js','b24formReady');
        
        window.addEventListener('load', function() {
            debugLog('Window loaded, initializing form');
            setTimeout(function() {
                try {
                    window.b24formReady({
                        "id":"44/2n2yck",
                        "lang":"vi",
                        "sec":"2n2yck",
                        "type":"inline",
                        "node": document.getElementById('b24-form-container'),
                        "load": true,
                        "click": false,
                        "hidden": false
                    });
                    debugLog('Form loaded via b24formReady');
                } catch (e) {
                    debugLog('Error initializing form: ' + e.message);
                }
            }, 1000);
        });
    </script>
</body>
</html>
`

const BitrixFormScreen = ({navigation}) => {
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)
    const webViewRef = useRef(null)

    // Handler cho các thông điệp từ WebView
    const handleMessage = (event) => {
        try {
            const data = JSON.parse(event.nativeEvent.data)

            if (data.type === 'debug') {
                console.log('WebView Debug:', data.message)
            }

            // Xử lý các loại thông điệp khác nếu cần
            if (data.type === 'formSubmitted') {
                dismiss()
                Alert.alert(
                    'Thành công',
                    'Thông tin của bạn đã được gửi đi thành công!',
                )
            }
        } catch (e) {
            console.error('Error parsing message from WebView:', e)
        }
    }

    // Script để inject vào WebView để bắt sự kiện form submit
    const injectedJavaScript = `
    (function() {
      // Cố gắng bắt sự kiện form submit
      document.addEventListener('submit', function(e) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'formSubmitted'
        }));
      });
      true;
    })();
  `

    // Component Loading
    const LoadingIndicator = () => (
        <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" />
            {/* <Text style={styles.loaderText}>Đang tải form...</Text> */}
        </View>
    )

    // Component Error
    const ErrorView = () => (
        <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Không thể tải form</Text>
            <TouchableOpacity
                style={styles.retryButton}
                onPress={() => {
                    setHasError(false)
                    setIsLoading(true)
                    webViewRef.current?.reload()
                }}
            >
                <Text style={styles.retryButtonText}>Thử lại</Text>
            </TouchableOpacity>
        </View>
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />

            {isLoading && <LoadingIndicator />}
            {hasError && <ErrorView />}

            <WebView
                ref={webViewRef}
                source={{html: htmlContent}}
                style={styles.webview}
                originWhitelist={['*']}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
                // injectedJavaScript={injectedJavaScript}
                onMessage={handleMessage}
                // onLoadStart={() => setIsLoading(true)}
                // onLoadEnd={() => setIsLoading(false)}
                // onError={() => {
                //     setIsLoading(false)
                //     setHasError(true)
                // }}
                // onHttpError={() => {
                //     setIsLoading(false)
                //     setHasError(true)
                // }}
                // renderLoading={() => null} // Sử dụng custom loading indicator
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        height: 56,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text3,
    },
    headerSpacer: {
        width: 24,
    },
    viewContent: {
        flex: 1,
        paddingHorizontal: 16,
    },
    inputUserName: {
        marginTop: 12,
    },
    methodText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 24,
        marginBottom: 12,
    },
    viewItem: {
        marginVertical: 8,
    },
    radioText: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text3,
        marginLeft: 8,
    },
    btnContinue: {
        height: 47,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.orange,
        marginTop: 28,
        borderRadius: 12,
    },
    txtContinue: {
        fontSize: 18,
        lineHeight: 27,
        fontWeight: '500',
        color: Colors.white,
    },
    helpContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    helpText: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        textAlign: 'center',
    },
    phoneText: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text3,
        textDecorationLine: 'underline',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        height: HeightScreen,
        width: WidthScreen,
    },
    webview: {
        flex: 1,
        backgroundColor: 'transparent',
        height: HeightScreen,
        width: WidthScreen,
        position: 'absolute',
        zIndex: 1,
    },
    loaderContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        zIndex: 1000,
    },
    loaderText: {
        marginTop: 10,
        fontSize: 16,
        color: '#333',
    },
    errorContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        zIndex: 1000,
    },
    errorText: {
        fontSize: 16,
        color: '#ff3b30',
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: '#00aeef',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
})

export default BitrixFormScreen
