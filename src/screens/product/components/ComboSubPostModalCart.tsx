import {Colors, formatCurrency} from '@/common'
import {PostTypeCode} from '@/core'
import React, {FC, memo, useMemo, useCallback} from 'react'
import {
    StyleSheet,
    View,
    ViewStyle,
    Text,
    FlatList,
    Dimensions,
} from 'react-native'
interface SubPostProps {
    style?: ViewStyle
    title?: string
    listSubPosts: any[]
}
const {width: screenWidth} = Dimensions.get('window')
const ComboSubPostModalCart: FC<SubPostProps> = ({listSubPosts}) => {
    const listDisplay = useMemo(
        () =>
            listSubPosts?.filter?.(
                (item) =>
                    item?.subPost?.postType?.code !== PostTypeCode.SUB_OPTION,
            ),
        [listSubPosts],
    )

    const keyExtractor = useCallback((_, index) => `sub_combo_${index}`, [])

    const renderItem = ({item}) => {
        return (
            <View style={styles.itemSubPost}>
                <Text numberOfLines={1} 
                    style={{fontSize: 14, fontWeight: '600', color: Colors.text3}}>{item?.subPost?.name}</Text>
                <Text style={{fontSize: 12, fontWeight: '600', color: Colors.text3}}>
                    {formatCurrency(item?.subPostPrice ?? 0)} • <Text style={{color: Colors.text2}}>{`SL: ${item?.subPostQuantity ?? 0}`}</Text>
                </Text>
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <Text style={styles.txtComboProduct}>Sản phẩm trong combo</Text>
            <FlatList
                keyExtractor={keyExtractor}
                data={listDisplay || []}
                renderItem={renderItem}
                bounces={false}
                numColumns={1}
                style={styles.list}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
        // paddingHorizontal: 12,
    },
    txtComboProduct: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
    },
    itemSubPost: {
        // paddingHorizontal: 6,
        paddingVertical: 8,
        // borderWidth: 1,
        // borderColor: Colors.border2,
        borderRadius: 8,
        // marginLeft: 8,
        marginBottom: 8,
        // width: (screenWidth - 32) / 2,
        height: 52,
    },
    list: {
        flexGrow: 0,
        marginTop: 14,
    },
})

export default memo(ComboSubPostModalCart)
