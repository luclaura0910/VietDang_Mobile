import {Spacing, formatCurrency, formatNumber, removeNonDigit} from '@/common'
import {InputOutline, RangeSlider} from '@/components'
import {useTranslation} from '@/core'
import {debounce} from 'lodash'
import {HStack, Text, View} from 'native-base'
import React, {FC, memo, useCallback} from 'react'
import {Controller, useForm} from 'react-hook-form'
import {StyleSheet} from 'react-native'
import {IFilterComp} from '../../types'

interface Props extends IFilterComp {
    maxPrice?: number
}

export const MAX_PRICE_DEFAULT = 1000000000

const PriceRange: FC<Props> = ({maxPrice, setFilter}) => {
    const MIN_DEFAULT = 0

    const {t} = useTranslation()

    const {control, setValue, watch} = useForm({
        defaultValues: {
            minPrice: MIN_DEFAULT + '',
            maxPrice: maxPrice ? maxPrice + '' : MAX_PRICE_DEFAULT + '',
        },
    })

    const debounceSetFilter = useCallback(debounce(setFilter, 500), [])

    const handleValueChange = useCallback((priceFrom, priceTo) => {
        setValue('minPrice', formatCurrency(priceFrom))
        setValue('maxPrice', formatCurrency(priceTo))
        debounceSetFilter({priceFrom, priceTo})
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t('price')}</Text>
            <HStack style={styles.viewContain}>
                <Controller
                    control={control}
                    name="minPrice"
                    render={({field: {onChange, value}}) => (
                        <InputOutline
                            style={styles.flex1}
                            onChangeText={(price) => {
                                onChange(formatCurrency(removeNonDigit(price)))
                            }}
                            onFocus={() => setValue('minPrice', '')}
                            value={value}
                            keyboardType={'numeric'}
                            placeholder={t('product.priceMin')}
                        />
                    )}
                />

                <Text> - </Text>

                <Controller
                    control={control}
                    name="maxPrice"
                    render={({field: {onChange, value}}) => (
                        <InputOutline
                            style={styles.flex1}
                            onChangeText={(price) => {
                                onChange(formatCurrency(removeNonDigit(price)))
                            }}
                            onFocus={() => setValue('maxPrice', '')}
                            value={value}
                            keyboardType={'numeric'}
                            placeholder={t('product.priceMax')}
                        />
                    )}
                />
            </HStack>
            <RangeSlider
                min={MIN_DEFAULT}
                max={maxPrice || MAX_PRICE_DEFAULT}
                step={1000}
                low={formatNumber(watch('minPrice'))}
                high={formatNumber(watch('maxPrice'))}
                style={styles.viewRanger}
                onValueChanged={handleValueChange}
            />
        </View>
    )
}

export default memo(PriceRange)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        margin: Spacing[1],
    },
    flex1: {flex: 1},
    title: {
        fontSize: 16,
        fontWeight: '500',
        margin: Spacing[1],
        marginBottom: Spacing[2],
    },
    viewContain: {width: '100%', alignItems: 'center'},
    viewRanger: {marginTop: Spacing[8]},
})
