import {ic_checkbox, ic_close_modal, ic_un_checkbox} from '@/assets'
import {Colors, HeightScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, useCallback, useEffect, useState} from 'react'
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {getCategories} from '../helper'

interface Props {
    onSelect: (selectedCategories: any[]) => void
    onClose: () => void
    dataCategory: any[]
    selectedCategory: any[]
    setSelectedCategory: (selectedCategories: any[]) => void
}

const SelectProductCategorySheet: FC<Props> = (props) => {
    const {onClose, onSelect, selectedCategory, setSelectedCategory} = props
    const [dataCategory, setDataCategory] = useState<any[]>([])
    useEffect(() => {
        getCategories().then(({response}) => {
            if (response && response.length > 0) {
                setDataCategory([
                    {id: 0, name: 'Tất cả'},
                    ...response.filter((item: any) => item.isUserCategory),
                ])
            }
        })
    }, [])
    const handleItemPress = (item: any) => {
        if (item.id === 0) {
            if (selectedCategory.some((data) => data.id === 0)) {
                setSelectedCategory([])
            } else {
                setSelectedCategory(
                    dataCategory.map((item) => ({
                        id: item.id,
                        name: item.name,
                    })),
                )
            }
        } else {
            if (selectedCategory.some((data) => data.id === item.id)) {
                setSelectedCategory(
                    selectedCategory.filter(
                        (data) => data.id !== item.id && data.id !== 0,
                    ),
                )
            } else {
                setSelectedCategory([...selectedCategory, item])
            }
        }
    }

    const renderItem = ({item}: {item: any; index: number}) => (
        <BaseTouchable
            customStyle={[
                styles.buttonContainer,
                {
                    borderColor: selectedCategory.some((s) => s.id === item.id)
                        ? '#F68B1E'
                        : '#F5F5F5',
                },
            ]}
            onPress={() => handleItemPress(item)}
        >
            <Text style={styles.txtTitle}>{item?.name}</Text>
            {selectedCategory.some((s) => s.id === item.id) ? (
                <BaseIcon size={24} source={ic_checkbox} />
            ) : (
                <BaseIcon size={24} source={ic_un_checkbox} />
            )}
        </BaseTouchable>
    )

    const keyExtractor = useCallback(
        (item: any, index: number) => index.toString(),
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
                    <Text style={styles.sheetTitle}>Ngành hàng</Text>
                    <BaseTouchable
                        onPress={onClose}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView style={{flex: 1}}>
                    <FlatList
                        data={dataCategory}
                        style={{flex: 1, marginTop: 12}}
                        scrollEnabled={false}
                        keyExtractor={keyExtractor}
                        renderItem={renderItem}
                        extraData={selectedCategory}
                    />
                </ScrollView>
                <HStack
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
                            onSelect(selectedCategory)
                        }}
                    >
                        <Text style={styles.confirmText}>Tiếp</Text>
                    </BaseTouchable>
                </HStack>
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
        height: 40, // You can adjust this height based on your UI
        backgroundColor: '#FFFFFF', // White background at the bottom
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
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
        height: 45,
        width: '100%',
        justifyContent: 'space-between',
        paddingLeft: 8,
        flexDirection: 'row',
        paddingRight: 8,
        marginTop: 8,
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
        marginBottom: 0,
        paddingHorizontal: 8,
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: Colors.text3,
        lineHeight: 30,
    },
    closeButton: {
        padding: 8,
        paddingRight: 0,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default SelectProductCategorySheet
