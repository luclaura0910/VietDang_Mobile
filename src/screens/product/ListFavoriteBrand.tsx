import {rootNavigation, startFeature} from '@/common'
import React, {useEffect, useState} from 'react'
import {FlatList, StyleSheet, View} from 'react-native'
import FavoriteBrandItem from '../home/components/FavoriteBrandItem'
import {getAllPano} from '../home/helper'
import Header from '../setting/components/Header'
import { PanoManuFacturer } from '@/types/pano.interface'

const ListFavoriteBrand = ({navigator}) => {
    const [data, setData] = useState<PanoManuFacturer[]>([])

    const gotoProductScreen = ({
        nameScreen = 'ListProduct',
        title,
        ...props
    }: any) => {
        startFeature({
            feature: 'Product',
            params: {
                title,
                screen: nameScreen,
                ...props,
            },
        })
    }

    const onPressCategory = (item) => {
        gotoProductScreen({
            title: 'Search',
            manufacturer: item.id,
        })
    }
    function handleRenderItem({item}: {item: PanoManuFacturer}) {
        return (
            <FavoriteBrandItem
                onPress={() => onPressCategory(item)}
                logo={item.url}
            />
        )
    }

    useEffect(() => {
        navigator.setOptions({
            headerTransparent: true,
            headerShown: false,
        })
    }, [])

    useEffect(() => {
        getAllPano().then((listMainPano: any) => {
            setData(listMainPano)
        })
    }, [])

    // useEffect(() => {
    //     getRealm(ManuFacturerRealm.TAG).then((realm) => {
    //         setData(
    //             realm
    //                 ?.map?.((item) => ({
    //                     ...item,
    //                     label: item?.name,
    //                     value: item?.id,
    //                 }))
    //                 .filter((item) => item?.value !== 1)
    //                 .sort((a, b) => a?.label?.localeCompare(b?.label)),
    //         )
    //     })
    // }, [])

    // useEffect(() => {
    //     getManufacturerNew((displayGroup) => {
    //         setData(
    //             displayGroup
    //                 ?.map?.((item) => ({
    //                     ...item,
    //                     label: item?.name,
    //                     value: item?.id,
    //                 }))
    //                 .filter((item) => item?.value !== 1)
    //                 .sort((a, b) => a?.label?.localeCompare(b?.label)),
    //         )
    //     })
    // }, [])

    return (
        <View style={styles.container}>
            <Header
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
                title={'Danh sách nhãn hàng'}
            />
            <View style={styles.body}>
                <FlatList
                    data={data}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 32,
    },
    body: {
        marginTop: 10,
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
    },
})
export default ListFavoriteBrand
