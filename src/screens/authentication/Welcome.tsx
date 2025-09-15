import {imgBgWelcome, imgLogoVietdang} from '@/assets'
import {VersionApp} from '@/components'
import {Authentication} from '@/core'
import {useAnalytic} from '@/core/analytic'
import {selectPersist} from '@/ducks'
import {View} from 'native-base'
import React, {memo, useEffect} from 'react'
import {Dimensions, ImageBackground, StyleSheet} from 'react-native'
import FastImage from 'react-native-fast-image'
import {SafeAreaView} from 'react-native-safe-area-context'
import {useSelector} from 'react-redux'

const widthScreen = Dimensions.get('window').width

const Welcome = () => {
    const persist = useSelector(selectPersist)
    const {token} = persist || {}
    const analytic = useAnalytic()

    useEffect(() => {
        if (token) {
            Authentication.saveUserData(persist)
            Authentication.gotoMainScreen()
            analytic.logEventLogin()
        } else {
            Authentication.gotoLogin()
        }
    }, [])

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={imgBgWelcome}
                imageStyle={styles.bg_image}
                style={styles.view_bg_image}
            >
                <FastImage source={imgLogoVietdang} style={styles.logo_vd} />
            </ImageBackground>
            <View bottom={'10'} style={styles.viewAppVersion}>
                <VersionApp />
            </View>
        </SafeAreaView>
    )
}

export default memo(Welcome)

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        backgroundColor: 'white',
    },
    view_bg_image: {
        width: widthScreen,
        height: widthScreen,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bg_image: {borderRadius: widthScreen / 4},
    logo_vd: {width: widthScreen, height: 100, resizeMode: 'contain'},
    viewAppVersion: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
})
