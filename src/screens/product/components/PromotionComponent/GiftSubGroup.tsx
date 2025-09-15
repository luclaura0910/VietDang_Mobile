import {Radius, Spacing, getImageSource} from '@/common'
import {QuantityButton} from '@/components'
import {debounce} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {memo, useEffect, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'

const GiftSubGroup = ({
    icon,
    name,
    index,
    maxQuantity,
    defaultQuantity,
    canEdit,
    onChangeQuantity,
    update,
    disabled,
}) => {
    const [currentValue, setCurrentValue] = useState(defaultQuantity || 0)

    const onChange = (value) => onChangeQuantity?.({index, value})

    const debounceOnChange = debounce((newValue) => {
        onChange(newValue)
        const previousValue = currentValue
        setCurrentValue(newValue) // Optimistically update UI
        update()
            .then((data) => {})
            .catch((error) => {
                // Revert to previous value on error
                setCurrentValue(previousValue)
            })
    }, 100)

    useEffect(() => {
        setCurrentValue(defaultQuantity || 0)
        onChange(defaultQuantity)
    }, [defaultQuantity])

    return (
        <HStack style={styles.itemSubGift}>
            <FastImage source={getImageSource(icon)} style={styles.icon} />
            <View style={styles.flex1}>
                <Text style={{marginBottom: Spacing[2]}} numberOfLines={2}>
                    {name}
                </Text>
                {!!canEdit && (
                    <QuantityButton
                        size={'small'}
                        value={currentValue}
                        onChange={debounceOnChange}
                        max={maxQuantity || 9999}
                        disabled={disabled}
                    />
                )}
            </View>
        </HStack>
    )
}

export default memo<any>(GiftSubGroup)

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    itemSubGift: {
        flex: 1,
        margin: Spacing[2],
        alignItems: 'center',
    },
    icon: {
        width: 50,
        height: 50,
        marginRight: Spacing[2],
        borderWidth: 1,
        borderRadius: Radius.md,
    },
})
