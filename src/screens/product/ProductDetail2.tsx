import {imgReportPrice} from '@/assets'
import {
    Colors,
    Sizes,
    Spacing,
    WidthScreen,
    getImageSource,
    showPopup,
} from '@/common'
import {CarouselWithPage, IconVector, HTMLView} from '@/components'
import {NavigationBar, ProductTypeCode, useTranslation} from '@/core'
import {isEmpty} from 'lodash'
import {Button, ScrollView, Text, View} from 'native-base'
import React, {FC, useCallback, useEffect, useMemo} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import ProductConfirm from './ProductConfirm'
import CommitmentForm from './components/CommitmentForm'
import DetailAmount from './components/DetailAmount'
import InfoDetail from './components/InfoDetail'
import ListActivePromotions from './components/ListActivePromotions'
import ListBundledItem from './components/ListBundledItem'
import RightHeaderDetail from './components/RightHeaderDetail'
import {Post_Type_Config} from './components/TextPostType'
import {PAGE_HEIGHT, SUB_POST_CONFIG} from './constants'
import {useProductDetail} from './hooks'
import {ProductDetailProps} from './types'

const ProductDetail: FC<ProductDetailProps> = ({navigator, params = {}}) => {
    const {productItem, displayGroupId} = params
    const {
        images,
        postType,
        detailInfo,
        name,
        productType,
        postSubPosts,
        amountDisplay,
        description,
        setIdSubPost,
        idSubPost,
        listBundle,
        refBundle,
        promotionAmount,
        percentPromotion,
        activePromotions,
        maxQuantity,
        unitPricePromotions,
        unitPrice,
        gotoCart,
        getItemCompact,
        totalUnitPrice,
        displayGroups,
        isOnlyS1,
    } = useProductDetail(productItem)

    const {t} = useTranslation()

    useEffect(() => {
        navigator.setOptions({
            headerRight,
            title: '',
            headerTransparent: true,
            headerBackground: (headerProps) => (
                <NavigationBar
                    colors={['transparent', 'transparent']}
                    {...headerProps}
                />
            ),
        })
    }, [])

    const headerRight = () => <RightHeaderDetail onPressCart={gotoCart} />

    const {CompPostType, CompSubPost} = useMemo(
        () => ({
            CompPostType: Post_Type_Config[postType?.code || ''],
            CompSubPost: SUB_POST_CONFIG[postType?.code || ''],
        }),
        [postType],
    )

    const onPressConfirm = () => {
        navigator?.push?.({
            screen: ProductConfirm,
            options: {title: t('confirm')},
            params: {
                cartItem: getItemCompact(),
                unitPrice: amountDisplay,
                activePromotions,
                name,
                isOnlyS1,
                maxQuantity,
                totalUnitPrice,
                image: images[0],
                postType: postType?.code,
                displayGroupId: displayGroupId || displayGroups[0]?.id,
            },
        })
    }

    const onPressReportPrice = () => {
        showPopup({
            propsContent: {style: styles.viewReportPrice},
            renderContent: () => {
                return (
                    <FastImage
                        source={imgReportPrice}
                        resizeMode={'contain'}
                        style={styles.imageReportPrice}
                    />
                )
            },
        })
    }

    const renderImages = useCallback((item) => {
        return (
            <FastImage
                source={getImageSource(item?.item?.url)}
                style={styles.imageBanner}
            />
        )
    }, [])

    return (
        <View style={styles.flex1}>
            <ScrollView style={styles.scrollView} bounces={false}>
                <CarouselWithPage
                    width={WidthScreen}
                    height={PAGE_HEIGHT}
                    data={images}
                    renderItem={renderImages}
                />
                {!!CompPostType && (
                    <CompPostType>{postType?.code}</CompPostType>
                )}
                <Text style={styles.title} fontSize={'2xl'}>
                    {name}
                </Text>
                {productType?.code === ProductTypeCode.HAS_UNIT_PRICE ? (
                    <DetailAmount
                        amount={amountDisplay}
                        promotionAmount={promotionAmount}
                        percentPromotion={percentPromotion}
                    />
                ) : (
                    <Button
                        style={styles.marginVertical}
                        onPress={onPressReportPrice}
                        colorScheme={'blue'}
                    >
                        <Text style={styles.textButton}>
                            {t('product.requestReportPrice')}
                        </Text>
                    </Button>
                )}
                <ListActivePromotions
                    unitPrice={unitPrice}
                    unitPricePromotions={unitPricePromotions}
                    listPromotions={activePromotions}
                    productItem={productItem}
                />
                {!!CompSubPost && (
                    <CompSubPost
                        title={name}
                        listSubPosts={postSubPosts}
                        setIdSubPost={setIdSubPost}
                        idSubPost={idSubPost}
                    />
                )}
                {!isEmpty(detailInfo) && <InfoDetail detailInfo={detailInfo} />}
                <CommitmentForm />
                <ListBundledItem ref={refBundle} listBundle={listBundle} />
                {!!description && <HTMLView source={{html: description}} />}
            </ScrollView>
            <View style={styles.viewBottom}>
                <TouchableOpacity
                    onPress={onPressConfirm}
                    style={styles.buttonBuyNow}
                >
                    <IconVector
                        name="cart-plus"
                        size={Sizes[10]}
                        color={Colors.white}
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
        marginTop: Spacing[16],
        backgroundColor: Colors.trueGray[100],
    },
    scrollView: {
        flex: 0.9,
        paddingHorizontal: Spacing[5],
    },
    imageBanner: {
        width: WidthScreen - Spacing[5] * 2,
        height: PAGE_HEIGHT,
    },
    title: {
        fontWeight: 'bold',
    },
    textButton: {
        fontWeight: 'bold',
        color: Colors.white,
    },
    viewBottom: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.trueGray[100],
        flex: 0.1,
    },
    buttonBuyNow: {
        flex: 1,
        paddingVertical: Spacing[2],
        alignItems: 'center',
        backgroundColor: Colors.primary[600],
    },
    marginVertical: {
        marginVertical: Spacing[2],
    },
    imageReportPrice: {
        width: WidthScreen,
        height: WidthScreen,
        alignSelf: 'center',
    },
    viewReportPrice: {
        width: WidthScreen,
        height: WidthScreen,
    },
})

export default ProductDetail
