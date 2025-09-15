import {debounce, filter} from 'lodash'
import {useState, useEffect, useCallback, useRef, useMemo} from 'react'
import {getHistoryOrder, INIT_PARAM_GET_HISTORY, PAGE_SIZE} from '../helpers'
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

export const useHistory = (params) => {
    const {type} = params || {}
    const [data, setData] = useState([])
    const onEndReachedCalledDuringMomentum = useRef(true)
    const [filterValue, setFilterKeep] = useState<any>({
        ...INIT_PARAM_GET_HISTORY,
        // orderStatus: orderStatus,
        // orderStatus:
        //     type === TYPE_HISTORY.Done ? 'DaDongBoS1SAP' : 'BugCanXuLy',
    })
    const isEndList = useRef<any>(false)

    const debounceGetHistory = useCallback(debounce(getHistoryOrder, 300), [])

    const setFilter = useCallback((filterChange) => {
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }))
    }, [])

    useEffect(() => {
        if (filterValue?.page === 0) {
            setData([])
        }
        debounceGetHistory(filterValue, (items) => {
            if (items?.length < PAGE_SIZE) isEndList.current = true
            // let list = []
            // if (type === PROCESSING) {
            //     list = items.filter((item) =>
            //         operators['<'](item.numberStatus, item.totalNumberStatus),
            //     )
            // } else {
            //     list = items.filter((item) =>
            //         operators['>='](item.numberStatus, item.totalNumberStatus),
            //     )
            // }
            const list = items
            setData((prev) => [...prev, ...list])
        })
    }, [filterValue?.page])

    useEffect(() => {
        if (
            filterValue?.q ||
            filterValue?.dateFrom ||
            filterValue?.dateTo ||
            filterValue?.categoryId ||
            filterValue?.baseCartType ||
            filterValue?.orderStatus ||
            (!filterValue.dateFrom &&
                !filterValue?.dateTo &&
                !filterValue?.categoryId &&
                !filterValue?.baseCartType)
        ) {
            debounceGetHistory(filterValue, (items) => {
                if (items?.length < PAGE_SIZE) isEndList.current = true
                // let list = []
                // if (type === PROCESSING) {
                //     list = items.filter((item) =>
                //         operators['<'](
                //             item.numberStatus,
                //             item.totalNumberStatus,
                //         ),
                //     )
                // } else {
                //     list = items.filter((item) =>
                //         operators['>='](
                //             item.numberStatus,
                //             item.totalNumberStatus,
                //         ),
                //     )
                // }
                const list = items
                setData(list)
            })
        }
    }, [
        filterValue?.q,
        filterValue?.dateFrom,
        filterValue?.dateTo,
        filterValue?.categoryId,
        filterValue?.baseCartType,
        filterValue?.orderStatus,
    ])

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
    }
}

export default useHistory
