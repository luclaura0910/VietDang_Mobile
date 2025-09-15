import {
    Colors,
    FontSizes,
    Radius,
    Shadows,
    Spacing,
    formatCurrency,
    getImageSource,
} from '@/common'
import {FlashList} from '@shopify/flash-list'
import {HStack, Text} from 'native-base'
import React, {memo, useMemo} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import DescriptionItem from './DescriptionItem'
import {PostTypeCode, useTranslation} from '@/core'
import {ExpandItem} from '@/components'

const CONFIG_VIEW_LEFT = {
    [PostTypeCode.GROUP]: {color: Colors.green[600]},
    [PostTypeCode.COMBO]: {color: Colors.blue[400]},
}

const DetailItem = ({detailItem, isQuotation}: any) => {
    const {t} = useTranslation()

    const {
        postType = {},
        postAvatarImage = {},
        name = '',
        quotePrice = 0,
        unitPrice = 0,
        quantityPriceQuote = 0,
        postQuantity = 0,
        subCartItems = [],
    } = detailItem || {}

    const totalText = useMemo(() => {
        return isQuotation
            ? t('managerSetting.waitPrice')
            : formatCurrency(unitPrice)
    }, [isQuotation])

    const {strikeThrough, isShowQuote} = useMemo(() => {
        const isShowQuote = !isQuotation
        const strikeThrough = {strikeThrough: isShowQuote}
        return {isShowQuote, strikeThrough}
    }, [isQuotation])

    const renderHeader = (item) => () => {
        return (
            <HStack style={styles.headerViewItem}>
                <Text numberOfLines={2} style={styles.flex1}>
                    {item?.name}
                </Text>
                <HStack style={styles.viewContentHeaderItem}>
                    <View style={styles.viewHeaderQuantity}>
                        {!!isShowQuote && (
                            <Text>{`x${item.quantityPriceQuote || 0}`}</Text>
                        )}
                        <Text {...strikeThrough}>{`x${
                            item.postQuantity || 0
                        }`}</Text>
                    </View>
                    <View style={styles.viewHeaderAmount}>
                        {!!isShowQuote && (
                            <Text>{formatCurrency(item.quotePrice)}</Text>
                        )}

                        <Text {...strikeThrough}>
                            {formatCurrency(item.unitPrice)}
                        </Text>
                    </View>
                </HStack>
            </HStack>
        )
    }

    const renderItem = ({item, index}) => {
        const backgroundColor = index % 2 ? Colors.white : Colors.trueGray[200]
        const isShowDescription = item?.postType?.code === PostTypeCode.SINGLE
        return (
            <ExpandItem
                containerStyle={[styles.border0, {backgroundColor}]}
                renderHeader={renderHeader(item)}
            >
                {!!isShowDescription && <DescriptionItem item={item} />}
                {!!item?.subCartItems?.length && (
                    <View style={styles.minHeight}>
                        <FlashList
                            data={item?.subCartItems}
                            renderItem={renderItem}
                            estimatedItemSize={50}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                )}
            </ExpandItem>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.containerHeader}>
                {!!CONFIG_VIEW_LEFT[postType?.code || ''] && (
                    <View
                        style={[
                            styles.viewLeft,
                            {
                                backgroundColor:
                                    CONFIG_VIEW_LEFT[postType?.code || '']
                                        .color,
                            },
                        ]}
                    >
                        <Text numberOfLines={1} style={styles.textLeft}>
                            {postType?.code}
                        </Text>
                    </View>
                )}
                <HStack style={styles.contentHeader}>
                    <FastImage
                        source={getImageSource(postAvatarImage?.url)}
                        style={styles.icon}
                    />
                    <View style={styles.viewContentHeader}>
                        <Text numberOfLines={2} style={styles.title}>
                            {name}
                        </Text>
                        <HStack style={styles.viewQuantity}>
                            <View style={styles.viewHeaderAmount}>
                                {!!isShowQuote && (
                                    <Text>{formatCurrency(quotePrice)}</Text>
                                )}
                                {!!isShowQuote && (
                                    <Text {...strikeThrough}>{totalText}</Text>
                                )}
                            </View>
                            <View style={styles.viewHeaderQuantity}>
                                {!!isShowQuote && (
                                    <Text>{`x${quantityPriceQuote || 0}`}</Text>
                                )}
                                {!!isShowQuote && (
                                    <Text {...strikeThrough}>{`x${
                                        postQuantity || 0
                                    }`}</Text>
                                )}
                            </View>
                        </HStack>
                    </View>
                </HStack>
            </View>
            {!!subCartItems?.length && (
                <View style={styles.minHeight}>
                    <FlashList
                        data={subCartItems}
                        renderItem={renderItem}
                        estimatedItemSize={50}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            )}
        </View>
    )
}

export default memo<any>(DetailItem)

const styles = StyleSheet.create({
    minHeight: {minHeight: 20},
    border0: {borderWidth: 0},
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        borderRadius: Radius.md,
        marginVertical: Spacing[2],
    },
    flex1: {
        flex: 1,
    },
    headerViewItem: {
        flex: 1,
        justifyContent: 'space-between',
    },
    viewHeaderQuantity: {
        flex: 0.2,
        marginHorizontal: Spacing[1],
        marginRight: Spacing[4],
    },
    viewHeaderAmount: {
        flex: 0.8,
    },
    viewContentHeaderItem: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    icon: {
        width: 50,
        height: 50,
    },
    title: {
        flex: 1,
        fontWeight: 'bold',
    },
    viewQuantity: {
        justifyContent: 'space-between',
    },
    viewContentHeader: {
        flex: 1,
        marginHorizontal: Spacing[2],
    },
    containerHeader: {
        borderRadius: Radius.md,
        flexDirection: 'row',
        flex: 1,
        overflow: 'hidden',
        ...Shadows[2],
    },
    contentHeader: {
        flex: 1,
        margin: Spacing[2],
    },
    viewLeft: {
        width: '8%',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: Radius.md,
        borderBottomLeftRadius: Radius.md,
    },
    textLeft: {
        fontSize: FontSizes.sm,
        fontWeight: 'bold',
        position: 'absolute',
        textAlign: 'center',
        width: 100,
        color: Colors.white,
        textTransform: 'uppercase',
        transform: [{rotate: '-90deg'}],
    },
})
