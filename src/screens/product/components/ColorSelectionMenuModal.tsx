import React from 'react';
import { ListRenderItemInfo, StyleProp, TextStyle, View, ViewStyle, StyleSheet, FlatList, Text } from 'react-native';
import ItemColorSelectionMenuModal from './ItemColorSelectionMenuModal';

interface ColorSelectionMenuProps {
    data?: any[];
    customStyleTitle?: StyleProp<TextStyle>;
    customStyle?: StyleProp<ViewStyle>;
    multiSelect: boolean;
    contentContainerStyle?: StyleProp<ViewStyle>;
    income?: boolean;
}
const ColorSelectionMenuModal = (props: ColorSelectionMenuProps) => {
    const {data = []} = props;
    const [dataSelected, setDataSelected] = React.useState([{id: 2}]);
    const onPressOnSelected = (item: any) => {
        const listSelected = [...dataSelected];
        listSelected[0] = item;
        setDataSelected(listSelected);
    };

    function handleRenderItem(item: any) {
        const isActive = dataSelected.findIndex((obj: any) => item.id === obj.id);
        return (
            <ItemColorSelectionMenuModal
                item={item}
                key={item?.id.toString()}
                onPress={() => onPressOnSelected(item)}
                isSelected={isActive !== -1}
                income={props?.income}
            />
        );
    }

    if(data.length === 0) return <View />
    return (
        <View style={[styles.container, props.customStyle]}>
            {data?.map((item: any) => {
                return(
                    handleRenderItem(item)
                )
            })}
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        marginLeft: 12,
        alignSelf: 'flex-start',
        flexDirection: 'row',
        marginTop: 4,
    },
});
export default ColorSelectionMenuModal;
