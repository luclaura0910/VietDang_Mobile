import {Colors} from '@/common'
import React, {memo, useCallback, useState} from 'react'
import {IconVector} from '../icon-vector'
import {InputOutline} from './InputOutline'

const SecurityInputTemp = (props) => {
    const [showPass, setShowPass] = useState(false)

    const onPressShowPassword = () => {
        setShowPass((prev) => !prev)
    }

    const IconShowPass = useCallback(() => {
        const colorIcon = showPass ? Colors.blue[600] : Colors.gray[400]
        return (
            <IconVector
                name={'eye'}
                type={'Ionicons'}
                color={colorIcon}
                onPress={onPressShowPassword}
            />
        )
    }, [showPass])

    return (
        <InputOutline
            secureTextEntry={!showPass}
            trailingIcon={IconShowPass}
            {...props}
        />
    )
}

export const SecurityInput = memo(SecurityInputTemp)
