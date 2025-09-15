import {useFocusEffect} from '@react-navigation/native'
import {get} from 'lodash'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {BackHandler, Platform} from 'react-native'
import themes from './themes'
import utils from './utils'
import {useDispatch} from 'react-redux'
import {settingActions} from '@/ducks'

const useSingleton = (callBack = () => {}) => {
    const [hasBeenCalled, setHasBeenCalled] = useState(false)
    if (hasBeenCalled) return
    callBack()
    setHasBeenCalled(true)
}

const useNavigator = ({route, navigation, StackClass, ...props}) => {
    const routeParams = useMemo(() => route?.params || {}, [route])
    const {navigatorStyle = 'stackHeader'} = routeParams || {}
    const ScreenComp = routeParams.screen
    const dispatch = useDispatch()
    const options = {
        ...routeParams.options,
        title: routeParams?.options?.title || '',
    }
    const defaultOptions = {
        ...themes[navigatorStyle]({route, navigation, ...props}),
        ...options,
    }
    const navigator = useRef<any>({})
    const isActionBackPress = useRef<any>(null)
    useSingleton(() => {
        navigation?.setOptions?.(defaultOptions)
        navigator.current = new StackClass(navigation, defaultOptions)
    })

    const setAndroidBack = useCallback(() => {
        if (Platform.OS !== 'android') return

        const onBackPress = () => {
            dispatch(settingActions.setIsShowChatSupport(true))
            if (isActionBackPress.current) return true
            isActionBackPress.current = setTimeout(() => {
                isActionBackPress.current = null
            }, 500)
            if (
                navigator?.current?.defaultOptions?.onPressLeftHeader &&
                typeof navigator?.current?.defaultOptions?.onPressLeftHeader ===
                    'function'
            ) {
                const onPressLeftHeader =
                    navigator?.current?.defaultOptions?.onPressLeftHeader
                utils.goBackSafe({
                    navigation,
                    route,
                    onPressLeftHeader,
                })
                return true
            }
            utils.goBackSafe({navigation, route})
            return true
        }

        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
        BackHandler.addEventListener('hardwareBackPress', onBackPress)

        setTimeout(() => {
            BackHandler.removeEventListener('hardwareBackPress', onBackPress)
            BackHandler.addEventListener('hardwareBackPress', onBackPress)
        }, 200)

        return () => {
            BackHandler.removeEventListener('hardwareBackPress', onBackPress)
        }
    }, [navigation, route])

    useFocusEffect(setAndroidBack)

    useEffect(
        () => () => {
            isActionBackPress.current = null
        },
        [],
    )

    const params = useMemo(() => {
        const {params = {}} = routeParams
        const paramsFeature = get(routeParams, 'route.params.params', {})
        return {...paramsFeature, ...params}
    }, [routeParams])

    return {
        params,
        defaultOptions,
        navigator: navigator.current,
        ScreenComp,
    }
}

export default {useNavigator, useSingleton}
