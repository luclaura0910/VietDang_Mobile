import {HeightScreen, startFeature} from '@/common'
import {Fab} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useImperativeHandle,
    useState,
} from 'react'
import {IconVector} from '../icon-vector'

const FAB_TEMP = ({...props}, ref) => {
    const [isShow, setIsShow] = useState(true)

    useImperativeHandle(ref, () => ({setIsShow}))

    const onPressSupport = useCallback(() => {
        setIsShow(false)
        startFeature({
            feature: 'Setting',
            params: {screen: 'ContactInfo'},
        })
    }, [])

    if (!isShow) return null

    return (
        <Fab
            bottom={HeightScreen * 0.1}
            colorScheme={'blue'}
            onPress={onPressSupport}
            icon={<IconVector name="message" size={30} color={'white'} />}
            {...props}
        />
    )
}

export const FAB = memo(forwardRef(FAB_TEMP))
