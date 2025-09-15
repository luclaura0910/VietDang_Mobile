import {debounce, filter} from 'lodash'
import {useState, useEffect, useCallback, useRef, useMemo} from 'react'
import {getSaleOrders, INIT_PARAM_GET_SALE_ORDERS, PAGE_SIZE} from '../helpers'
import {OrderListTypeCode} from '@/core'
const {PROCESSING, HISTORY, ALL} = OrderListTypeCode
const operators = {
    '>=': function (a, b) {
        return a >= b
    },
    '<': function (a, b) {
        return a < b
    },
}

export const useOrdersList = (params) => {
    const {type} = params || {}
    const [data, setData] = useState([])
    const onEndReachedCalledDuringMomentum = useRef(true)
    const orderStatus = useMemo(() => {
        return null
        /*
        if (type === PROCESSING) {
            return 'BugCanXuLy'
        }
        if (type === HISTORY) {
            return 'DaDongBoS1SAP'
        }
        if (type === ALL) {
            return 'All'
        }
        return 'BugCanXuLy'
        */
    }, [type])
    const [filterValue, setFilterKeep] = useState<any>({
        ...INIT_PARAM_GET_SALE_ORDERS,
    })
    const isEndList = useRef<any>(false)

    const debounceGetOrdersList = useCallback(debounce(getSaleOrders, 300), [])

    const setFilter = useCallback((filterChange) => {
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }))
    }, [])

    useEffect(() => {
        debounceGetOrdersList(filterValue, (items) => {
            if (items?.length < PAGE_SIZE) isEndList.current = true
            let list = []
            list = items.filter((item) =>item)
            if (filterValue.page === 0) {
                setData(list)
            }
            else {
                setData((prev) => [...prev, ...list])

            }
        })
    }, [filterValue?.page])

    useEffect(() => {
        if(filterValue?.q || filterValue?.categoryId || filterValue?.baseCartType || filterValue?.pickCartStatus){
            // TODO: 
            debounceGetOrdersList(filterValue, (items) => {
                if (items?.length < PAGE_SIZE) isEndList.current = true
                let list = []
                list = items.filter((item) =>
                    item
                )
                setData(list)
            })
        }
    }, [filterValue?.q, filterValue?.categoryId, filterValue?.baseCartType, filterValue.pickCartStatus])

    const resetStatus = () => {
        setFilterKeep((prev) => ({
            ...prev,
            ...{page: 0},
        }))
        delete filterValue['pickCartStatus']

        debounceGetOrdersList(filterValue, (items) => {
            if (items?.length < PAGE_SIZE) isEndList.current = true
            let list = []
            list = items.filter((item) =>
                item
            )
            setData(list)
        })
    }

    const onEndReached = () => {
        if (isEndList.current || onEndReachedCalledDuringMomentum.current)
            return
        setFilter({page: filterValue.page + 1})
        onEndReachedCalledDuringMomentum.current = true
    }

    const onMomentumScrollBegin = () => {
        onEndReachedCalledDuringMomentum.current = false
    }

    return {
        data,
        onEndReached,
        onMomentumScrollBegin,
        setFilterKeep,
        filterValue,
        resetStatus
    }
}

export default useOrdersList
