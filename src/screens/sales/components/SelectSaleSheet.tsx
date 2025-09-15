import {
    ic_calendar_new,
    ic_close_modal,
    icArrowRight,
    icSearchBottom,
} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {da} from 'date-fns/locale'
import {Actionsheet, List} from 'native-base'
import {FC, memo, useEffect, useState, useMemo} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
} from 'react-native'

interface Props {
    selectedSale?: any
    selectedSaleAdmin?: any
    selectedWarehouse?: any
    type: string
    onClose?(): void
    onSelectSale?: (sale: any) => void
    dataSales: any[]
    dataWarehouse?: any[]
    isHiddenTotal?: boolean
}

const SelectSaleSheet: FC<Props> = (props) => {
    const [data, setData] = useState<any[]>([])
    const [textSearch, setTextSearch] = useState('')
    useEffect(() => {
        if (props.type == 'warehouse') {
            setData(props.dataWarehouse || [])
        } else {
            setData(
                props.dataSales.filter((item) => {
                    if (props.type === 'admin') {
                        return item?.staffType?.code === 'SALE_ADMIN'
                    } else {
                        return item?.staffType?.code === 'SALE'
                    }
                }) || [],
            )
        }
    }, [props.dataSales, props.type, props.dataWarehouse])

    const filteredData = useMemo(() => {
        if (!textSearch) {
            if (props.isHiddenTotal) {
                return data
            } else {
                return [{name: 'Tất cả', id: null}, ...data]
            }
        }
        if (props.isHiddenTotal) {
            return data.filter((item) => {
                return item.name
                    ?.toLowerCase()
                    .includes(textSearch.toLowerCase())
            })
        } else {
            return [
                {name: 'Tất cả', id: null},
                ...data.filter(
                    (item) =>
                        item.name
                            ?.toLowerCase()
                            .includes(textSearch.toLowerCase()) ||
                        (item.id && item.id.toString().includes(textSearch)),
                ),
            ]
        }
    }, [data, textSearch])

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.search}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType="search"
                            onChangeText={(text) => setTextSearch(text)}
                            onSubmitEditing={() => {}}
                            value={textSearch}
                        />
                    </View>
                </View>
                <FlatList
                    data={filteredData}
                    style={{flex: 1}}
                    scrollEnabled={true}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({item, index}) => (
                        <BaseTouchable
                            customStyle={[
                                styles.buttonContainer,
                                {
                                    padding: 12,
                                    borderColor:
                                        (item.id == props.selectedSale &&
                                            props.type == 'staff') ||
                                        (item.id == props.selectedSaleAdmin &&
                                            props.type == 'admin') ||
                                        (item.id == props.selectedWarehouse &&
                                            props.type == 'warehouse')
                                            ? '#F68B1E'
                                            : '#F5F5F5',
                                },
                            ]}
                            onPress={() => {
                                props.onSelectSale?.(item)
                            }}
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
                    )}
                />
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
        height: '100%',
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
    search: {
        flexDirection: 'row',
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 44,
        // marginHorizontal: 12,
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 6,
    },
    btnFilter: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.gray2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputSearch: {
        flex: 1,
        marginLeft: 12,
    },
    input: {
        height: 44,
    },
    history: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 12,
        alignItems: 'center',
        marginTop: 25.5,
    },
    txtHistory: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
    },
})

export default memo(SelectSaleSheet)
