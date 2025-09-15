import {INavigatorProps} from '@/types'
import React, {FC, memo} from 'react'
import Category from './Category'
import ListProduct from './ListProduct'
import ProductDetail from './ProductDetail'
import SearchProduct from './SearchProduct'
import Watched from './Watched'
import ListFavoriteBrand from './ListFavoriteBrand';

const SCREENS = {
    Category,
    ListProduct,
    ProductDetail,
    SearchProduct,
    Watched,
    ListFavoriteBrand,
}

const Product: FC<INavigatorProps> = (props) => {
    const {screen} = props?.params || {}

    const AppScreen = SCREENS[screen] || ListProduct

    return <AppScreen {...props} />
}

export default memo(Product)
