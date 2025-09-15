import { ic_check_color } from '@/assets'
import { BaseImage } from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {StyleSheet} from 'react-native'

interface ItemColorSelectionMenuProps {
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

const ItemColorSelectionMenu = (props: ItemColorSelectionMenuProps) => {
    return (
        <BaseTouchable
            customStyle={[
                styles.container,
                {
                    backgroundColor: props?.item?.value
                },
            ]}
            onPress={() => {
                props.onPress()
            }}
        >
            {props?.isSelected && <BaseImage source={ic_check_color} style={styles.icCheckColor} />}
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignContent: 'center',
    },
    icCheckColor: {
        width: 9,
        height: 6.4,
        resizeMode: 'contain',
        alignSelf: 'center',
    }
})
export default ItemColorSelectionMenu
