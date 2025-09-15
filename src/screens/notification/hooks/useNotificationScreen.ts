import {NotificationRealm, getRealmInstance, onClickNotification} from '@/core'
import {throttle} from 'lodash'
import {matchSorter} from 'match-sorter'
import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {getNotificationBE} from '../helper'

const useNotificationScreen = () => {
    const [listNoti, setListNoti] = useState<any>([])
    const listNotiRaw = useRef<NotificationRealm[]>([])
    const [textFilter, setText] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const currentPage = useRef(0)

    const setTextFilter = throttle(setText, 1000, {
        leading: false,
        trailing: true,
    })

    useLayoutEffect(() => {
        getDataBE()
    }, [])

    useEffect(() => {
        setListNoti(
            matchSorter(listNotiRaw.current, textFilter, {
                threshold: matchSorter.rankings.CONTAINS,
                keys: ['title', 'body'],
            }),
        )
    }, [textFilter])

    const getDataBE = async (loadMore = false) => {
        if (isLoading || (!hasMore && loadMore)) return

        try {
            setIsLoading(true)
            const page = loadMore ? currentPage.current + 1 : 0

            const {response} = await getNotificationBE(page)
            const {items = [], totalPages = 0} = response || {}

            const list = items.map((item: any) => {
                const {viTitle, viContent, createdNumber} = item || {}
                return {
                    ...item,
                    title: viTitle,
                    body: viContent,
                    sentTime: createdNumber * 1000,
                }
            })

            if (loadMore) {
                listNotiRaw.current = [...listNotiRaw.current, ...list]
                currentPage.current = page
            } else {
                listNotiRaw.current = list
                currentPage.current = 0
            }

            setHasMore(currentPage.current < totalPages - 1)
            setListNoti(listNotiRaw.current)

            if (!loadMore) {
                getRealmInstance().then((realm) => {
                    realm.write(() => {
                        const list = realm
                            .objects(NotificationRealm.TAG)
                            .filtered('isRead=false')
                        list.update('isRead', true)
                    })
                })
            }
        } catch (error) {
            console.error('Error fetching notifications:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const onPressNoti = (item) => {
        onClickNotification(item.data)
    }

    return {
        textFilter,
        listNoti,
        setTextFilter,
        onPressNoti,
        setListNoti,
        loadMore: () => getDataBE(true),
        isLoading,
        hasMore,
    }
}

export default useNotificationScreen
