import {ProductRealm, getRealm, getRealmInstance} from '@/core'
import {useEffect, useState} from 'react'

export const useWatched = () => {
    const [listWatched, setListWatched] = useState<any>([])

    useEffect(() => getDataRealm(), [])

    const getDataRealm = () => {
        getRealm(ProductRealm.TAG).then((realm) => {
            const list = realm
                .filtered('watched=true')
                .sorted('timeWatched', true)
            setListWatched(list)
        })
    }

    const clearWatched = () => {
        getRealmInstance().then((realm) => {
            realm.write(() => {
                const list = realm
                    .objects(ProductRealm.TAG)
                    .filtered('watched=true')
                list.update('watched', false)
                setListWatched([])
            })
        })
    }

    return {listWatched, clearWatched}
}

export default useWatched
