import {icArrowLeft} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {useState} from 'react'
import {StyleSheet, View, FlatList, Text} from 'react-native'
import {Colors, startFeature} from '@/common'
import SearchProductItemCard from './SearchProductItemCard'
import ModalAddCart from '@/screens/product/components/ModalAddCart'
import {useDisclose} from 'native-base'
import SimilarItemCard from './SimilarItemCard'

interface IPropsPromotionSearchSection {
    onPressViewAll?: () => void
    productsPromotion?: any // cant find interface of product
    onCloseParent?: () => void
}

const PromotionSearchSection = ({
    onPressViewAll,
    productsPromotion = [],
    onCloseParent
}: IPropsPromotionSearchSection) => {
    const {isOpen, onOpen, onClose} = useDisclose()
    const [paramsCart, setParamCart] = useState(null)

    const [productItem, setProductItem] = useState<any>()

    function handleRenderItem({item}: any) {
        const gotoProductScreen = ({
            nameScreen = 'ProductDetail',
            title,
            productItem,
            displayGroupId,
            ...props
        }: any) => {
            onCloseParent?.()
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
        return (
            <View style={{display: 'flex'}}>
                <SimilarItemCard
                    item={item}
                    customStyle={{flex: 1}}
                    // onPressAddToCart={() => {
                    //     onPressAddToCart(item)
                    // }}
                    onPress={() => {
                        gotoProductScreen({
                            productItem: item,
                        })
                    }}
                    onOpen={onOpen}
                    setProductItem={setProductItem}
                    setParamCart={setParamCart}
                />
                {/* <SearchProductItemCard
                    imageProduct={avatarImage}
                    title={name}
                    price={unitPrice}
                    promotionPrice={postGift?.unitPricePromotion}
                    onPressAddToCart={() => handleOnPressAddToCart(item)}
                /> */}
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <BaseTouchable
                customStyle={styles.titleSection}
                onPress={onPressViewAll}
            >
                <Text style={styles.textPromo}>Đang có khuyến mãi</Text>
                <BaseIcon size={24} source={icArrowLeft} />
            </BaseTouchable>
            <View style={styles.body}>
                <FlatList
                    data={productsPromotion}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                />
                <ModalAddCart
                    isOpen={isOpen}
                    onClose={onClose}
                    params={paramsCart}
                    productItem={productItem}
                />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 16,
        paddingBottom: 16,
    },
    textPromo: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text3,
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    body: {
        marginTop: 10,
        paddingBottom: 10,
        // backgroundColor: 'red'
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
    },
})
export default PromotionSearchSection
