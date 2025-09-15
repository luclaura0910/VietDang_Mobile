import {
    Spacing,
    WidthScreen,
    DATE_FORMAT,
    getImageSource,
    startFeature,
} from '@/common'
import {useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {format} from 'date-fns'
import {Button, ScrollView, Text} from 'native-base'
import React, {FC, memo, useEffect, useMemo, useState} from 'react'
import {StyleSheet} from 'react-native'
import FastImage from 'react-native-fast-image'
import {getDetailPano} from './helpers'
import {HTMLView} from '@/components'

const {normal} = DATE_FORMAT

const ICON_WIDTH = (WidthScreen * 50) / 100

const PromotionDetail: FC<INavigatorProps> = ({navigator, params}) => {
    const [data, setData] = useState<any>({})
    const {name, promotionCampaign, image, description} = data || {}

    const {t} = useTranslation()

    useEffect(() => {
        navigator?.setOptions({title: name})
    }, [name])

    useEffect(() => {
        getDetailPano(params.id).then((detail) => setData(detail))
    }, [])

    const textDuration = useMemo(() => {
        const {startDate, expirationDate} = promotionCampaign || {}
        if (!startDate || !expirationDate) return
        return t('promotion.duration')
            .replace('{startDate}', format(new Date(startDate), normal))
            .replace('{endDate}', format(new Date(expirationDate), normal))
    }, [promotionCampaign])

    const onPressViewDetail = () => {
        startFeature({
            feature: 'Product',
            params: {
                title: t('product'),
                isOnlyPromotion: true,
                promotionCampaignId: promotionCampaign?.id,
            },
        })
    }

    return (
        <ScrollView>
            <Button marginBottom={Spacing[1]} onPress={onPressViewDetail}>
                {t('promotion.buttonViewDetail')}
            </Button>
            <Text style={{marginBottom: Spacing[1]}}>{textDuration}</Text>
            <FastImage
                source={getImageSource(image?.url)}
                style={styles.icon}
            />
            {!!description && <HTMLView source={{html: description}} />}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    icon: {
        width: ICON_WIDTH,
        height: ICON_WIDTH,
        marginBottom: Spacing[1],
        alignSelf: 'center',
    },
})

export default memo(PromotionDetail)
