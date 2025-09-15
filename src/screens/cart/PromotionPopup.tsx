import {INavigatorProps} from '@/types'
import {groupBy} from 'lodash'
import React, {FC, memo, useCallback, useMemo, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {
    FlatList,
    SectionList,
    StyleSheet,
    Text,
    View,
    ViewToken,
} from 'react-native'
import Animated, {useAnimatedScrollHandler} from 'react-native-reanimated'

const SectionAnimated = Animated.createAnimatedComponent(SectionList)

interface Props {}

const PromotionPopupTemp: FC<INavigatorProps> = ({params}) => {
    const {activePromotions} = params || {}

    const promotionData = useMemo(
        () => groupBy(activePromotions, 'promotionType.code'),
        [],
    )

    const listPromotion = useMemo(() => {
        return Object.keys(promotionData).map((key) => {
            return {
                key,
                title: promotionData[key][0].promotionType.name,
                data: promotionData[key],
            }
        })
    }, [promotionData])

    const [index, setIndex] = useState(0)

    const {t} = useTranslation()

    const scrollHandler = useAnimatedScrollHandler((event) => {
        // console.log(
        //     '🚀 ~ file: PromotionPopup.tsx:20 ~ scrollHandler ~ event:',
        //     event,
        // )
    }, [])

    const renderSection = useCallback(({section}) => {
        const index = listPromotion.indexOf(section)
        console.logInfo(
            '🚀 ~ file: PromotionPopup.tsx:43 ~ renderSection ~ index:',
            index,
        )
        return <Text>Section</Text>
    }, [])

    const renderItem = () => {
        return (
            <View>
                <Text>Item</Text>
            </View>
        )
    }

    const renderItemHeader = (item) => {
        return (
            <View key={item.key} style={{flex: 1, alignItems: 'center'}}>
                <Text>{item.title}</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                {listPromotion.map(renderItemHeader)}
            </View>
            <SectionAnimated
                bounces={false}
                onScroll={scrollHandler}
                sections={listPromotion}
                renderSectionHeader={renderSection}
                renderItem={renderItem}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1},
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})

export const PromotionPopup = memo(PromotionPopupTemp)
