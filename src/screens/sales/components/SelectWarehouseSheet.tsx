import {ic_checkbox, ic_close_modal, ic_un_checkbox} from '@/assets'
import {Colors, HeightScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, useCallback, useState} from 'react'
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

interface Props {
    onSelect: (selectedWarehouse: any) => void
    onClose: () => void
    warehouses: any[]
    selectedWarehouse: any
    setSelectedWarehouse: (selectedWarehouse: any) => void
}

const SelectWarehouseSheet: FC<Props> = (props) => {
    const {
        onClose,
        onSelect,
        warehouses,
        selectedWarehouse,
        setSelectedWarehouse,
    } = props

    const handleItemPress = (item: any) => {
        setSelectedWarehouse(item)
        onSelect(item)
    }

    const renderItem = ({item}: {item: any; index: number}) => (
        <BaseTouchable
            customStyle={[
                styles.buttonContainer,
                {
                    padding: 12,
                    borderColor:
                        selectedWarehouse?.id === item.id
                            ? '#F68B1E'
                            : '#F5F5F5',
                },
            ]}
            onPress={() => handleItemPress(item)}
        >
            <Text
                style={[
                    styles.txtTitle,
                    {
                        fontSize: 14,
                        fontWeight: '500',
                        color: Colors.text3,
                    },
                ]}
            >
                {item?.name}
            </Text>
            {/* {item?.id && (
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        marginTop: 5,
                        color: '#605F5F',
                    }}
                >{`ID: ${item?.code || item?.id}`}</Text>
            )} */}
        </BaseTouchable>
    )

    const keyExtractor = useCallback(
        (item: any, index: number) => item.id?.toString() || index.toString(),
        [],
    )

    const insets = useSafeAreaInsets()
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View
                style={[
                    styles.sheetWrapper,
                    {gap: 10, paddingBottom: insets.bottom + 12},
                ]}
            >
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Kho hàng</Text>
                    <BaseTouchable
                        onPress={onClose}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView style={{flex: 1}}>
                    <FlatList
                        data={warehouses}
                        style={{flex: 1, marginTop: 12}}
                        scrollEnabled={false}
                        keyExtractor={keyExtractor}
                        renderItem={renderItem}
                        extraData={selectedWarehouse}
                    />
                </ScrollView>
                {/* <HStack
                    style={{
                        alignItems: 'center',
                        backgroundColor: Colors.white,
                        paddingTop: 0,
                        justifyContent: 'space-between',
                        paddingBottom: insets.bottom,
                    }}
                >
                    <BaseTouchable
                        style={[
                            styles.button,
                            {
                                backgroundColor: Colors.orange,
                                borderRadius: 12,
                            },
                        ]}
                        onPress={() => {
                            onSelect(selectedWarehouse)
                        }}
                    >
                        <Text style={styles.confirmText}>Tiếp</Text>
                    </BaseTouchable>
                </HStack> */}
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    bottomWhiteBackground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 40,
        backgroundColor: '#FFFFFF',
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5,
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
    container: {
        flex: 1,
    },
    txtTitle: {
        color: '#121212',
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
    },
    buttonContainer: {
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        paddingLeft: 12,
        borderColor: '#F5F5F5',
        backgroundColor: '#F5F5F5',
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 0,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        gap: 12,
        height: HeightScreen - 150,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    sheetTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text1,
    },
    closeButton: {
        padding: 4,
    },
})

export default SelectWarehouseSheet
