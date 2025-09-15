import {CustomCartTypeCode} from '@/core'
import {FlatList, Text, View} from 'native-base'
import React, {FC, memo, useEffect} from 'react'
import {StyleSheet} from 'react-native'
import CustomCartListItemCard from './CustomCartListItemCard'
import useListCustomCart from '../hooks/useListCustomCart'
import { useIsFocused } from '@react-navigation/native'
import { rootNavigation, startFeature, Colors } from '@/common'

interface Props {
    customCartTypeCode: keyof typeof CustomCartTypeCode
    index?: number
}

const CustomCartListView: FC<Props> = ({customCartTypeCode, index}) => {
    const isFocused = useIsFocused()
    const {listCartData, reload, canLoadMore, loadMore} = useListCustomCart(
        customCartTypeCode,
        isFocused,
        index,
    )

    function handleRenderItem({item}: any) {
        return (
            <CustomCartListItemCard
                item={item}
                onPress={() => {
                    // TODO: implement
                    // navigate('CustomCartDetail')
                    startFeature({
                        feature: 'CustomCartDetail',
                        params: {
                            screen: 'CustomCartDetail',
                            cart: item,
                            reload: reload,
                        },
                    })
                }}
            />
        )
    }

    useEffect(() => {}, [isFocused])
    return (
        <>
            <FlatList
                style={styles.container}
                data={listCartData}
                renderItem={handleRenderItem}
                keyExtractor={(item: any) => item.id.toString()}
                refreshing={false}
                numColumns={2}
                onEndReached={canLoadMore ? loadMore : undefined}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Không có dữ liệu</Text>
                    </View>
                )}
            />
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 0,
        marginBottom: 0,
        paddingHorizontal: 12,
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.text3,
        textAlign: 'center',
    },
})

export default memo(CustomCartListView)
