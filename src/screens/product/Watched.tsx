import {imgTrash} from '@/assets'
import {Colors, Spacing, showPopup} from '@/common'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {isEmpty} from 'lodash'
import {Button} from 'native-base'
import React, {FC, memo, useCallback, useEffect} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import ListProductItem from './components/ListProductItem'
import {useWatched} from './hooks'
import ProductDetail from './ProductDetail'
import {IconVector} from '@/components'
import {useTranslation} from '@/core'

const Watched: FC<INavigatorProps> = ({navigator}) => {
    const {listWatched, clearWatched} = useWatched()

    const {t} = useTranslation()

    useEffect(() => {
        navigator?.setOptions({
            title: t('home.watched'),
            headerRight: () => (
                <IconVector
                    name="delete"
                    type="AntDesign"
                    size={24}
                    color={Colors.primary[600]}
                    style={styles.marginRight24}
                    onPress={onPressClear}
                />
            ),
        })
    }, [])

    const onPressClear = useCallback(() => {
        showPopup({
            renderContent: ({onClosePopup}) => (
                <AlertPopup
                    onClosePopup={onClosePopup}
                    onPressClear={clearWatched}
                />
            ),
        })
    }, [])

    const onPressGoToDetail = useCallback(
        (item) => {
            const find = listWatched.find((item) => item?.id === item.id)
            if (isEmpty(find)) return
            navigator?.push?.({
                screen: ProductDetail,
                params: {productItem: item},
            })
        },
        [listWatched],
    )

    const keyExtractor = useCallback((_, index) => `product_${index}`, [])

    const renderItem = ({item}) => {
        return (
            <ListProductItem
                id={item.id}
                namePost={item.name}
                country={item.country?.name}
                manufacturer={item.manufacturer?.name}
                expirationDate={item.expirationDate}
                postType={item.postType?.code}
                productType={item.productType?.code}
                unitPrice={item.unitPrice}
                minUnitPrice={item.minUnitPrice}
                maxUnitPrice={item.maxUnitPrice}
                totalUnitPrice={item.totalUnitPrice}
                image={item.avatarImage?.url}
                maxDiscount={item.postGift?.maxDiscount}
                unitPricePromotion={item.postGift?.unitPricePromotion}
                onPressGoToDetail={onPressGoToDetail}
            />
        )
    }

    return (
        <View style={styles.container}>
            <FlashList
                contentContainerStyle={styles.contentStyle}
                data={listWatched}
                keyboardDismissMode={'on-drag'}
                numColumns={2}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                estimatedItemSize={100}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    marginRight24: {marginRight: 24},
    image: {width: 150, height: 150, alignSelf: 'center'},
    contentStyle: {
        paddingTop: Spacing[2],
        paddingBottom: Spacing[10],
        backgroundColor: Colors.gray[100],
    },
})

const AlertPopup = ({onClosePopup, onPressClear}) => {
    const {t} = useTranslation()

    const onPressClearAll = () => {
        onPressClear?.()
        onClosePopup?.()
    }

    return (
        <>
            <FastImage source={imgTrash} style={styles.image} />
            <Button
                onPress={onClosePopup}
                colorScheme={'blue'}
                style={{marginVertical: Spacing[2]}}
            >
                {t('back')}
            </Button>
            <Button onPress={onPressClearAll} variant={'ghost'}>
                {t('clearData')}
            </Button>
        </>
    )
}

export default memo<any>(Watched)
