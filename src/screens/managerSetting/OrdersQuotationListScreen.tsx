import {
    ic_arrow_orange,
    ic_close_modal,
    icFilter,
    icSearchBottom,
} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {OrderListTypeCode} from '@/core'
import {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {
    View,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    Keyboard,
    ScrollView,
} from 'react-native'
import OrderItemCard from './components/OrderItemCard'
import {Actionsheet} from 'native-base'
import ChipGroupList from './components/ChipGroupList'
import {useHistory} from './hooks'
import {green} from 'react-native-reanimated/lib/typescript/reanimated2/Colors'

const OrdersQuotationListScreen: FC = () => {
    const keyExtractor = useCallback((_, index) => `${index}`, [])
    const params = {
        type: 'InProgress',
    }
    const {data, onEndReached, onMomentumScrollBegin} = useHistory(params)
    const [searchFocus, setSearchFocus] = useState(false)
    const searchInputRef = useRef(null)
    const [textSearch, setTextSearch] = useState('')
    const [lastSearchText, setLastSearchText] = useState('')
    const [showFilter, setShowFilter] = useState(false)

    const filterOrderCartType = ['Tất cả', 'Đơn hàng chính', 'Đơn hàng soạn hộ']
    const filterCategories = [
        'Tất cả',
        'Chỉnh nha',
        'Dịch vụ',
        'Dụng cụ',
        'Implant',
        'Phụ tùng lab',
        'Phụ tùng thiết bị',
        'Vật liệu',
    ]

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setSearchFocus(true)
            },
        )
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardWillHide',
            () => {
                setSearchFocus(false)
            },
        )

        return () => {
            keyboardDidShowListener.remove()
            keyboardDidHideListener.remove()
        }
    }, [])

    const searchOrders = () => {
        Keyboard.dismiss
        setTextSearch(textSearch)
        setLastSearchText(textSearch)
    }

    const renderItem = ({item}) => {
        // const {title, listCart} = item
        return <OrderItemCard item={item} />
    }

    const renderFilterSheet = () => {
        return (
            <Actionsheet
                isOpen={showFilter}
                onClose={() => {
                    setShowFilter(false)
                }}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={[styles.sheetWrapper, {gap: 10}]}>
                        <ScrollView>
                            <View style={styles.sheetHeader}>
                                <Text style={styles.sheetTitle}>Bộ lọc</Text>
                                <BaseTouchable
                                    onPress={() => setShowFilter(false)}
                                    customStyle={styles.closeButton}
                                >
                                    <BaseIcon
                                        source={ic_close_modal}
                                        size={24}
                                    />
                                </BaseTouchable>
                            </View>
                            <View style={{height: 16}} />
                            <Text>Loại đơn hàng</Text>
                            {/* TODO: implement selection change */}
                            <View style={{height: 8}} />
                            <ChipGroupList
                                data={filterOrderCartType}
                                onChangeSelection={(index) => alert(index)}
                            />
                            <View style={{height: 12}} />
                            <View
                                style={{
                                    backgroundColor: Colors.backgroundColor2,
                                    height: 1,
                                    marginTop: 4,
                                    marginBottom: 8,
                                }}
                            />
                            <View style={{height: 12}} />
                            <Text>Ngành hàng</Text>
                            {/* TODO: implement selection change */}
                            <View style={{height: 8}} />
                            <ChipGroupList
                                data={filterCategories}
                                onChangeSelection={(index) => alert(index)}
                            />
                            <View style={{height: 12}} />
                            <View
                                style={{
                                    backgroundColor: Colors.backgroundColor2,
                                    height: 1,
                                    marginTop: 4,
                                    marginBottom: 8,
                                }}
                            />
                            <View
                                style={{
                                    marginVertical: 12,
                                    flexDirection: 'row',
                                    gap: 12,
                                }}
                            >
                                <View
                                    style={{
                                        flex: 1,
                                        flexDirection: 'column',
                                        gap: 4,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '400',
                                            color: Colors.text2,
                                        }}
                                    >
                                        Ngày bắt đầu
                                    </Text>
                                    <View
                                        style={{
                                            height: 36,
                                            borderRadius: 8,
                                            borderColor: Colors.border2,
                                            borderWidth: 1,
                                        }}
                                    ></View>
                                </View>
                                <View
                                    style={{
                                        flex: 1,
                                        flexDirection: 'column',
                                        gap: 4,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '400',
                                            color: Colors.text2,
                                        }}
                                    >
                                        Ngày kết thúc
                                    </Text>
                                    <View
                                        style={{
                                            height: 36,
                                            borderRadius: 8,
                                            borderColor: Colors.border2,
                                            borderWidth: 1,
                                        }}
                                    ></View>
                                </View>
                            </View>
                            {/* React Native Date Picker go here */}
                            <View
                                style={{
                                    backgroundColor: Colors.backgroundColor2,
                                    height: 1,
                                    marginTop: 4,
                                    marginBottom: 8,
                                }}
                            />
                            <View
                                style={{
                                    paddingTop: 12,
                                    flexDirection: 'row',
                                    gap: 12,
                                }}
                            >
                                <BaseTouchable
                                    style={[
                                        styles.bottomButton,
                                        {
                                            backgroundColor:
                                                Colors.backgroundColor2,
                                        },
                                    ]}
                                >
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '500',
                                            color: Colors.text3,
                                        }}
                                    >
                                        Đặt lại
                                    </Text>
                                </BaseTouchable>
                                <BaseTouchable
                                    style={[
                                        styles.bottomButton,
                                        {backgroundColor: Colors.orange},
                                    ]}
                                >
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '500',
                                            color: Colors.white,
                                        }}
                                    >
                                        Lọc
                                    </Text>
                                </BaseTouchable>
                            </View>
                        </ScrollView>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    return (
        <>
            <View style={styles.searchAndFilterContainer}>
                {/* <Text style={{backgroundColor: 'green', textAlign: 'center', alignSelf: 'center'}}>Filter</Text> */}
                <BaseTouchable
                    customStyle={styles.buttonContainer}
                    onPress={() => setShowFilter(true)}
                >
                    <BaseIcon
                        source={icFilter}
                        width={18}
                        height={18}
                        size={36}
                    ></BaseIcon>
                </BaseTouchable>
                <View
                    style={[
                        styles.search,
                        {display: searchFocus ? 'flex' : 'none'},
                    ]}
                >
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            ref={searchInputRef}
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType="search"
                            onChangeText={(text) => setTextSearch(text)}
                            onSubmitEditing={searchOrders}
                            // value={textSearch}
                            selectionColor={Colors.orange2}
                            value={textSearch}
                        />
                    </View>
                    {searchFocus && textSearch !== lastSearchText && (
                        <BaseIcon source={ic_arrow_orange} size={20} />
                    )}
                </View>
                {searchFocus ? (
                    <></>
                ) : (
                    <BaseTouchable
                        customStyle={styles.buttonContainer}
                        onPress={() => {
                            setSearchFocus(true)
                            searchInputRef.current?.focus()
                        }}
                    >
                        <BaseIcon source={icSearchBottom} size={18} />
                    </BaseTouchable>
                )}
            </View>
            <FlatList
                style={styles.container}
                data={data || []}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                // onRefresh={getAllCartFromBE}
                refreshing={false}
                contentContainerStyle={styles.contentContainerStyle}
            />
            {renderFilterSheet()}
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
        backgroundColor: Colors.backgroundColor3,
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
        shadowRadius: 1,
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

export default memo(OrdersQuotationListScreen)
