import {
    Colors,
    Radius,
    Spacing,
    WidthScreen,
    getImageSource,
    startFeature,
} from '@/common'
import {CarouselAlignLeft, Line} from '@/components'
import {useTranslation} from '@/core'
import {Text, View} from 'native-base'
import React, {memo, useEffect, useState} from 'react'
import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import {TYPE_PROMOTION, getPromotionPano} from '../helper'

const ITEM_WIDTH = WidthScreen / 2.5 + Spacing[2]
const ITEM_HEIGHT = ITEM_WIDTH * 0.8

const PromotionSection = () => {
    const [listPano, setListPano] = useState<any>([])

    const {t} = useTranslation()

    useEffect(() => {
        getPromotionPano().then((listPano) => setListPano(listPano))
    }, [])

    const renderItem = ({item}) => {
        return <ItemPano pano={item} />
    }

    if (!listPano?.length) return null

    return (
        <View style={{marginVertical: Spacing[2]}}>
            <Text bold fontSize={'md'}>
                {t('home.promotion')}
            </Text>
            <CarouselAlignLeft
                width={ITEM_WIDTH}
                height={ITEM_HEIGHT}
                vertical={false}
                data={listPano}
                renderItem={renderItem}
            />
            <Line.Horizontal height={10} backgroundColor={Colors.gray[100]} />
        </View>
    )
}

const ItemPano = memo(({pano}: any) => {
    const onPress = () => {
        const {type, linkUrl, id} = pano || {}

        if (type === TYPE_PROMOTION.LINK) {
            Linking.canOpenURL(linkUrl)
                .then(() => Linking.openURL(linkUrl))
                .catch(() => {})
        } else startFeature({feature: 'Promotion', params: {id}})
    }

    return (
        <TouchableOpacity onPress={onPress}>
            <FastImage
                source={getImageSource(pano?.image?.url)}
                style={styles.imagePromotion}
            />
        </TouchableOpacity>
    )
})

export default memo(PromotionSection)

const styles = StyleSheet.create({
    imagePromotion: {
        width: ITEM_WIDTH - Spacing[2],
        height: ITEM_HEIGHT * 0.9,
        marginHorizontal: 2,
        borderRadius: Radius.md,
        marginVertical: Spacing[2],
    },
})
