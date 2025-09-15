import React from 'react'
import { ic_arrow_orange, ic_no_data, icFilter, icSearchBottom } from "@/assets";
import { Colors, formatDate} from "@/common";
import BaseIcon from "@/components/baseIcon/BaseIcon";
import BaseTouchable from "@/components/baseTouchable/BaseTouchable";
import { FC, memo, useCallback, useEffect, useRef, useState } from "react";
import { View, FlatList, StyleSheet, Text, TextInput, Keyboard } from "react-native";
import useContracts from "./hooks/useContracts";
import OrderFilterSheet from "./components/OrderFilterSheet";


const ContractListScreen: FC = () => {
    const keyExtractor = useCallback((_, index) => `${index}`, [])
    const {data, setFilterKeep, filterValue} = useContracts()
    const [searchFocus, setSearchFocus] = useState(false)
    const searchInputRef = useRef(null)
    const [textSearch, setTextSearch] = useState('');
    const [lastSearchText, setLastSearchText] = useState('');
    const [showFilter, setShowFilter] = useState(false);

    /*
    const filterStatuses = {selectedIndex: 0, list: ['Đang chờ', 'Đã gửi', 'Đã xác nhận']}
    const filterOrderCartType = {selectedIndex: 0, list: ['Đơn hàng chính', 'Đơn hàng soạn hộ']}
    const filterCategories = {selectedIndex: 0, list: ['Chỉnh nha', 'Dịch vụ', 'Dụng cụ', 'Implant', 'Phụ tùng lab', 'Phụ tùng thiết bị', 'Vật liệu']}
    */

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
            setSearchFocus(true)
        })
        const keyboardDidHideListener = Keyboard.addListener('keyboardWillHide', () => {
            setSearchFocus(false)
        })

        return () => {
            keyboardDidShowListener.remove()
            keyboardDidHideListener.remove()
        }
    }, []);

    const searchOrders = () => {
        Keyboard.dismiss
        setTextSearch(textSearch)
        setLastSearchText(textSearch)
        setFilterKeep({...filterValue, q: [textSearch || '']})
    };

    const onFilterChanged = (data) => {
        setShowFilter(false)
        setFilterKeep({...filterValue, 
            startTime: data.startDate?.toISOString() ?? null, 
            endTime: data.endDate?.toISOString() ?? null})
    }

    const renderFilterSheet = () => {
        return (
                <OrderFilterSheet 
                    isOpen={showFilter}
                    onPressedClose={() => setShowFilter(false)}
                    // orderStatus={filterStatuses}
                    // cartType={filterOrderCartType}
                    // categories={filterCategories}
                    onFilterSubmit={onFilterChanged}
                />
        )
    }

    const renderItem = ({item}) => {
        return (
            <View style={{flex: 1}}>
                <View style={[styles.itemContainer, {gap: 16}]}>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={styles.txtContract}>Số hợp đồng: </Text>
                        <Text style={styles.txtContract}>{item.code ? `#${item.code}` : 'Đang cập nhật'}</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={styles.txtSignDate}>Ngày ký: </Text>
                        <Text style={styles.txtSignDate}>
                            {item.signDate ? formatDate(item.signDate).toUpperCase() : 'Đang cập nhật'}
                        </Text>
                    </View>
                </View>
                <Text style={[styles.txtStatus, styles.statusContainer]}>{item.contractStatus}</Text>
            </View>
        ) 
    }

    const renderEmpty = () => {
        return (
            <View style={{height: 200, alignItems: 'center', justifyContent: 'center'}}>
                <BaseIcon source={ic_no_data} size={200} />
            </View>
        )
    }

    return (
        <>
            <View style={styles.searchAndFilterContainer}>
                {/* <Text style={{backgroundColor: 'green', textAlign: 'center', alignSelf: 'center'}}>Filter</Text> */}
                <BaseTouchable 
                    customStyle={styles.buttonContainer}
                    onPress={() => setShowFilter(true)}>
                    <BaseIcon source={icFilter} width={18} height={18} size={36}>

                    </BaseIcon>
                </BaseTouchable>
                <View style={[styles.search, {display: (searchFocus || lastSearchText) ? 'flex' : 'none'}]}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            ref={searchInputRef}
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType='search'
                            onChangeText={(text) => setTextSearch(text)}
                            onSubmitEditing={searchOrders}
                            // value={textSearch}
                            selectionColor={Colors.orange2}
                            value={textSearch}
                        />
                    </View>
                    { (searchFocus && textSearch !== lastSearchText) 
                    && <BaseTouchable onPress={searchOrders}>
                        <BaseIcon source={ic_arrow_orange} size={20}/>
                    </BaseTouchable>}
                </View>
                {
                    (searchFocus || lastSearchText)
                    ? <></>
                    : <BaseTouchable 
                        customStyle={styles.buttonContainer} 
                        onPress={() => {
                            setSearchFocus(true)
                            searchInputRef.current?.focus() 
                        }}>
                        <BaseIcon source={icSearchBottom}  size={18} />
                    </BaseTouchable>
                }
            </View>
            <FlatList
                style={styles.container}
                data={data || []}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                refreshing={false}
                contentContainerStyle={styles.contentContainerStyle}
                // onEndReached={onEndReached}
                // onMomentumScrollBegin={onMomentumScrollBegin}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={renderEmpty}
            />
            {renderFilterSheet()}
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    searchAndFilterContainer: {
        flex: 1,
        flexDirection: 'row-reverse',
        gap: 24,
        alignItems: 'center',
        marginTop: 8,
        paddingHorizontal: 12,
        height: 44,
        maxHeight: 44,
    },
    buttonContainer: {
        width: 36, 
        height: 36, 
        alignItems: 'center', 
        justifyContent: 'center', 
        borderRadius: 18, 
        borderWidth: 0.5, 
        borderColor: Colors.backgroundColor2, 
        backgroundColor: Colors.backgroundColor3
    },
    inputSearch: {
        flex: 1,
        marginLeft: 12,
    },
    search: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 38,
        alignItems: 'center',
        paddingLeft: 12,
        paddingRight: 6,
    },
    input: {
        height: 44,
    },
    itemContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white, 
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 12, 
        borderRadius: 12, 
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1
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
        gap: 12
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
        flexWrap: 'wrap'
    },
    contentContainerStyle: {
        paddingBottom:  100
    },
    bottomButton: {
        flex: 1, 
        height: 44, 
        borderRadius: 12, 
        justifyContent: 'center', 
        alignItems: 'center'
    },
    txtStatus: {
        color: Colors.success,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.success,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    statusContainer: {
        flexGrow: 0,
        position: 'absolute',
        top: 16,
        right: 20,
    },
    txtContract: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3
    },
    txtSignDate: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2
    }
})

export default memo(ContractListScreen)