import {ic_calendar, ic_delivery, ic_viewer, icShoppingTab} from '@/assets'
import {
    Colors,
    dismissAll,
    formatCurrency,
    getImageSource,
    Spacing,
    startFeature,
    WidthScreen,
} from '@/common'
import {BaseImage, ProductImagesCarousel} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {FastStore, keyFastStore, PostTypeCode, ProductTypeCode} from '@/core'
import {selectorQuantity, selectTotalCart} from '@/ducks'
import {INavigatorProps} from '@/types'
import {Image, useDisclose} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo} from 'react'
import {useTranslation} from 'react-i18next'
import {
    FlatList,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import {useSelector} from 'react-redux'
import Header from '../setting/components/Header'
import ListBundledItem from './components/ListBundledItem'
import ModalAddCart from './components/ModalAddCart'
import ProductDescriptionCard from './components/ProductDescriptionCard'
import ProductSummaryCard from './components/ProductSummaryCard'
import RowAfterCard from './components/RowAfterCard'
// import SimilarItemCard from './components/SimilarItemCard'
import SimilarItemCard from '../home/components/SimilarItemCard'
import {Post_Type_Config} from './components/TextPostType'
import {PAGE_HEIGHT, SUB_POST_CONFIG} from './constants'
import {useProductDetail} from './hooks'
import {useListSimilarProduct} from './hooks/useListProduct'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

const ProductDetail: FC<INavigatorProps> = ({navigator, params}) => {
    const productItem = params?.productItem
    const defaultImage = FastStore.getCacheItem(keyFastStore.defaultImage)
    const defaultImageUrl = defaultImage?.find(
        (item) => item.type === 'POST',
    )?.url
    const safeAreaInsets = useSafeAreaInsets()
    const scrollRef = React.useRef<ScrollView>(null)
    const cartNumber = useSelector(selectorQuantity)
    const total = useSelector(selectTotalCart)
    const [isBuyNow, setIsBuyNow] = React.useState(false)
    const {t} = useTranslation()
    const {
        description,
        postType,
        name,
        promotionAmount,
        amountDisplay,
        images,
        gotoCart,
        activePromotions,
        isOnlyS1,
        maxQuantity,
        totalUnitPrice,
        displayGroupId,
        displayGroups,
        getItemCompact,
        refBundle,
        listBundle,
        category,
        postSubPosts,
        detailInfo,
        setIdSubPost,
        idSubPost,
        productType,
        postGift,
        avatarImage,
    } = useProductDetail(productItem)
    useEffect(() => {
        navigator.setOptions({
            headerTransparent: true,
            headerShown: false,
        })
    }, [])

    const filterParams = {
        // orderBySoldQuantity=desc&displayGroupId=5&excludePostId=158516&size=12
    }
    const {
        listProduct,
        onEndReached,
        isLoading,
        totalItems,
        onMomentumScrollBegin,
    } = useListSimilarProduct(productItem.category.id, productItem.id)

    const {isOpen, onOpen, onClose} = useDisclose()

    const {CompPostType, CompSubPost} = useMemo(
        () => ({
            CompPostType: Post_Type_Config[postType?.code || ''],
            CompSubPost: SUB_POST_CONFIG[postType?.code || ''],
        }),
        [postType],
    )

    const onCollapse = () => {
        scrollRef.current?.scrollTo({
            y: 500,
            animated: true,
        })
    }

    const onPressSearch = () => {
        startFeature({feature: 'Cart'})
    }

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
                onPress={() => {
                    gotoProductScreen({
                        productItem: item,
                    })
                }}
            />
        )
    }

    const onPressConfirm = async (isBuyNow: boolean) => {
        await setIsBuyNow(isBuyNow)
        await onOpen()
    }

    const data = [
        {
            id: 1,
            value: Colors.blue,
        },
        {
            id: 2,
            value: Colors.green1,
        },
        {
            id: 3,
            value: Colors.black2,
        },
        {
            id: 4,
            value: Colors.white2,
        },
    ]
    const paramsCart = {
        cartItem: getItemCompact(),
        // cartItem: [],
        unitPrice: amountDisplay,
        activePromotions,
        name,
        isOnlyS1,
        maxQuantity,
        totalUnitPrice,
        image: images?.[0],
        postType: postType?.code,
        displayGroupId: displayGroupId || displayGroups?.[0]?.id,
    }

    const renderImages = useCallback((item) => {
        return (
            <BaseImage
                source={item?.item?.url}
                style={styles.imageBanner}
                resizeMode="cover"
                defaultImageUrl={defaultImageUrl}
            />
        )
    }, [])

    const noImageData = [
        {
            id: -1,
            name: 'empty',
            url: avatarImage?.url ? avatarImage?.url : defaultImageUrl,
            numericalOrder: 0,
        },
    ]

    /* TESTING PURPOSE
    const testImages = [
        {
        "id": 10823,
        "name": "5izI1klkgR.png_2024-07-01T08:59:05.785Z",
        "url": "https://beta.api.dentgo.vn/vietdang/5izI1klkgR.png_2024-07-01T08:59:05.785Z",
        "numericalOrder": 0
        },
        {
            "id": 10823,
            "name": "5izI1klkgR.png_2024-07-01T08:59:05.785Z",
            "url": "https://beta.api.dentgo.vn/vietdang/5izI1klkgR.png_2024-07-01T08:59:05.785Z",
            "numericalOrder": 0
        },
        {
            "id": 10823,
            "name": "5izI1klkgR.png_2024-07-01T08:59:05.785Z",
            "url": "https://beta.api.dentgo.vn/vietdang/5izI1klkgR.png_2024-07-01T08:59:05.785Z",
            "numericalOrder": 0
        },
    ];
    */

    const handleOnScroll = (event) => {
        // TODO: implement more paging logic here (check contentOffset vs contentSize)
        // other solution: change ScrollView to FlatList (more performance)
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header
                onPressGoBack={() => dismissAll()}
                icRight={icShoppingTab}
                icRightContainerStyle={styles.btnShoppingCart}
                icRightStyle={[styles.icShoppingTab]}
                onPressRight={onPressSearch}
                amount={total.HAS_UNIT_PRICE}
            />
            <ScrollView
                style={styles.body}
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainerStyle}
                onMomentumScrollBegin={onMomentumScrollBegin}
                // onMomentumScrollEnd={handleOnScroll}
                onScroll={handleOnScroll}
                scrollEventThrottle={500}
            >
                <View style={styles.information}>
                    {/* <ColorSelectionMenu multiSelect={false} data={data} /> */}
                    <ProductImagesCarousel
                        width={WidthScreen}
                        height={PAGE_HEIGHT}
                        enableProgress={true}
                        data={
                            images && images.length > 0 ? images : noImageData
                        }
                        renderItem={renderImages}
                        style={styles.carousel}
                    />
                    <View style={{height: 8}}></View>

                    {!!CompSubPost && (
                        <View style={{marginTop: 16}}>
                            <CompSubPost
                                title={name}
                                listSubPosts={postSubPosts}
                                setIdSubPost={setIdSubPost}
                                idSubPost={idSubPost}
                            />
                        </View>
                    )}
                    <View style={{height: 8}}></View>
                    {/* <Text style={styles.txtDentalDisposable}> // remove this field
                        {category?.name}
                    </Text> */}
                    <Text style={styles.txtNameProduct}>{name}</Text>
                    {!!CompPostType && (
                        <CompPostType>{postType?.code}</CompPostType>
                    )}
                    {postType?.code !== PostTypeCode.GROUP && (
                        <>
                            {postGift ? (
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'flex-start',
                                        gap: 12,
                                    }}
                                >
                                    <Text style={styles.txtPrice}>
                                        {/* {promotionAmount
                                            ? formatCurrency(promotionAmount)
                                            : formatCurrency(amountDisplay)} */}
                                        {productType?.code ===
                                        ProductTypeCode.HAS_UNIT_PRICE
                                            ? postGift.totalUnitPricePromotion
                                                ? formatCurrency(
                                                      postGift.totalUnitPricePromotion,
                                                  )
                                                : formatCurrency(0)
                                            : t('product.reportPice')}
                                    </Text>
                                    <Text
                                        style={[
                                            {
                                                fontSize: 14,
                                                lineHeight: 18,
                                                fontWeight: '500',
                                                textDecorationLine:
                                                    'line-through',
                                                color: Colors.text2,
                                                marginTop: 24,
                                            },
                                            {flexGrow: 1},
                                        ]}
                                    >
                                        {/* {promotionAmount
                                            ? formatCurrency(promotionAmount)
                                            : formatCurrency(amountDisplay)} */}
                                        {productType?.code ===
                                        ProductTypeCode.HAS_UNIT_PRICE
                                            ? promotionAmount
                                                ? formatCurrency(
                                                      promotionAmount,
                                                  )
                                                : formatCurrency(amountDisplay)
                                            : t('product.reportPice')}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.txtPrice,
                                            {
                                                backgroundColor: '#FCDCC4',
                                                borderRadius: 8,
                                                fontSize: 14,
                                                fontWeight: '500',
                                                paddingHorizontal: 12,
                                                overflow: 'hidden',
                                            },
                                        ]}
                                    >
                                        {/* {promotionAmount
                                            ? formatCurrency(promotionAmount)
                                            : formatCurrency(amountDisplay)} */}
                                        {productType?.code ===
                                        ProductTypeCode.HAS_UNIT_PRICE
                                            ? postGift.maxDiscount
                                                ? `-${postGift.maxDiscount}%`
                                                : '0%'
                                            : t('product.reportPice')}
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.txtPrice}>
                                    {/* {promotionAmount
                                            ? formatCurrency(promotionAmount)
                                            : formatCurrency(amountDisplay)} */}
                                    {productType?.code ===
                                    ProductTypeCode.HAS_UNIT_PRICE
                                        ? promotionAmount
                                            ? formatCurrency(promotionAmount)
                                            : formatCurrency(amountDisplay)
                                        : t('product.reportPice')}
                                </Text>
                            )}
                            {productType?.code ===
                                ProductTypeCode.HAS_UNIT_PRICE && (
                                <Text style={styles.txtVat}>
                                    Đã bao gồm thuế VAT
                                </Text>
                            )}
                        </>
                    )}

                    {/* <RowAfterCard
                        title=""
                        value={'Đang cập nhật'}
                        icon={ic_viewer}
                        // customValueStyle={styles.customValue}
                    />
                    <RowAfterCard
                        customStyle={styles.rowAfterCard}
                        title="Delivery:"
                        value={'Đang cập nhật'}
                        icon={ic_calendar}
                    />
                    <RowAfterCard
                        customStyle={styles.rowAfterCard}
                        title="Shipping:"
                        value={'Đang cập nhật'}
                        icon={ic_delivery}
                    /> */}

                    <ProductSummaryCard
                        titleCard={t('informationProducts')}
                        title1={t('productCode')}
                        value1={
                            detailInfo?.productDetail?.code ??
                            t('product.infoUpdating')
                        }
                        title2={t('material')}
                        value2={t('product.infoUpdating')}
                        title3={t('product.manufacturer')}
                        value3={
                            detailInfo?.manufacturer?.name ??
                            t('product.infoUpdating')
                        }
                        title4="Xuất xứ"
                        value4={t('product.infoUpdating')}
                    />
                    <ProductDescriptionCard
                        titleCard={t('productDescription')}
                        content={description}
                        onCollapse={onCollapse}
                    />
                </View>
                <View style={styles.border} />
                <View style={styles.listBundledItem}>
                    {/* <ListBundledItem ref={refBundle} listBundle={listBundle} /> */}
                    <ListBundledItem ref={refBundle} listBundle={[]} />
                </View>
                <Text style={styles.txtProductSame}>Sản phẩm liên quan</Text>
                <FlatList
                    data={listProduct}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                    numColumns={2}
                    scrollEnabled={false}
                    onEndReached={onEndReached}
                    onMomentumScrollBegin={onMomentumScrollBegin}
                    onEndReachedThreshold={0.5}
                />
            </ScrollView>
            <ModalAddCart
                isOpen={isOpen}
                onClose={onClose}
                params={paramsCart}
                productItem={productItem}
                isBuyNow={isBuyNow}
                navigator={navigator}
            />
            <View
                style={[
                    styles.addToCart,
                    {paddingBottom: safeAreaInsets.bottom},
                ]}
            >
                <BaseTouchable
                    style={styles.left}
                    onPress={() => onPressConfirm(false)}
                >
                    <Text style={styles.txtAddCart}>Thêm vào giỏ hàng</Text>
                </BaseTouchable>
                <BaseTouchable
                    style={styles.right}
                    onPress={() => onPressConfirm(true)}
                >
                    <Text style={styles.txtAddCart}>Mua ngay</Text>
                </BaseTouchable>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
    },
    txtDentalDisposable: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 16,
    },
    txtNameProduct: {
        fontSize: 24,
        lineHeight: 36,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 4,
    },
    txtPrice: {
        fontSize: 22,
        lineHeight: 33,
        fontWeight: '600',
        color: Colors.orange,
        marginTop: 17,
    },
    txtVat: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 4,
    },
    rowAfterCard: {
        marginTop: 16,
    },
    customValue: {
        color: Colors.text3,
    },
    txtProductSame: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 24,
        marginLeft: 12,
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
        marginTop: 16,
    },
    information: {
        paddingHorizontal: 12,
    },
    border: {
        height: 1,
        backgroundColor: Colors.backgroundColor2,
        width: '100%',
        marginTop: 24,
    },
    buttonBottom: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 50,
        alignSelf: 'center',
    },
    txtAddCart: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
        color: Colors.white,
    },
    btnAddToCart: {
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 100,
        backgroundColor: Colors.orange,
    },
    btnShoppingCart: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 40,
    },
    cartNumber: {
        paddingHorizontal: 10,
        borderRadius: 20,
        backgroundColor: Colors.orange,
        alignSelf: 'flex-start',
        position: 'absolute',
        right: 0,
        top: 0,
    },
    txtCartNumber: {
        fontSize: 10,
        lineHeight: 15,
        fontWeight: '500',
        color: Colors.white,
    },
    listBundledItem: {
        paddingHorizontal: 12,
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    imageBanner: {
        width: WidthScreen - 24.0,
        height: PAGE_HEIGHT,
        borderRadius: 10,
        backgroundColor: 'white',
        overflow: 'hidden',
    },
    carousel: {
        marginVertical: 16,
        width: WidthScreen - 24.0,
        height: PAGE_HEIGHT,
        backgroundColor: 'white',
        borderRadius: 10,
        overflow: 'hidden',
    },
    addToCart: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
        bottom: 0,
    },
    left: {
        flex: 1,
        backgroundColor: Colors.green2,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: Spacing[2],
    },
    right: {
        flex: 1,
        backgroundColor: Colors.orange,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: Spacing[2],
    },
    txtAddCardSample: {
        fontSize: 10,
        fontWeight: '400',
        lineHeight: 15,
        marginTop: 4,
        color: Colors.white,
    },
    icShoppingTab: {
        tintColor: Colors.gray5,
    },
})

export default memo(ProductDetail)
