import {CustomCartTypeCode} from '@/core'
import {FlatList, Text, View} from 'native-base'
import React, {FC, memo, useEffect} from 'react'
import {StyleSheet} from 'react-native'
import CustomCartListItemCard from './CustomCartListItemCard'
import { useListSampleCart } from '../hooks/useListCustomCart'
import {useIsFocused} from '@react-navigation/native'

interface Props {
    customCartTypeCode: keyof typeof CustomCartTypeCode
    index?: number
}

const SampleCartList: FC<Props> = ({customCartTypeCode, index}) => {
    const isFocused = useIsFocused()

    const {listCartData} = useListSampleCart(customCartTypeCode, isFocused, index)

    function handleRenderItem({item}: any) {
        return (
            <CustomCartListItemCard
                item={item}
                onPress={() => {
                    alert('Tính năng đang phát triển')
                }}
                sampleCart={true}
                onPressGear={() => alert('is comming')}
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
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.noItemsContainer}>
                        <Text style={styles.noItemsText}>Không có dữ liệu</Text>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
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
    noItemsContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
    },
    noItemsText: {
        fontSize: 16,
        textAlign: 'center',
    },
})

export default memo(SampleCartList)
