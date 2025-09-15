import React, {useCallback, useEffect} from 'react'
import {
    ListRenderItemInfo,
    StyleProp,
    TextStyle,
    View,
    ViewStyle,
    StyleSheet,
    DeviceEventEmitter,
} from 'react-native'
import ItemListViewSelect from './ItemChip'
import {FlatList} from 'native-base'
import {CategoryRealm} from '@/core'
import {startFeature} from '@/common'
const ID_DEFAULT = -1
interface ChipSelectionControlProps {
    data?: any[]
    customStyleTitle?: StyleProp<TextStyle>
    customStyle?: StyleProp<ViewStyle>
    multiSelect: boolean
    contentContainerStyle?: StyleProp<ViewStyle>
    income?: boolean
    disable?: boolean
}
const ChipSelectionControl = (props: ChipSelectionControlProps) => {
    const [dataSelected, setDataSelected] = React.useState<string[]>([])

    const gotoProductScreen = ({
        nameScreen = 'ListProduct',
        title,
        ...props
    }: any) => {
        startFeature({
            feature: 'Product',
            params: {
                title,
                screen: nameScreen,
                ...props,
            },
        })
    }

    const onPressCategory = useCallback((item: CategoryRealm) => {
        if (props?.disable) return
        if (item.id === ID_DEFAULT) gotoProductScreen({nameScreen: 'Category'})
        else {
            // gotoProductScreen({
            //     title: item.name,
            //     displayGroupId: item.id,
            // })
        }
    }, [])

    const onPressOnSelected = (item: any) => {
        if(item.id === 'buyMoreSaveMore') {
            const listSelected = [...dataSelected]
            listSelected[0] = item
            setDataSelected(listSelected)
            onPressCategory(item)
            DeviceEventEmitter.emit('BUY_MORE_SAVE_MORE', {item: item})
        } else if (item.name == 'Tất cả') {
            const listSelected = [...dataSelected]
            listSelected[0] = item
            setDataSelected(listSelected)
            onPressCategory(item)
            DeviceEventEmitter.emit('RESET_CATEGORY', {item: item})
        } else {
            if (props?.multiSelect) {
                const listSelected = [...dataSelected]
                const index = listSelected.findIndex(
                    (obj: any) => obj.id === item.id,
                )
                if (item?.id === -1) {
                    if (index !== -1) listSelected.splice(index, 1)
                    else {
                        listSelected.push(item)
                    }
                    const newArr = listSelected.filter(
                        (itemArr: any) => itemArr?.id === -1,
                    )
                    setDataSelected(newArr)
                } else {
                    if (index !== -1) listSelected.splice(index, 1)
                    else {
                        listSelected.push(item)
                    }
                    const newArr = listSelected.filter(
                        (itemArr: any) => itemArr?.id !== -1,
                    )
                    setDataSelected(newArr)
                }
            } else {
                const listSelected = [...dataSelected]
                listSelected[0] = item
                setDataSelected(listSelected)
                onPressCategory(item)
                const itemToMove = {
                    id: item.id
                }
                DeviceEventEmitter.emit('UPDATE_CATEGORY', {item: itemToMove})
            }
        }
    }

    function handleRenderItem(info: ListRenderItemInfo<any>) {
        const {item} = info
        const isActive = dataSelected.findIndex(
            (obj: any) => item.id === obj.id,
        )
        return (
            <ItemListViewSelect
                item={item}
                key={item?.id.toString()}
                onPress={() => onPressOnSelected(item)}
                isSelected={isActive !== -1}
                income={props?.income}
            />
        )
    }

    const chipBuyMoreSaveMore = {
        id: 'buyMoreSaveMore',
        isVisible: true,
        name: 'Đề xuất',
    }

    const chipAll = {
        id: 'null',
        isVisible: true,
        name: 'Tất cả',
    }

    useEffect(() => {
        setTimeout(() => {
            onPressOnSelected(chipBuyMoreSaveMore)
        }, 500)
    }, [])

    return (
        <View style={[styles.container, props.customStyle]}>
            <FlatList
                data={[chipBuyMoreSaveMore, chipAll, ...(props?.data || [])]}
                renderItem={handleRenderItem}
                keyExtractor={(item: any) => item.id.toString()}
                contentContainerStyle={styles.list}
                horizontal
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 12,
    },
    list: {
        paddingHorizontal: 12,
    },
})
export default ChipSelectionControl
