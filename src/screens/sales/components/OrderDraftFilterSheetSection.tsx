import {FlatList, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import { ic_checkbox } from '@/assets'

interface IProps {
    data: {title: string; value: string}[]
    listHeaderComponentText: string,
    currentValue: any
    onPress: (value: any) => void  
    cols?: number
}

const OrderDraftFilterSection = ({data, listHeaderComponentText, currentValue, onPress, cols = 3}: IProps) => {
    return (
        <FlatList
            data={data}
            style={styles.flatListStyle}
            scrollEnabled={false}
            ListHeaderComponent={() => (
                <Text style={styles.listHeaderComponentText}>{listHeaderComponentText}</Text>
            )}
            keyExtractor={(_, index) => index.toString()}
            numColumns={cols}
            renderItem={({item}) => (
                <BaseTouchable
                    style={[
                        styles.touchBaseWrapper,
                        {
                            borderColor:
                            currentValue == item.value
                                    ? Colors.orange
                                    : Colors.border2,
                        },
                    ]}
                    onPress={() => {
                        onPress(item.value)
                    }}
                >
                    {currentValue == item.value && (
                        <View style={styles.iconActive}>
                            <BaseIcon size={12} source={ic_checkbox} />
                        </View>
                    )}
                    <Text
                        style={[
                            styles.textItem,
                            {
                                color:
                                    currentValue == item.value
                                        ? Colors.orange
                                        : Colors.text3,
                            },
                        ]}
                    >
                        {item.title}
                    </Text>
                </BaseTouchable>
            )}
            columnWrapperStyle={styles.columnWrapperStyle}
            ListFooterComponent={() => <View style={styles.listFooterStyle} />}
        />
    )
}

export default OrderDraftFilterSection

const styles = StyleSheet.create({
    listHeaderComponentText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text2,
    },
    touchBaseWrapper: {
        flex: 1,
        height: 34,
        borderWidth: 1,
        marginTop: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconActive: {
        position: 'absolute',
        top: -1,
        right: -1,
        borderTopRightRadius: 8,
        overflow: 'hidden',
    },
    textItem: {
        fontSize: 12,
        fontWeight: '400',
    },
    columnWrapperStyle: {
        flex: 1,
        justifyContent: 'space-between',
        gap: 8,
    },
    listFooterStyle: {
        height: 1,
        backgroundColor: Colors.backgroundColor2,
        marginTop: 12,
        marginHorizontal: 4,
    },
    flatListStyle: {
        flex: 1,
        marginTop: 12,
        paddingHorizontal: 4,
    },
})
