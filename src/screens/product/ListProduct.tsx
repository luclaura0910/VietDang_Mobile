/* eslint-disable no-unused-vars */
import {
    Colors,
    rootNavigation,
    showToast,
    Spacing,
    startFeature,
} from '@/common'
import {WithDrawerProps, withDrawer} from '@/hocs'
import {INavigatorProps} from '@/types'
import {FlatList} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useState} from 'react'
import {
    ActivityIndicator,
    Platform,
    StyleSheet,
    TextInput,
    View,
    Text,
    Keyboard,
} from 'react-native'
import {useListProduct} from './hooks'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_back_search, icFilterBottom, icSearchBottom} from '@/assets'
import SimilarItemCard from '../home/components/SimilarItemCard'
import {cartActions} from '@/ducks'
import * as CartHelper from '@/screens/cart/helper'
import {PostTypeCode, useTranslation} from '@/core'
import {useDispatch} from 'react-redux'
import {getDetailPost} from './helper'
const {COMBO, GROUP, SUB_OPTION, SINGLE} = PostTypeCode
const ListProduct: FC<INavigatorProps & WithDrawerProps> = (props) => {
    const {t} = useTranslation()
    const dispatch = useDispatch()
    const {navigator, params = {}} = props
    const [textSearch, setTextSearch] = useState('')
    const {title, screen, isShowSearchDesc, ...filterParams} = params

    useEffect(() => {
        navigator.setOptions({
            headerTransparent: true,
            headerShown: false,
        })
    }, [])

    const {
        listProduct,
        setTextFilter,
        onEndReached,
        isLoading,
        totalItems,
        onMomentumScrollBegin,
    } = useListProduct(filterParams)

    const keyExtractor = useCallback(
        (item, index) => `product_${item.id || 'null'}_${index}`,
        [],
    )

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

    const addProductToCart = async (params) => {
        try {
            const resAddToCart = await CartHelper.addProductToCartCloud(params)
            showToast({
                status: 'success',
                description: t('product.addItemToCartSuccess'),
            })
            dispatch(cartActions.updateTotal(resAddToCart?.response))
        } catch (err: any) {
            showError({error_message: err?.error_message || ''})
        }
    }

    const showError = ({error_message}) => {
        showToast({
            status: 'error',
            description: error_message || t('errNetwork'),
        })
    }

    const onPressAddToCart = async (item: any) => {
        try {
            const resDetail = await getDetailPost(item.id)
            let listCategory: any = []
            if (resDetail?.response?.postType?.code === SINGLE) {
                listCategory = resDetail?.response?.postSubPosts || []
            }
            if (resDetail?.response?.postType?.code === COMBO) {
                resDetail?.response?.postSubPosts?.forEach?.(
                    (item) =>
                        item?.subPost?.postType?.code !==
                            PostTypeCode.SUB_OPTION &&
                        listCategory.push({
                            postId: item?.subPost?.id,
                            postQuantity: item?.subPostQuantity,
                            categoryId: item?.subPost?.category?.id,
                        }),
                )
            }
            const params = {
                customerCartPostRequestList: listCategory,
                postId: item.id,
                categoryId: resDetail?.response?.category?.id || '',
                postQuantity: 1,
            }
            addProductToCart(params)
        } catch (err) {
            console.log('err')
        }
    }

    function renderItem({item}: any) {
        const {displayGroupId} = filterParams
        return (
            <SimilarItemCard
                item={item}
                onPressAddToCart={() => {
                    onPressAddToCart(item)
                }}
                onPress={() => {
                    gotoProductScreen({
                        productItem: item,
                        displayGroupId: displayGroupId,
                    })
                }}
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

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <BaseTouchable
                    customStyle={styles.btnBack}
                    onPress={() => rootNavigation.current?.goBack?.()}
                >
                    <BaseIcon source={ic_back_search} size={20} />
                </BaseTouchable>
                {isShowSearchDesc === false 
                ? <Text style={styles.txtTitle}>{title}</Text> 
                : <View style={styles.search}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            value={textSearch}
                            onChangeText={(text) => setTextSearch(text)}
                        />
                    </View>
                    <BaseTouchable
                        customStyle={styles.btnFilter}
                        onPress={() => {
                            setTextFilter(textSearch)
                            Keyboard.dismiss()
                        }}
                    >
                        <BaseIcon source={icFilterBottom} size={16} />
                    </BaseTouchable>
                </View>}
            </View>
            <Text style={styles.txtResult}>
                {totalItems || 0} kết quả
            </Text>
            <FlatList
                contentContainerStyle={styles.contentStyle}
                data={listProduct}
                keyboardDismissMode={'on-drag'}
                numColumns={2}
                ListFooterComponent={renderLoading}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                onEndReached={onEndReached}
                onMomentumScrollBegin={onMomentumScrollBegin}
                onEndReachedThreshold={0.5}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

export default memo(withDrawer(ListProduct))

const styles = StyleSheet.create({
    loading: {margin: 15},
    container: {
        flex: 1,
        marginTop: Platform.OS === 'ios' ? 50 : 10,
    },

    contentStyle: {
        paddingTop: Spacing[2],
        paddingBottom: Spacing[10],
        backgroundColor: Colors.gray[100],
        paddingHorizontal: 12,
    },
    footer: {
        padding: 10,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    search: {
        flexDirection: 'row',
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 44,
        marginHorizontal: 12,
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 6,
        flex: 1,
    },
    btnFilter: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.gray2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputSearch: {
        flex: 1,
        marginLeft: 12,
    },
    input: {
        height: 44,
    },
    btnBack: {
        marginLeft: 12,
    },
    txtResult: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 24,
        marginLeft: 12,
    },
    txtTitle: {
        position: 'absolute',
        left: 50, right: 50,
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
        textAlign: 'center'
    },
})
