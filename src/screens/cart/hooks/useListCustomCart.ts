import {DATE_FORMAT} from '@/common'
import {endOfMonth, format, formatDistance, parse, startOfMonth} from 'date-fns'
import {useEffect, useMemo, useState} from 'react'
import {
    getCustomCartDetail,
    getListCustomCart,
    getListDemoCart,
    getListSuggestCart,
} from '../helper'
import {CustomCartTypeCode} from '@/core'
const {GOI_Y_CUA_BAN, CUA_TOI, GIO_HANG_NHAP} = CustomCartTypeCode
const {normal} = DATE_FORMAT

export const useListCustomCart = (cartType, isFocused, index) => {
    const [listCartData, setListCartData] = useState<any[]>([])
    const [page, setPage] = useState(0)
    const [canLoadMore, setCanLoadMore] = useState(false)

    const reload = () => {
        setPage(0)
        getListCustomCart(cartType, 0)
            .then(({response}) => {
                if (!response?.items) return
                setListCartData(response.items)
            })
            .catch(() => {})
    }

    const loadMore = () => {
        setPage(page + 1)
        getListCustomCart(cartType, page + 1)
            .then(({response}) => {
                if (!response?.items) return
                setCanLoadMore(response.totalPages > response.currentPage + 1)
                setListCartData((prev) => [...prev, ...response.items])
            })
            .catch(() => {})
    }

    useEffect(() => {
        getListCustomCart(cartType, 0)
            .then(({response}) => {
                if (!response?.items) return
                setCanLoadMore(response.totalPages > response.currentPage + 1)
                setListCartData(response.items)
            })
            .catch(() => {})
    }, [cartType, isFocused, index])

    return {listCartData, reload, loadMore, canLoadMore}
}

export const useCustomCartDetail = (cartId) => {
    const [cartData, setCartData] = useState<any>(null)

    useEffect(() => {
        getCustomCartDetail(cartId)
            .then(({response}) => {
                if (!response) return
                setCartData(response)
            })
            .catch(() => {})
    }, [cartId])

    return {cartData}
}

// {key: GOI_Y_CUA_BAN, title: 'Gợi ý của bạn'},
// {key: CUA_TOI, title: 'Của tôi'},
// {key: GIO_HANG_NHAP, title: 'Giỏ hàng nháp'},

export const useListSampleCart = (cartType, isFocused, index) => {
    const [listCartData, setListCartData] = useState<any[]>([])

    useEffect(() => {
        if (isFocused) {
            if (cartType === GOI_Y_CUA_BAN) {
                getListSuggestCart()
                    .then(({response}) => {
                        if (!response?.items) return
                        setListCartData(response.items)
                    })
                    .catch(() => {})

                return
            }
            if (cartType === CUA_TOI) {
                getListDemoCart()
                    .then(({response}) => {
                        if (!response?.items) return
                        setListCartData(response.items)
                    })
                    .catch(() => {})

                return
            }
            if (cartType === GIO_HANG_NHAP) {
                const params = {
                    isDraft: true,
                }
                getListDemoCart(params)
                    .then(({response}) => {
                        if (!response?.items) return
                        setListCartData(response.items)
                    })
                    .catch(() => {})

                return
            }
        }
    }, [cartType, isFocused, index])

    return {listCartData}
}

export const useCompareDebt = () => {
    const [fromDate, setFromDate] = useState<string>(
        format(startOfMonth(new Date()), normal),
    )
    const [toDate, setToDate] = useState<string>(
        format(endOfMonth(new Date()), normal),
    )
    const [data, setData] = useState<any[]>([])

    const distance = useMemo(
        () =>
            formatDistance(
                parse(fromDate, normal, new Date()),
                parse(toDate, normal, new Date()),
            ),
        [fromDate, toDate],
    )

    useEffect(() => {
        /*
        syncDebtCustomer(
            parse(fromDate, normal, new Date()).toISOString(),
            parse(toDate, normal, new Date()).toISOString(),
        )
            .then(({response}) => {
                if (!response?.length) return;
                const list = response?.map?.((item) => ({
                    ...item,
                    fromDate,
                    toDate,
                }));
                setData(list);
            })
            .catch(() => {});
            */
    }, [distance])

    return {data, fromDate, toDate, setFromDate, setToDate}
}

export default useListCustomCart
