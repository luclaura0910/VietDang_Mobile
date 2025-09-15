import {
    ic_arrow_down,
    ic_arrow_orange,
    ic_no_data,
    icFilter,
    icSearchBottom,
} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {OrderListTypeCode} from '@/core'
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {
    FlatList,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'
import {getCategories, getDisplayGroup} from '../home/helper'
import OrderFilterSheet from './components/OrderFilterSheet'
import OrderItemCard from './components/OrderItemCard'
import {useHistory} from './hooks'
import {Actionsheet} from 'native-base'
import SelectStatusSheet from '../sales/components/SelectStatusSheet'

interface Props {
    orderTypeCode: keyof typeof OrderListTypeCode
}

const OrdersListScreen: FC<Props> = (orderType) => {
    const keyExtractor = useCallback((_, index) => `${index}`, [])
    const params = {
        type: orderType?.orderTypeCode,
    }

    const {
        data,
        onEndReached,
        onMomentumScrollBegin,
        setFilterKeep,
        filterValue,
    } = useHistory(params)
    const [searchFocus, setSearchFocus] = useState(false)
    const searchInputRef = useRef(null)
    const [textSearch, setTextSearch] = useState('')
    const [lastSearchText, setLastSearchText] = useState('')
    const [showFilter, setShowFilter] = useState(false)
    const [prevFilter, setPrevFilter] = useState<any>({
        cartTypeIndex: null,
        categoryIndex: null,
    })

    const filterOrderCartType = {
        selectedIndex: 0,
        list: ['Đơn hàng chính', 'Đơn hàng soạn hộ'],
    }
    const [filterCategories, setFilterCategories] = useState({
        selectedIndex: 0,
        list: [],
    })

    const [displayGroup, setDisplayGroup] = useState<any>([])
    const [showSelectStatus, setShowSelectStatus] = useState(false)
    const [currentStatus, setCurrentStatus] = useState<string>('Tất cả')
    const [selectedIndex, setSelectedIndex] = useState(0)

    useEffect(() => {
        // getDisplayGroup((dGroup) => {
        //     const ARR = dGroup.filter((item) => item.isMain)
        //     setDisplayGroup(ARR)
        //     setFilterCategories({
        //         selectedIndex: 0,
        //         list: ARR.map((i) => i.name),
        //     })
        // })

        getCategories((categories) => {
            console.log('categoriessss', categories)
            const ARR = categories
            setDisplayGroup(ARR)
            setFilterCategories({
                selectedIndex: 0,
                list: ARR.map((i) => i.name),
            })
        })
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
        setFilterKeep({...filterValue, q: [textSearch || '']})
    }

    const renderSelectStatus = () => {
        return (
            <Actionsheet
                isOpen={showSelectStatus}
                onClose={() => {
                    setShowSelectStatus(false)
                }}
            >
                <SelectStatusSheet
                    selectedIndex={selectedIndex}
                    onSelectIndex={(index, item) => {
                        onSelectNewStatus(index, item)
                        setSelectedIndex(index)
                        setShowSelectStatus(false)
                    }}
                    onClose={() => setShowSelectStatus(false)}
                />
            </Actionsheet>
        )
    }

    const onSelectNewStatus = (index, item) => {
        let orderStatus: string = ''

        switch (index) {
            case 1:
                orderStatus = `BugCanXuLy`
                break
            case 2:
                orderStatus = `ChoDongBoS1SAP`
                break
            case 3:
                orderStatus = `DaDongBoS1SAP`
                break
            case 4:
                orderStatus = `Cancel`
                break
            // case 5:
            //     orderStatus = `&customerDemandStatuses=RE_TRACKED,INHERITED,TRACKED,DERIVED`
            //     break
            // case 6:
            //     orderStatus = `&customerDemandStatuses=CANCEL_TRACKED`
            //     break
            default:
                orderStatus = ''
                break
        }
        setCurrentStatus(item)
        setFilterKeep({...filterValue, orderStatus: orderStatus, page: 0})
    }

    const onFilterChanged = (data) => {
        // TODO: MAIN / PICK
        setShowFilter(false)

        // case tất cả ở loại đơn hàng và không ở ngành hàng log ra thấy value = null
        // ! làm theo logic cũ (Không sửa đổi logic search)
        const filters = {
            cartTypeIndex:
                data.cartTypeIndex === null ? 0 : data.cartTypeIndex + 1,
            categoryIndex:
                data.categoryIndex === null ? 0 : data.categoryIndex + 1,
            startDate: data.startDate,
            endDate: data.endDate,
        }
        setPrevFilter(filters)
        setFilterKeep({
            ...filterValue,
            baseCartType:
                data.cartTypeIndex !== null && data.cartTypeIndex > -1
                    ? data.cartTypeIndex === 0
                        ? 'MAIN'
                        : 'PICK'
                    : null,
            dateFrom: data.startDate
                ? new Date(data.startDate).toISOString()
                : null,
            dateTo: data.endDate
                ? new Date(
                      new Date(data.endDate).getTime() +
                          24 * 60 * 60 * 1000 -
                          1,
                  ).toISOString()
                : null,
            categoryId:
                data.categoryIndex > -1
                    ? displayGroup[data.categoryIndex]?.id
                    : null,
        })
    }

    const renderItem = ({item}) => {
        // const {title, listCart} = item
        return <OrderItemCard item={item} />
    }

    const renderEmpty = () => {
        return (
            <View
                style={{
                    height: 200,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <BaseIcon source={ic_no_data} size={200} />
            </View>
        )
    }

    const renderFilterSheet = () => {
        return (
            <OrderFilterSheet
                isOpen={showFilter}
                onPressedClose={() => setShowFilter(false)}
                // orderStatus={filterStatuses}
                cartType={filterOrderCartType}
                categories={filterCategories}
                onFilterSubmit={onFilterChanged}
                initFilter={prevFilter}
            />
        )
    }

    if (orderType?.orderTypeCode === 'CONTRACT') {
        return (
            <View>
                <Text
                    style={{
                        textAlign: 'center',
                        marginTop: 16,
                    }}
                >
                    Đang phát triển
                </Text>
            </View>
        )
    }

    return (
        <>
            <View style={styles.searchAndFilterContainer}>
                {/* <Text style={{backgroundColor: 'green', textAlign: 'center', alignSelf: 'center'}}>Filter</Text> */}
                <View
                    style={{
                        flexDirection: 'row',
                        flex: 1,
                        justifyContent: 'flex-end',
                    }}
                >
                    <View
                        style={[
                            styles.search,
                            {
                                display:
                                    searchFocus || lastSearchText
                                        ? 'flex'
                                        : 'none',
                            },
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
                            <BaseTouchable onPress={searchOrders}>
                                <BaseIcon source={ic_arrow_orange} size={20} />
                            </BaseTouchable>
                        )}
                    </View>
                    {searchFocus || lastSearchText ? (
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
                </View>
                <BaseTouchable
                    customStyle={[
                        {
                            flexDirection: 'row',
                            height: 32,
                            borderRadius: 16,
                            backgroundColor: '#EAEAEA',
                            paddingHorizontal: 8,
                            alignItems: 'center',
                            justifyContent: 'center',
                        },
                    ]}
                    onPress={() => setShowSelectStatus(true)}
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            lineHeight: 18,
                            margin: 4,
                        }}
                    >
                        {`Trạng thái: ${currentStatus}`}
                    </Text>
                    <BaseIcon source={ic_arrow_down} size={6} />
                </BaseTouchable>
            </View>
            <FlatList
                style={styles.container}
                data={data || []}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                // onRefresh={getAllCartFromBE}
                refreshing={false}
                contentContainerStyle={styles.contentContainerStyle}
                onEndReached={onEndReached}
                onMomentumScrollBegin={onMomentumScrollBegin}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={() => renderEmpty()}
            />
            {renderFilterSheet()}
            {renderSelectStatus()}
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

export default memo(OrdersListScreen)
