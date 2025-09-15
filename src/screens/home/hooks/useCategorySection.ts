import {getPostFromBe} from '@/screens/product/helper'
import {useEffect, useState} from 'react'
import {getDisplayGroup} from '../helper'

export const useCategorySection = () => {
    const [listCategory, setListCategory] = useState<any[]>([])

    const getProductsFromCategory = () => {
        getDisplayGroup((data) => {
            data?.slice(0, 5)?.forEach?.(async (element) => {
                const displayGroupId = element?.id
                const {response}: any = await getPostFromBe({displayGroupId})
                const {items = []} = response || {}
                setListCategory((prev) => [
                    ...prev,
                    {
                        name: element?.name,
                        displayGroupId,
                        data: items?.slice?.(0, 10),
                    },
                ])
            })
        })
    }

    useEffect(() => {
        getProductsFromCategory()
    }, [])

    return {listCategory}
}
