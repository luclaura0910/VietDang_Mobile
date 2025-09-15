import {Colors, Sizes, Spacing, formatCurrency, startFeature} from '@/common'
import {BaseImage, Line} from '@/components'
import {ProductRealm, useTranslation} from '@/core'
import {FlashList, ListRenderItem} from '@shopify/flash-list'
import {Button, HStack, Text, View} from 'native-base'
import React, {memo, useCallback} from 'react'
import {Dimensions, StyleSheet, TouchableOpacity} from 'react-native'
import {useCategorySection} from '../hooks/useCategorySection'

const PAGE_WIDTH = Dimensions.get('window').width
const CATEGORY_WIDTH = PAGE_WIDTH / 3
const IMAGE_WIDTH = (CATEGORY_WIDTH * 80) / 100

const CategorySection = () => {
    const {listCategory} = useCategorySection()

    const keyExtractor = useCallback((_, index) => `category_${index}`, [])

    const renderCategory = ({item}) => {
        const {data, displayGroupId, name} = item
        if (!data?.length) return null
        return (
            <SectionItem
                name={name}
                displayGroupId={displayGroupId}
                data={data}
            />
        )
    }

    const renderSeparator = () => (
        <Line backgroundColor={Colors.trueGray[100]} height={Sizes[2]} />
    )

    return (
        <View style={styles.minHeight}>
            <FlashList
                data={listCategory}
                renderItem={renderCategory}
                keyExtractor={keyExtractor}
                ItemSeparatorComponent={renderSeparator}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={50}
            />
        </View>
    )
}

const SectionItem = memo<any>(({name, displayGroupId, data}) => {
    const {t} = useTranslation()

    const onPressShowAll = () => {
        startFeature({
            feature: 'Product',
            params: {
                title: name,
                screen: 'ListProduct',
                displayGroupId,
            },
        })
    }

    const onPressProduct = (itemId) => {
        const find = data.find?.((item) => item.id === itemId)
        startFeature({
            feature: 'Product',
            params: {
                screen: 'ProductDetail',
                productItem: find,
            },
        })
    }

    const keyExtractorItem = useCallback(
        (_, index) => `category_item_${index}`,
        [],
    )

    const renderItem: ListRenderItem<ProductRealm> = ({item}) => {
        return (
            <ProductItem
                id={item.id}
                unitPrice={item.totalUnitPrice}
                icon={item.avatarImage?.url}
                name={item.name}
                onPressProduct={onPressProduct}
            />
        )
    }

    return (
        <>
            <HStack style={styles.header}>
                <Text bold>{name}</Text>
                <Button variant={'ghost'} padding={0} onPress={onPressShowAll}>
                    <Text italic color={Colors.gray[400]}>
                        {`${t('home.seeMore')} >`}
                    </Text>
                </Button>
            </HStack>
            <View style={styles.minHeight}>
                <FlashList
                    data={data}
                    bounces={false}
                    renderItem={renderItem}
                    keyExtractor={keyExtractorItem}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    estimatedItemSize={100}
                />
            </View>
        </>
    )
})

const ProductItem = memo<any>(({icon, unitPrice, name, onPressProduct, id}) => {
    const {t} = useTranslation()

    const onPress = () => {
        onPressProduct?.(id)
    }

    return (
        <TouchableOpacity onPress={onPress} style={styles.viewItem}>
            <BaseImage style={styles.imageCategory} source={icon} />
            <Text style={styles.textTitle} numberOfLines={2}>
                {name}
            </Text>
            <Text
                marginTop={'auto'}
                bold={!unitPrice}
                color={unitPrice ? 'red.600' : 'blue.600'}
            >
                {unitPrice
                    ? formatCurrency(unitPrice)
                    : t('product.reportPice')}
            </Text>
        </TouchableOpacity>
    )
})

export default memo(CategorySection)

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: Spacing[2],
    },
    imageCategory: {
        width: IMAGE_WIDTH,
        height: IMAGE_WIDTH,
        alignSelf: 'center',
    },
    textTitle: {
        marginVertical: 2,
        fontSize: 14,
    },
    viewItem: {
        overflow: 'hidden',
        alignItems: 'flex-start',
        marginHorizontal: Spacing[1],
        padding: Spacing[2],
        width: CATEGORY_WIDTH,
        minHeight: 200,
    },
    minHeight: {minHeight: 150},
})
