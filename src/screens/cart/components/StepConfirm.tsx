import {Spacing} from '@/common'
import React, {FC} from 'react'
import {IStepConfirmProps} from '../types'
import {useTranslation} from '@/core'
import {Step} from '@/components'

const StepConfirm: FC<IStepConfirmProps> = ({style, ...props}) => {
    const {t} = useTranslation()

    const LIST_STEP = [
        t('payment.step1'),
        t('payment.step2'),
        t('payment.step3'),
    ]

    return (
        <Step
            titles={LIST_STEP}
            style={[styles.marginVertical, style]}
            {...props}
        />
    )
}

const styles = {
    marginVertical: {
        marginVertical: Spacing[2],
    },
}

export default StepConfirm
