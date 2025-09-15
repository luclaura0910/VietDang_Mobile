import {ic_calendar_new, ic_close_modal} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'

interface Props {}

const SelectCartSheet: FC<Props> = (props) => {
    const data = {
        selectedIndex: 0,
        list: [
            'Giỏ hàng của tôi 1',
            'Giỏ hàng của tôi 2',
            'Giỏ hàng của tôi 3',
            'Giỏ hàng của tôi 4',
            'Giỏ hàng của tôi 5',
        ],
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Chọn giỏ hàng</Text>
                    <BaseTouchable
                        onPress={() => {}}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView>
                    <FlatList
                        data={data.list}
                        style={{flex: 1}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item, index}) => (
                            <BaseTouchable
                                customStyle={[
                                    styles.buttonContainer,
                                    {
                                        borderColor:
                                            index == data.selectedIndex
                                                ? '#F68B1E'
                                                : '#F5F5F5',
                                    },
                                ]}
                                onPress={() =>
                                    console.log(`Selected status: ${item}`)
                                }
                            >
                                <Text style={styles.txtTitle}>{item}</Text>
                            </BaseTouchable>
                        )}
                    />
                </ScrollView>
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    txtTitle: {
        color: '#121212',
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
    },
    buttonContainer: {
        height: 45,
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        paddingLeft: 12,
        borderColor: '#F5F5F5',
        backgroundColor: '#F5F5F5',
    },
    container: {
        flex: 1,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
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
        width: '100%',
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

export default memo(SelectCartSheet)
