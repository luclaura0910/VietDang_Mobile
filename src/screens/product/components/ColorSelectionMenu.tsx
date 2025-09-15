import React from 'react'
import {
    ListRenderItemInfo,
    StyleProp,
    TextStyle,
    View,
    ViewStyle,
    StyleSheet,
} from 'react-native'
import {FlatList} from 'native-base'
import ItemColorSelectionMenu from './ItemColorSelectionMenu'
import {Colors} from '@/common'

interface ColorSelectionMenuProps {
    data?: any[]
    customStyleTitle?: StyleProp<TextStyle>
    customStyle?: StyleProp<ViewStyle>
    multiSelect: boolean
    contentContainerStyle?: StyleProp<ViewStyle>
    income?: boolean
}
const ColorSelectionMenu = (props: ColorSelectionMenuProps) => {
    const [dataSelected, setDataSelected] = React.useState([{id: 2}])
    const onPressOnSelected = (item: any) => {
        const listSelected = [...dataSelected]
        listSelected[0] = item
        setDataSelected(listSelected)
    }

    function handleRenderItem(info: ListRenderItemInfo<any>) {
        const {item} = info
        const isActive = dataSelected.findIndex(
            (obj: any) => item.id === obj.id,
        )
        return (
            <ItemColorSelectionMenu
                item={item}
                key={item?.id.toString()}
                onPress={() => onPressOnSelected(item)}
                isSelected={isActive !== -1}
                income={props?.income}
            />
        )
    }

    return (
        <View style={[styles.container, props.customStyle]}>
            <FlatList
                data={props?.data || []}
                renderItem={handleRenderItem}
                keyExtractor={(item: any) => item.id.toString()}
                contentContainerStyle={styles.list}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        position: 'absolute',
        right: 16,
        top: 14,
    },
    list: {
        paddingHorizontal: 10,
        paddingVertical: 11,
        backgroundColor: Colors.white,
        alignSelf: 'flex-start',
        borderRadius: 30,
    },
})
export default ColorSelectionMenu
