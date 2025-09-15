import {useListProduct} from '@/screens/product/hooks'
import React, {memo, useCallback, useEffect, useState} from 'react'
import {
    ActivityIndicator,
    DeviceEventEmitter,
    FlatList,
    View,
} from 'react-native'
import {StyleSheet} from 'react-native'
import SimilarItemCard from './SimilarItemCard'
import {Colors, startFeature} from '@/common'

import ModalAddCart from '@/screens/product/components/ModalAddCart'
import {Text, useDisclose} from 'native-base'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'

const GripHome = () => {
    const [displayGroupIdGrip, setDisplayGroupIdGrip] = useState<number | null>(
        0,
    )

    // Default is suggest
    const filterParams = {
        displayGroupId: null,
        page: 0,
        size: 10,
        orderByPostHasPromotion: undefined,
        orderBySoldQuantity: undefined,
        isGetAllPosts: undefined,
    }

    const filterSuggest = {
        displayGroupId: null,
        orderByPostHasPromotion: 'desc',
        orderBySoldQuantity: 'desc',
        isGetAllPosts: false,
        size: 10,
        page: 0,
    }

    const {
        listProduct = [],
        filterValue = {},
        setFilterKeep,
        isLoading = false,
        onEndReached,
        hasMore,
        onMomentumScrollBegin,
    } = useListProduct(filterParams, true) ?? {}

    const {isOpen, onOpen, onClose} = useDisclose()
    const handleUpdateCategory = useCallback(
        async (data: any) => {
            const {id, ...rest} = data.item
            const newValue = id ? {displayGroupId: id, ...rest} : rest
            setDisplayGroupIdGrip(id)
            const newParams = {
                ...filterValue,
                ...newValue,
                page: 0,
            }
            setFilterKeep?.(newParams)
        },
        [filterValue],
    )

    const handleResetCategory = useCallback(async () => {
        setDisplayGroupIdGrip(null)
        setFilterKeep?.({...filterValue, ...filterParams})
    }, [filterValue])

    const handleBuyMoreSaveMore = useCallback(async () => {
        setDisplayGroupIdGrip(null)
        setFilterKeep?.({
            ...filterValue,
            ...filterSuggest,
        })
    }, [filterValue])

    const handleSeeMore = () => {
        onMomentumScrollBegin()
        setTimeout(() => {
            onEndReached()
        }, 50)
    }
    const [paramsCart, setParamCart] = useState(null)
    const [productItem, setProductItem] = useState(null)

    useEffect(() => {
        const updateCategory = DeviceEventEmitter.addListener(
            'UPDATE_CATEGORY',
            handleUpdateCategory,
        )
        const resetCategory = DeviceEventEmitter.addListener(
            'RESET_CATEGORY',
            handleResetCategory,
        )

        const buyMoreSaveMore = DeviceEventEmitter.addListener(
            'BUY_MORE_SAVE_MORE',
            handleBuyMoreSaveMore,
        )
        return () => {
            resetCategory.remove()
            updateCategory.remove()
            buyMoreSaveMore.remove()
        }
    }, [handleUpdateCategory, handleResetCategory, handleBuyMoreSaveMore])

    const gotoProductScreen = ({
        nameScreen = 'ProductDetail',
        title,
        productItem,
        displayGroupId,
        ...props
    }: any) => {
        startFeature({
            feature: 'Product',
            params: {
                title,
                screen: nameScreen,
                productItem: productItem,
                displayGroupId: displayGroupId,
                ...props,
            },
        })
    }

    function handleRenderItem({item}: any) {
        return (
            <SimilarItemCard
                item={item}
                // onPressAddToCart={() => {
                //     onPressAddToCart(item)
                // }}
                onPress={() => {
                    gotoProductScreen({
                        productItem: item,
                        displayGroupId: displayGroupIdGrip,
                    })
                }}
                onOpen={onOpen}
                setProductItem={setProductItem}
                setParamCart={setParamCart}
            />
        )
    }

    const renderLoading = useCallback(() => {
        return (
            <View style={styles.footer}>
                {isLoading ? (
                    <ActivityIndicator
                        color="black"
                        size={'large'}
                        style={styles.loading}
                    />
                ) : null}
            </View>
        )
    }, [isLoading])

    if (displayGroupIdGrip === 0) return
    return (
        <>
            <FlatList
                data={listProduct}
                renderItem={handleRenderItem}
                keyExtractor={(item: any) => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.list}
                numColumns={2}
                ListEmptyComponent={
                    !isLoading ? (
                        <View>
                            <Text style={{textAlign: 'center'}}>
                                Không có dữ liệu
                            </Text>
                        </View>
                    ) : (
                        <View />
                    )
                }
                ListFooterComponent={isLoading ? renderLoading : <View />}
            />
            {!isLoading && hasMore && (
                <BaseTouchable onPress={handleSeeMore}>
                    <Text style={styles.seeMore}>Xem thêm</Text>
                </BaseTouchable>
            )}
            <ModalAddCart
                isOpen={isOpen}
                onClose={onClose}
                params={paramsCart}
                productItem={productItem}
            />
        </>
    )
}

const styles = StyleSheet.create({
    list: {
        marginTop: 16,
        paddingHorizontal: 12,
        flexGrow: 1,
    },
    footer: {
        padding: 10,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    loading: {margin: 15},
    seeMore: {
        textAlign: 'center',
        color: Colors.primary[500],
    },
})

export default memo(GripHome)
