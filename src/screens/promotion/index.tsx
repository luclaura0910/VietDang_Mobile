import {INavigatorProps} from '@/types'
import React, {FC} from 'react'
import PromotionDetail from './PromotionDetail'

const SCREENS = {
    PromotionDetail,
}

const Product: FC<INavigatorProps> = (props) => {
    const {screen} = props?.params || {}

    const AppScreen = SCREENS[screen] || PromotionDetail

    return <AppScreen {...props} />
}

export default Product
