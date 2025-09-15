import {
    ic_back_search,
    ic_no_data,
    icFilterBottom,
    icSearchBottom,
} from '@/assets'
import {Colors, rootNavigation, startFeature, showToast} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {INavigatorProps} from '@/types'
import React, {
    FC,
    useEffect,
    useState,
    useMemo,
    useCallback,
    useRef,
} from 'react'
import {
    SafeAreaView,
    Text,
    StyleSheet,
    View,
    TextInput,
    FlatList,
    TouchableWithoutFeedback,
    Keyboard,
    ActivityIndicator,
} from 'react-native'
import SimilarItemCard from './components/SimilarItemCard'
import ActionSheetSearch from './components/ActionSheetSearch'
import SearchFilterSheet from './components/SearchFilterSheet'
import {useListProduct} from '../product/hooks'
import * as CartHelper from '@/screens/cart/helper'
import {useDisclose} from 'native-base'
import {addString, cartActions} from '@/ducks'
import {useDispatch} from 'react-redux'
import {getDetailPost} from '../product/helper'
import {Authentication, PostTypeCode, useTranslation} from '@/core'
import ModalAddCart from '../product/components/ModalAddCart'
const {COMBO, GROUP, SUB_OPTION, SINGLE} = PostTypeCode
const SearchDetail: FC<INavigatorProps> = ({navigator, params}) => {
    const searchBoxRef = useRef(null)
    const {t} = useTranslation()
    const dispatch = useDispatch()
    const [focus, setFocus] = useState(false)
    const [textSearch, setTextSearch] = useState('')
    const {isOpen, onOpen, onClose} = useDisclose()
    const [paramsCart, setParamCart] = useState(null)
    const [productItem, setProductItem] = useState(null)

    // Filter states
    const [showFilterSheet, setShowFilterSheet] = useState(false)
    const [isFiltered, setIsFiltered] = useState(false)
    const [filterParams, setFilterParams] = useState({})
    useEffect(() => {
        navigator.setOptions({
            headerShown: false,
        })
    }, [])

    const {
        listProduct,
        isLoading,
        onEndReached,
        onMomentumScrollBegin,
        totalItems,
        setTextFilter,
        setFilter,
    } = useListProduct(filterParams, params?.textSearch ? true : false)

    useEffect(() => {
        if (params?.textSearch) {
            setTextFilter(params?.textSearch || '')
            setTextSearch(params?.textSearch || '')
        }
    }, [params?.textSearch])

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

    const closeModal = async (textSearch: string) => {
        await setFocus(false)
        await searchBoxRef.current?.blur()
        await setTextSearch(textSearch)
        await setTextFilter(textSearch)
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

    const handleFilter = useCallback(
        (
            postType: string,
            price: string,
            manufacturer: any,
            isOnlyPromotion: string,
            displayGroupId?: string,
        ) => {
            const newFilterParams = {
                postType: postType,
                sort: price ? `preDiscountPrice,${price}` : '',
                manufacturer: manufacturer?.id,
                displayGroupId: displayGroupId,
                isOnlyPromotion: isOnlyPromotion,
            }

            // Update local state for UI feedback
            setFilterParams(newFilterParams)

            // Trigger API call with new filter parameters
            setFilter({
                ...newFilterParams,
                page: 0,
                isReset: true,
            })

            setShowFilterSheet(false)
        },
        [setFilter],
    )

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

    function handleRenderItem({item}: any) {
        return (
            <SimilarItemCard
                item={item}
                onPress={() => {
                    gotoProductScreen({
                        productItem: item,
                        displayGroupId: 0,
                    })
                }}
                // onPressAddToCart={() => onPressAddToCart(item)}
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

    const renderEmpty = () => {
        return (
            <View
                style={{
                    height: 200,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <BaseIcon source={ic_no_data} size={200} />
            </View>
        )
    }

    const renderBody = useMemo(() => {
        // if (focus)
        //     return (
        //         <ActionSheetSearch
        //             customerId={params?.dataCustomer?.customerId || ''}
        //             hideSearch={true}
        //             isOpen={isOpen}
        //             onPress={(textSearch: string) => closeModal(textSearch)}
        //             onClose={onClose}
        //             productsPromotion={listProduct ?? []}
        //         />
        //     )
        return (
            <>
                <Text style={styles.txtResult}>
                    Tìm được {totalItems || 0} kết quả với từ khoá "{textSearch}
                    "
                </Text>
                {
                    <FlatList
                        data={listProduct}
                        renderItem={handleRenderItem}
                        keyExtractor={(item: any) => item.id.toString()}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.list}
                        numColumns={2}
                        showsVerticalScrollIndicator={false}
                        ListFooterComponent={
                            isLoading ? renderLoading : <View />
                        }
                        onEndReached={onEndReached}
                        onMomentumScrollBegin={onMomentumScrollBegin}
                        onEndReachedThreshold={0.5}
                        ListEmptyComponent={renderEmpty()}
                    />
                }
            </>
        )
    }, [focus, listProduct, isLoading])

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <BaseTouchable
                        customStyle={styles.btnBack}
                        onPress={() => rootNavigation.current?.goBack?.()}
                    >
                        <BaseIcon source={ic_back_search} size={20} />
                    </BaseTouchable>
                    <View style={styles.search}>
                        <BaseIcon source={icSearchBottom} size={16} />
                        <View style={styles.inputSearch}>
                            <TextInput
                                style={styles.input}
                                ref={searchBoxRef}
                                placeholder="Tìm kiếm"
                                returnKeyType="search"
                                onFocus={() => setFocus(true)}
                                onBlur={() => setFocus(false)}
                                value={textSearch}
                                onChangeText={(text) => setTextSearch(text)}
                                onSubmitEditing={() => {
                                    dispatch(addString(textSearch))
                                    setTextFilter(textSearch)
                                }}
                            />
                        </View>
                        <BaseTouchable
                            customStyle={[
                                styles.btnFilter,
                                isFiltered && {backgroundColor: Colors.orange},
                            ]}
                            onPress={() => {
                                setShowFilterSheet(true)
                                setFocus(false)
                                Keyboard.dismiss()
                            }}
                        >
                            <BaseIcon
                                source={icFilterBottom}
                                size={16}
                                tintColor={
                                    isFiltered ? Colors.white : undefined
                                }
                            />
                        </BaseTouchable>
                    </View>
                </View>
                <View style={styles.body}>{renderBody}</View>
                <ModalAddCart
                    isOpen={isOpen}
                    onClose={onClose}
                    params={paramsCart}
                    productItem={productItem}
                />
                <SearchFilterSheet
                    isOpen={showFilterSheet}
                    onClose={() => setShowFilterSheet(false)}
                    onFilter={handleFilter}
                    setFiltered={setIsFiltered}
                />
            </SafeAreaView>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    body: {
        flex: 1,
    },
    txtResult: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 24,
        marginLeft: 12,
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
        marginTop: 16,
    },
    footer: {
        padding: 10,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    loading: {margin: 15},
})

export default SearchDetail
