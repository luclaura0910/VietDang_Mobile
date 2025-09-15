import {
    Colors,
    FontSizes,
    Radius,
    Sizes,
    Spacing,
    WidthScreen,
    getImageSource,
} from '@/common'
import {Line} from '@/components'
import {CategoryRealm, useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {Text, View} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import {getDisplayGroup} from '../home/helper'
import ListProduct from './ListProduct'

const CATEGORY_WIDTH = WidthScreen / 3
const IMAGE_WIDTH = (CATEGORY_WIDTH * 80) / 100

const CategoryScreen: FC<INavigatorProps> = ({navigator}) => {
    const [{listMain, listNonMain}, setListCategory] = useState({
        listMain: [],
        listNonMain: [],
    })

    const {t} = useTranslation()

    const keyExtractor = useCallback((_, index) => `Category_${index}`, [])

    const keyIndustryExtractor = useCallback(
        (_, index) => `Industry_${index}`,
        [],
    )

    useEffect(() => {
        getDisplayGroup((data) =>
            setListCategory({
                listMain: data?.filter?.((item) => item.isMain),
                listNonMain: data?.filter?.((item) => !item.isMain),
            }),
        )
    }, [])

    const onPressCategory = (item: CategoryRealm) => () => {
        navigator?.push?.({
            screen: ListProduct,
            params: {title: item.name, displayGroupId: item.id},
        })
    }

    const renderItem = ({item}) => {
        return (
            <TouchableOpacity
                onPress={onPressCategory(item)}
                style={styles.viewItem}
            >
                <FastImage
                    style={styles.imageCategory}
                    source={getImageSource(item.avatarImage?.url)}
                />
                <Text
                    style={styles.textTitle}
                    numberOfLines={2}
                    textAlign={'center'}
                >
                    {item.name}
                </Text>
            </TouchableOpacity>
        )
    }

    const renderIndustry = () => (
        <>
            <Text bold fontSize={FontSizes['2xl']} marginLeft={Spacing[1]}>
                {t('product.categoryProduct')}
            </Text>
            <View style={styles.minHeightList}>
                <FlashList
                    contentContainerStyle={styles.contentStyle}
                    data={listNonMain}
                    renderItem={renderItem}
                    keyExtractor={keyIndustryExtractor}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    estimatedItemSize={50}
                />
            </View>
            <Line.Horizontal
                height={Sizes[5]}
                backgroundColor={Colors.gray[200]}
            />
        </>
    )

    return (
        <View style={styles.container}>
            <FlashList
                contentContainerStyle={styles.contentStyle}
                data={listMain}
                renderItem={renderItem}
                ListHeaderComponent={renderIndustry}
                keyExtractor={keyExtractor}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={200}
            />
        </View>
    )
}

export default memo(CategoryScreen)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    minHeightList: {
        minHeight: 100,
    },
    contentStyle: {
        paddingBottom: Spacing[10],
    },
    imageCategory: {
        width: IMAGE_WIDTH,
        height: IMAGE_WIDTH,
        alignSelf: 'center',
    },
    textTitle: {
        marginHorizontal: -Spacing[3],
        marginTop: Spacing[5],
        marginBottom: -Spacing[3],
        paddingVertical: Spacing[2],
        fontSize: FontSizes.md,
    },
    viewItem: {
        width: WidthScreen / 2 - Spacing[3] * 2,
        overflow: 'hidden',
        backgroundColor: Colors.gray[200],
        margin: Spacing[3],
        padding: Spacing[3],
        borderRadius: Radius['2xl'],
    },
})
