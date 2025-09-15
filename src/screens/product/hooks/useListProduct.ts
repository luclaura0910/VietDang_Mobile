import {debounce, throttle} from 'lodash'
import {useCallback, useEffect, useRef, useState} from 'react'
import {
    INIT_FILTER,
    INIT_FILTER_SIMILAR_PRODUCT,
    PAGE_NUMBER,
    PAGE_SIZE,
} from '../constants'
import {getPostFromBe} from '../helper'
import {ProductRealm, saveArrayRealm} from '@/core'
import {MAX_PRICE_DEFAULT} from '../components/FilterComponent/PriceRange'

const initListProduct = {
    listProduct: [],
    totalItems: 0,
    maxPrice: 0,
}

const useListSimilarProduct = (
    displayGroupId: number,
    excludePostId: number,
) => {
    const [{listProduct, totalItems}, setListProduct] = useState<{
        listProduct: any[]
        totalItems: number
    }>(initListProduct)
    const [isLoading, setIsLoading] = useState(false)

    const isEndList = useRef(false)
    const isMomentumFreeze = useRef(true)

    const [filterValue, setFilterKeep] = useState({
        ...INIT_FILTER_SIMILAR_PRODUCT,
        displayGroupId: displayGroupId,
        excludePostId: excludePostId,
    })

    useEffect(() => {
        debounceGetPostFromBe(filterValue, ({items, totalItems, extraInfo}) => {
            setListProduct((prev) => {
                const {maxPrice = MAX_PRICE_DEFAULT} = extraInfo || {}
                return {
                    listProduct: [...prev.listProduct, ...items],
                    totalItems,
                    maxPrice,
                }
            })
        })
    }, [filterValue])

    const setFilter = useCallback((value) => {
        const {isReset, ...filterChange} = value
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }))
    }, [])

    const getPost = (params, callback) => {
        setIsLoading(true)
        getPostFromBe(params)
            .finally(() => setIsLoading(false))
            .then(({response}: any) => {
                const {items = []} = response || {}
                if (items?.length < PAGE_SIZE) isEndList.current = true
                saveArrayRealm(ProductRealm.TAG, items)
                callback(response)
            })
            .catch(() => callback([]))
    }

    const debounceGetPostFromBe = useCallback(debounce(getPost, 0), [])

    const onEndReached = () => {
        const isIgnore = isEndList.current || isMomentumFreeze.current
        if (isIgnore) return
        setFilter({page: filterValue.page + 1})
        isMomentumFreeze.current = true
    }

    const onMomentumScrollBegin = () => (isMomentumFreeze.current = false)

    return {
        listProduct,
        onEndReached,
        isLoading,
        totalItems,
        onMomentumScrollBegin,
    }
}


const useListProduct = (filterParams: any, mounted?: boolean) => {
    const isMounted = useRef(Boolean(mounted))

    const [textFilter, setText] = useState(filterParams.q || '')
    const [hasMore, setHasMore] = useState(false)

    const [{listProduct, totalItems, maxPrice}, setListProduct] = useState<{
        listProduct: any[]
        totalItems?: number
        maxPrice?: number
    }>(initListProduct)
    
    const [isLoading, setIsLoading] = useState(false)
    const isEndList = useRef(false)
    const isMomentumFreeze = useRef(true)
    const resetData = useRef(true)
    const setTextFilter = useCallback(
        throttle(setText, 10, {
            leading: false,
            trailing: true,
        }),
        [],
    )

    const [filterValue, setFilterKeep] = useState({
        ...INIT_FILTER,
        ...filterParams,
    })

    useEffect(() => {
        setFilter({q: textFilter, page: 0, isReset: true})
    }, [textFilter])

    useEffect(() => {
        resetData.current && setListProduct({listProduct: [], totalItems: 0})
        debounceGetPostFromBe(filterValue, ({items, totalItems, extraInfo}) => {
            setListProduct((prev) => {
                const {maxPrice = MAX_PRICE_DEFAULT} = extraInfo || {}
                return {
                    listProduct: filterValue.page === 0 ? items : [...prev.listProduct, ...items],
                    totalItems,
                    maxPrice,
                }
            })
        })
    }, [filterValue])

    const setFilter = useCallback((value) => {
        const {isReset, ...filterChange} = value
        resetData.current = !!isReset
        setFilterKeep((prev) => ({
            ...prev,
            page: resetData.current ? PAGE_NUMBER : prev.page,
            ...filterChange,
        }))
    }, [])

    const getPost = (params, callback) => {
        if(isMounted.current) {
            isMounted.current = false
            return
        }
        if(params.page === 0) {
            setListProduct(initListProduct)
        }
        setIsLoading(true)
        getPostFromBe(params)
            .finally(() => setIsLoading(false))
            .then(({response}: any) => {
                const {items = []} = response || {}
                if (items?.length < PAGE_SIZE) {
                    isEndList.current =
                        response.currentPage === response.totalPages
                        setHasMore(response.currentPage < response.totalPages)
                }
                saveArrayRealm(ProductRealm.TAG, items)
                callback(response)
            })
            .catch(() => callback([]))
    }

    const debounceGetPostFromBe = useCallback(debounce(getPost, 0), [])

    const onEndReached = () => {
        const isIgnore = isEndList.current || isMomentumFreeze.current
        if (isIgnore) return
        setFilter({page: filterValue.page + 1})
        isMomentumFreeze.current = true
    }

    const onMomentumScrollBegin = () => (isMomentumFreeze.current = false)

    return {
        textFilter,
        listProduct,
        setTextFilter,
        onEndReached,
        setFilter,
        hasMore,
        isLoading,
        filterValue,
        totalItems,
        maxPrice,
        onMomentumScrollBegin,
        setFilterKeep,
    }
}

export {useListSimilarProduct}
export default useListProduct
