import {ResponsiveValue} from 'native-base/lib/typescript/components/types'
import {CONFIG_BACKGROUND} from './ToastRN'

export interface PropsAlert {
    id?: string
    status?: keyof typeof CONFIG_BACKGROUND
    variant?: ResponsiveValue<
        | 'subtle'
        | 'solid'
        | 'left-accent'
        | 'top-accent'
        | 'outline'
        | 'outline-light'
        | (string & {})
    >
    title?: string
    description?: string
    isClosable?: boolean
    [key: string]: any
}
