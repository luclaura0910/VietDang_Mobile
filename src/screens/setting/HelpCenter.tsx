import {Shadows, Spacing} from '@/common'
import {ExpandItem} from '@/components'
import {useTranslation} from '@/core'
import {FlashList} from '@shopify/flash-list'
import React, {memo, useCallback} from 'react'
import {StyleSheet, View} from 'react-native'
import InfoItem from './components/InfoItem'
import {useHelpCenter} from './hooks'

const HelpCenter = () => {
    const keyExtractor = useCallback((_, index) => `help_center_${index}`, [])

    const {t} = useTranslation()
    const {listHelpCenter} = useHelpCenter()

    const renderItem = ({item}) => {
        const {category, saleAdmin, sale} = item
        return (
            <ExpandItem
                containerStyle={styles.expandItem}
                title={category?.name}
            >
                <InfoItem title={t('setting.nameSale')} value={sale.name} />
                <InfoItem title={t('setting.phoneSale')} value={'0989898989'} />
                <InfoItem
                    title={t('setting.nameSaleAdmin')}
                    value={saleAdmin.name}
                />
                <InfoItem
                    title={t('setting.phoneSaleAdmin')}
                    value={'0989898989'}
                />
            </ExpandItem>
        )
    }

    return (
        <View style={styles.container}>
            <FlashList
                data={listHelpCenter}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                showsVerticalScrollIndicator={false}
                estimatedItemSize={100}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: Spacing[3]},
    expandItem: {
        marginVertical: Spacing[1],
        marginHorizontal: Spacing[2],
        borderWidth: 0,
        ...Shadows[2],
    },
})

export default memo(HelpCenter)
