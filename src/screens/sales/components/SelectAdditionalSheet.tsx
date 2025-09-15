import {ic_calendar_new, ic_checkbox, ic_close_modal} from '@/assets'
import {
    Colors,
    formatCurrency,
    formatDate,
    HeightScreen,
    WidthScreen,
} from '@/common'
import {QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'

interface Props {}

const SelectAdditionalSheet: FC<Props> = (props) => {
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <View>
                        <Text style={styles.sheetTitle}>Sản phẩm mua kèm</Text>
                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: '400',
                                color: Colors.text2,
                            }}
                        >
                            (Bắt buộc mua ít nhất 1 sp)
                        </Text>
                    </View>
                    <BaseTouchable
                        onPress={() => {}}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView>
                    <FlatList
                        data={[1, 1, 1]}
                        style={{flex: 1, marginTop: 0, paddingHorizontal: 4}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item, index}) => (
                            <View
                                style={{
                                    marginTop: 12,
                                }}
                            >
                                <HStack
                                    style={{
                                        justifyContent: 'space-between',
                                        flex: 1,
                                    }}
                                >
                                    <View
                                        style={{
                                            flexDirection: 'column',
                                            flexShrink: 1,
                                            justifyContent: 'center',
                                            gap: 4,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                fontWeight: '600',
                                                color: Colors.text3,
                                            }}
                                            numberOfLines={1}
                                        >
                                            7 6 1 4 A1 Xi măng gắn Veneer
                                        </Text>
                                        <View
                                            style={{
                                                marginTop: 0,
                                                flexDirection: 'row',
                                                width: '100%',
                                                justifyContent: 'space-between',
                                            }}
                                        >
                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    gap: 16,
                                                }}
                                            >
                                                <View>
                                                    <Text
                                                        style={
                                                            styles.txtTitleItem
                                                        }
                                                    >
                                                        {`ĐVT   `}
                                                    </Text>
                                                    <Text
                                                        style={
                                                            styles.txtSubTitleItem
                                                        }
                                                    >
                                                        Cái
                                                    </Text>
                                                </View>
                                                <View>
                                                    <Text
                                                        style={
                                                            styles.txtTitleItem
                                                        }
                                                    >
                                                        Tồn
                                                    </Text>
                                                    <Text
                                                        style={
                                                            styles.txtSubTitleItem
                                                        }
                                                    >
                                                        98
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                    <View
                                        style={{
                                            gap: 4,
                                            alignItems: 'flex-end',
                                            marginTop: 8,
                                        }}
                                    >
                                        <QuantityButton
                                            value={0}
                                            max={10}
                                            onChange={() => {}}
                                        />
                                        <Text style={styles.txtPrice}>
                                            {formatCurrency(200000)}
                                        </Text>
                                    </View>
                                </HStack>
                            </View>
                        )}
                    />
                </ScrollView>

                <View
                    style={{
                        backgroundColor: Colors.white,
                        paddingTop: 0,
                        borderTopWidth: 1,
                        borderColor: Colors.border2,
                        height: 84,
                        width: '100%',
                    }}
                >
                    <Text
                        style={{
                            paddingVertical: 8,
                            paddingHorizontal: 4,
                            color: '#DC3545',
                            fontSize: 12,
                            fontWeight: '400',
                        }}
                    >
                        Vui lòng chọn mua ít nhất 1 sản phẩm
                    </Text>
                    <BaseTouchable
                        style={[
                            styles.button,
                            {
                                backgroundColor: Colors.orange,
                                borderRadius: 12,
                            },
                        ]}
                        onPress={() => {}}
                    >
                        <Text style={styles.confirmText}>Chọn</Text>
                    </BaseTouchable>
                </View>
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
        alignItems: 'flex-start',
        marginBottom: 0,
        paddingHorizontal: 4,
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
        paddingTop: 0,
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
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        // marginTop: 20,
        // backgroundColor: 'red'
    },
    imageContainer: {
        width: 64,
        height: 64,
        maxWidth: 64,
        maxHeight: 64,
        borderRadius: 4,
        overflow: 'hidden',
    },
    badgeContainer: {
        position: 'absolute',
        top: 0,
        right: 6,
        height: 20,
        width: 48,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.white,
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'flex-start',
    },
    txtTitleItem: {
        color: Colors.text2,
        fontSize: 12,
        fontWeight: '400',
    },
    txtSubTitleItem: {
        color: Colors.text3,
        fontSize: 12,
        fontWeight: '400',
        marginTop: 2,
    },
    txtBadge: {
        fontSize: 10,
        fontWeight: '500',
        color: Colors.white2,
        overflow: 'hidden',
    },
    txtItemTitle: {
        color: Colors.text3,
        fontSize: 12,
        fontWeight: '600',
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
    },
    oldPrice: {
        fontSize: 10,
        fontWeight: '400',
        color: 'gray',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
})

export default memo(SelectAdditionalSheet)
