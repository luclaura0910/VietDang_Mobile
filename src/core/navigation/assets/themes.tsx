import {imgIcBackAndroid, imgIcBackIos} from '@/assets'
import {Colors, rootNavigation} from '@/common'
import React from 'react'
import {Platform} from 'react-native'
import {
    NavigationAnimatedHeader,
    NavigationBackButton,
    NavigationBar,
    NavigationTitle,
    NavigationSearchBar,
} from '../components'

const {headerAnimatedPosition, headerAnimatedTitle, headerAnimatedBackground} =
    NavigationAnimatedHeader

const icon = Platform.select({
    ios: imgIcBackIos,
    android: imgIcBackAndroid,
})

const iconStyle = Platform.select({
    ios: {width: 24, height: 24},
    android: {width: 24, height: 24},
})

const customTitle = (props) => ({
    ...(props.hideLeft
        ? {headerLeft: () => null}
        : {headerTitleContainerStyle: {left: 60}}),
    headerTitle: () => <NavigationTitle {...props} />,
})

const headerLeft = (props, tintColor = Colors.primary[500]) => {
    const {navigation} = props || {}
    const state = navigation?.getState?.() || {}
    const {routes = []} = state
    return routes.length > 1 || rootNavigation.current?.canGoBack()
        ? {
              headerLeft: (headerProps) => (
                  <NavigationBackButton
                      {...{
                          ...props,
                          ...headerProps,
                          icon,
                          iconStyle,
                          tintColor,
                      }}
                  />
              ),
          }
        : {}
}

const stackHeader = (props) => ({
    ...headerLeft(props),
    title: '',
    headerTintColor: Colors.primary[500],
    headerTitleAlign: 'center',
    headerTitleStyle: {fontWeight: '600'},
    headerBackground: (headerProps) => <NavigationBar {...headerProps} />,
    ...props.route?.params?.defaultOptions,
})

const searchHeader = (props) => {
    return {
        ...headerLeft(props),
        headerTintColor: Colors.primary[500],
        headerTitleAlign: 'center',
        headerTitleStyle: {fontWeight: '600'},
        headerRight: () => <NavigationSearchBar {...props} />,
        headerBackground: (headerProps) => <NavigationBar {...headerProps} />,
        ...props.route?.params?.defaultOptions,
    }
}

const headerTransparent = (props) => ({
    ...headerLeft(props),
    title: '',
    headerTransparent: true,
    headerStyle: {backgroundColor: 'transparent'},
})

const modalHeader = (props) => ({
    ...headerLeft(props),
    title: '',
    headerStyle: {backgroundColor: Colors.white, borderBottomWidth: 0},
    headerTintColor: Colors.primary[500],
    headerTitleAlign: 'center',
    headerTitleStyle: {fontWeight: '600'},
    headerBackground: (headerProps) => <NavigationBar {...headerProps} />,
    ...props.route.params.defaultOptions,
})

const animatedHeader = (props) => ({
    headerTransparent: true,
    headerRight: () => headerAnimatedPosition('right', props),
    headerLeft: () => headerAnimatedPosition('left', props),
    headerBackground: () => headerAnimatedBackground(props),
    headerTitle: () => headerAnimatedTitle(props),
})

export default {
    icon,
    iconStyle,
    animatedHeader,
    modalHeader,
    stackHeader,
    headerLeft,
    customTitle,
    searchHeader,
    headerTransparent,
}
