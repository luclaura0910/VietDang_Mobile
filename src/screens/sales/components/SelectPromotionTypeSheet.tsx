import {
    ic_calendar_new,
    ic_checkbox,
    ic_close_modal,
    ic_un_checkbox,
} from '@/assets'
import {Colors, formatDate, HeightScreen, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {getDisplayGroup} from '@/screens/home/helper'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

interface Props {
    onSelect: (item: any) => void
    selected: any
    onClose: () => void
}

const SelectPromotionTypeSheet: FC<Props> = (props) => {
    const data = [
        {
            code: '',
            name: 'Tất cả',
        },
        {
            code: 'DISCOUNT',
            name: 'Giảm giá',
        },
        {
            code: 'GIFT',
            name: 'Hàng tặng hàng',
        },
    ]
    useEffect(() => {}, [])
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View
                style={[
                    styles.sheetWrapper,
                    {gap: 10, paddingBottom: useSafeAreaInsets().bottom + 12},
                ]}
            >
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Loại CTKM</Text>
                    <BaseTouchable
                        onPress={props.onClose}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <FlatList
                    data={data}
                    style={{marginTop: 12}}
                    scrollEnabled={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({item, index}) => (
                        <BaseTouchable
                            customStyle={[
                                styles.buttonContainer,
                                {
                                    borderColor:
                                        item.code == props.selected?.code
                                            ? '#F68B1E'
                                            : '#F5F5F5',
                                    borderWidth: 1,
                                    height: 34,
                                    backgroundColor: Colors.gray2,
                                    borderRadius: 8,
                                    alignItems: 'center',
                                    overflow: 'hidden',
                                    justifyContent: 'center',
                                },
                            ]}
                            onPress={() => {
                                props.onSelect(item)
                            }}
                        >
                            <Text
                                style={[
                                    styles.txtTitle,
                                    {
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color:
                                            item.code == props.selected?.code
                                                ? Colors.orange
                                                : Colors.text3,
                                    },
                                ]}
                                numberOfLines={1}
                            >
                                {item?.name}
                            </Text>
                            {item.code == props.selected?.code && (
                                <BaseIcon
                                    source={ic_checkbox}
                                    size={16}
                                    customStyle={{
                                        position: 'absolute',
                                        right: -2,
                                        top: -2,
                                    }}
                                />
                            )}
                        </BaseTouchable>
                    )}
                />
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

export default memo(SelectPromotionTypeSheet)
