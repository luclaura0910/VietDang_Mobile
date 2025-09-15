/* eslint-disable no-unused-vars */
import {themes} from '../core/navigation/assets'
import AllFeature from '@/screens/AllFeature'
import {StackNavigationOptions} from '@react-navigation/stack'
import {IActionsheetContentProps, IActionsheetProps} from 'native-base'

export type ListFeatureApp = keyof typeof AllFeature

interface IOptionsProps {
    onPressLeftHeader?: any
    [key: string]: any
}

type IOptions = StackNavigationOptions & IOptionsProps

export interface Route {
    screen?: any
    params?: any
    options?: IOptions
    navigatorStyle?: keyof typeof themes
    [key: string]: any
}

export interface INavigator {
    setOptions: (options: IOptions) => void

    setSearchHeader: (options: any) => void

    setAnimatedHeader: (options: any) => void

    navigate: (route: any, name: any) => void

    present: (route: Route) => void

    show: (params: any) => void

    showLoading: (params: any) => void

    showBottom: (params: any) => void

    push: (route: Route) => void

    pop: () => void

    dismiss: (result?: any) => void

    popN: (n: any) => void

    popToTop: () => void

    splice: (props: {
        deleteFrom?: number
        newIndex?: number
        deleteCount?: number
        newRoute?: any
        nameStack?: string
    }) => void

    replace: (route: Route) => void

    reset: (route: Route) => void
}

export type INavigatorProps = {
    navigator: INavigator
    params: any
}
export interface IFeature {
    feature: ListFeatureApp
    params?: any
    onResult?: (result?: any) => void
}

export interface BottomPopupProps {
    renderContent: (props: IRenderContentPopup) => any
    propsDialog?: IActionsheetProps
    propsContent?: IActionsheetContentProps
    callbackOnClose?: any
    [propName: string]: any
}

export interface PopupProps {
    renderContent: (props: IRenderContentPopup) => any
    closeOnOverlayClick?: boolean
    [propName: string]: any
}

export interface IRenderContentPopup {
    onClosePopup?: () => void
    [key: string]: any
}
