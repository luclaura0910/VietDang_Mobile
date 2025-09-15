import {Colors} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet} from 'react-native'

interface ItemChipProps {
    item?: ItemProps
    key: number
    onPress(): void
    isSelected?: boolean
    income?: boolean
    showToolTip?: boolean
}
interface ItemProps {
    value?: string
    name?: string
}

const ItemChip = (props: ItemChipProps) => {
    return (
        <BaseTouchable
            customStyle={[
                styles.container,
                {
                    backgroundColor: props?.isSelected
                        ? Colors.orange
                        : Colors.backgroundColor2,
                },
            ]}
            onPress={() => {
                props.onPress()
            }}
        >
            <Text
                style={[
                    styles.txtValue,
                    {color: props?.isSelected ? Colors.white : Colors.text3},
                ]}
            >{`${props?.item?.name}`}</Text>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 11.5,
        borderRadius: 12,
        marginRight: 8,
    },
    txtValue: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
    },
})
export default ItemChip
