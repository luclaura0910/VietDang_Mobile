import {Spacing} from '@/common'
import React, {FC, memo} from 'react'
import {View} from 'react-native'
import ButtonSelected from '../ButtonSelected'
import {IFilterComp} from '../../types'
import {useTranslation} from '@/core'

interface Props extends IFilterComp {}

const Promotion: FC<Props> = ({setFilter, filterValue}) => {
    const onChange = (isOnlyPromotion) => {
        setFilter({isOnlyPromotion, isReset: true})
    }

    const {t} = useTranslation()

    return (
        <View style={{marginHorizontal: Spacing[1]}}>
            <ButtonSelected
                text={`${t('promotion.title')} 🔥`}
                isSelected={filterValue?.isOnlyPromotion}
                onChangeValue={onChange}
            />
        </View>
    )
}

export default memo(Promotion)
