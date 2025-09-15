import React, {useEffect, useState, useCallback} from 'react'
import {Text, StyleSheet, View, FlatList} from 'react-native'
import FavoriteBrandItem from './FavoriteBrandItem'
import {startFeature} from '@/common'
import {getAllPano} from '../helper'
import { PanoManuFacturer } from '@/types/pano.interface'

const FavoriteBrand = () => {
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

    // const onPressCategory = (item: PanoManuFacturer) => {
    //     gotoProductScreen({
    //         title: item.name,
    //         manufacturer: item.id,
    //         isShowSearchDesc: false,
    //     })
    // }
    function handleRenderItem({item}: {item: PanoManuFacturer}) {
        return (
            <FavoriteBrandItem
                // onPress={() => onPressCategory(item)}
                title={item.name}
                logo={item.url}
            />
        )
    }

    useEffect(() => {
        getAllPano().then((listMainPano: any) => {
            setData(listMainPano)
        })
    }, [])

    const gotoFavoriteBrandScreen = ({
        nameScreen = 'ListFavoriteBrand',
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

    const navigateSeeMore = useCallback(() => {
        gotoFavoriteBrandScreen({})
    }, [])

    if(data.length === 0) {
        return <View />
    }

    return (
        <View style={styles.container}>
            <View
                style={styles.titleSection}
                // onPress={navigateSeeMore}
            >
                <Text style={styles.txtTitleSection}>Nhãn hàng</Text>
                {/* <BaseIcon size={24} source={icArrowLeft} /> */}
            </View>
            <View style={styles.body}>
                <FlatList
                    data={data}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    horizontal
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
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    txtTitleSection: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    body: {
        marginTop: 10,
        // backgroundColor: 'red'
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
    },
})
export default FavoriteBrand
