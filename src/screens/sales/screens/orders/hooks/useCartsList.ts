import { CartTypeCode, ProductTypeCode } from "@/core";
import { debounce } from "lodash";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSaleOrders, INIT_PARAM_GET_SALE_ORDERS, PAGE_SIZE } from "../helpers";

const SIZE = 10

export const useOrdersList = (cartTypeCode: ProductTypeCode = ProductTypeCode.HAS_UNIT_PRICE) => {
    const [data, setData] = useState([])
    const onEndReachedCalledDuringMomentum = useRef(true)

    const isEndList = useRef<any>(false)

    const [filterValue, setFilterKeep] = useState<any>({
        ...{page: 0, size: SIZE},
    })

    const setFilter = useCallback((filterChange) => {
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }))
    }, [])

    const onEndReached = () => {
        if (isEndList.current || onEndReachedCalledDuringMomentum.current)
            return
        setFilter({page: filterValue.page + 1})
        onEndReachedCalledDuringMomentum.current = true
    }

    const onMomentumScrollBegin = () => {
        onEndReachedCalledDuringMomentum.current = false
    }

    const debounceGetOrdersList = useCallback(debounce(getSaleOrders, 300), [])

    useEffect(() => {
        debounceGetOrdersList(filterValue, (items) => {
            if (items?.length < SIZE) isEndList.current = true
            let list = []
            list = items.filter((item) =>item)
            if (filterValue.page === 0) {
                setData(list)
            }
            else {
                setData((prev) => [...prev, ...list])
            }
        })
    }, [filterValue])

    return {
        data,
        onEndReached,
        onMomentumScrollBegin,
    }
}

export default useOrdersList