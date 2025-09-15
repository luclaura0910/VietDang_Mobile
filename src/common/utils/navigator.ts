import {AuthState, setAuthState} from '@/ducks'
import {BottomPopupProps, IFeature, PopupProps} from '@/types'
import {StackActions} from '@react-navigation/native'
import {
    HeaderStyleInterpolators,
    StackCardInterpolationProps,
    StackNavigationOptions,
    TransitionSpecs,
} from '@react-navigation/stack'
import {createRef} from 'react'

export const rootNavigation: any = createRef()

export const fabContact: any = createRef()

export const setRefFabContact = (ref: any) => (fabContact.current = ref)

export const setShowContact = (show: boolean) =>
    fabContact.current?.setIsShow?.(show)

export const navigate = (name: string, params?: any) => {
    const props = {
        name,
        params,
        key: `${name}_${new Date().getTime()}`,
    }

    rootNavigation.current?.navigate?.(props)
}

export const horizontalAnimation: StackNavigationOptions = {
    gestureDirection: 'horizontal',
    transitionSpec: {
        open: TransitionSpecs.TransitionIOSSpec,
        close: TransitionSpecs.TransitionIOSSpec,
    },
    headerStyleInterpolator: HeaderStyleInterpolators.forFade,
    cardStyleInterpolator: ({
        current,
        layouts,
    }: StackCardInterpolationProps) => {
        return {
            cardStyle: {
                transform: [
                    {
                        translateX: current.progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [layouts.screen.width, 0],
                        }),
                    },
                ],
            },
        }
    },
}

export const verticalAnimation: StackNavigationOptions = {
    gestureDirection: 'vertical',
    transitionSpec: {
        open: TransitionSpecs.TransitionIOSSpec,
        close: TransitionSpecs.TransitionIOSSpec,
    },
    headerStyleInterpolator: HeaderStyleInterpolators.forSlideUp,
    cardStyleInterpolator: ({
        current,
        layouts,
    }: StackCardInterpolationProps) => {
        return {
            cardStyle: {
                transform: [
                    {
                        translateY: current.progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [layouts.screen.height, 0],
                        }),
                    },
                ],
            },
        }
    },
}

export const startFeature = (feature: IFeature) => {
    navigate('FeatureStack', feature)
}

export const dismiss = (result?) => {
    const {params = {}} = rootNavigation.current?.getCurrentRoute?.() || {}
    const {onResult} = params
    rootNavigation.current?.canGoBack?.() && rootNavigation.current?.goBack?.()
    onResult?.(typeof result !== 'function' ? result : '')
}

export const dismissAll = () => {
    rootNavigation.current?.canGoBack?.() &&
        rootNavigation.current?.dispatch?.(StackActions.popToTop?.())
}

export const backToTop = () => {
    rootNavigation.current?.canGoBack?.() && 
        rootNavigation.current?.dispatch?.(StackActions.popToTop?.())
}

export const showBottomPopup = (params: BottomPopupProps) => {
    navigate('BottomPopup', params)
}

export const showPopup = (params: PopupProps) => {
    navigate('Popup', params)
}

export const logout = () => {
    const {reduxStore} = require('@/ducks/store')
    reduxStore.dispatch(setAuthState(AuthState.LOGIN))
}
