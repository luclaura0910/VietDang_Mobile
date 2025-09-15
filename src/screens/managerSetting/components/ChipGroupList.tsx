import { ic_check_color } from "@/assets";
import { Colors } from "@/common";
import { BaseImage } from "@/components";
import BaseIcon from "@/components/baseIcon/BaseIcon";
import BaseTouchable from "@/components/baseTouchable/BaseTouchable";
import { position } from "native-base/lib/typescript/theme/styled-system";
import { memo, useEffect, useState } from "react"
import { View, Text, StyleSheet } from "react-native"

interface Props {
    data: any;
    onSelect?(): void;
    onChangeSelection?: ((selectingIndex: any) => void) | undefined;
    // onPress?(): void;
    initialSelected?: number
}

const ChipGroupList = (props: Props) => {
    const {data, initialSelected} = props

    const [selectedIndex, setSelectedIndex] = useState(initialSelected ?? 0)

    const onPressItem = (index) => {
        if (index === selectedIndex) return;
        setSelectedIndex(index)
        props.onChangeSelection && props.onChangeSelection(index)
    }

    useEffect(() => {
        setSelectedIndex(props.initialSelected ?? 0)
    }, [props.initialSelected])

    return (
        <View style={styles.chipContainer}>
            {data.map((item, index) => {
                const isSelected = selectedIndex === index
                return (
                    <BaseTouchable 
                        style={[styles.itemContainerNormal, isSelected && styles.itemContainerSelected, {overflow: 'hidden'}]}
                        onPress={() => onPressItem(index)}>
                        <Text style={[styles.itemTextNormal, isSelected && styles.itemTextSelected]}>{item}</Text>
                        {
                            isSelected && 
                            <View style={styles.checkIcon}>
                                <BaseImage source={ic_check_color} style={{width: 6, height: 6}}/>
                            </View>
                        }
                    </BaseTouchable>
                )
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        overflow: 'hidden'
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 4,
        overflow: 'hidden'
    },
    itemContainerNormal: {
        // height: 34,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderColor: Colors.backgroundColor2,
        borderWidth: 1,
        overflow: 'hidden'
    },
    itemContainerSelected: {
        borderColor: Colors.orange,
        overflow: 'hidden'
    },
    itemTextNormal: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text3,
    },
    itemTextSelected: {
        color: Colors.orange
    },
    checkIcon: {
        borderBottomLeftRadius: 2,
        backgroundColor: Colors.orange,
        position: 'absolute',
        paddingTop: 1.5,
        paddingRight: 1.5,
        top: -1,
        right: -1,
        width: 12,
        height: 12,
        alignItems: 'center'
    }
})

export default memo(ChipGroupList)