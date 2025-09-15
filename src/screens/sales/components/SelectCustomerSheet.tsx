import {
    ic_calendar_new,
    ic_close_modal,
    ic_emptyIcon,
    icSearchTab,
} from '@/assets'
import {Colors, formatDate, HeightScreen, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useCallback, useEffect, useState, useRef} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'
import {TextInput} from 'react-native-gesture-handler'
import CustomerItemCard from './CustomerItemCard'
import {getCustomerSale} from '../helper'

interface Props {
    accountId: string
    showSelectCustomer: boolean
    onSelect: (item: any) => void
}

const SelectCustomerSheet: FC<Props> = (props) => {
    const {accountId} = props
    const [data, setData] = useState<any>([])
    const [page, setPage] = useState(0)
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const isFirstLoad = useRef(true)

    useEffect(() => {
        if (props.showSelectCustomer && isFirstLoad.current) {
            resetState()
        }
    }, [props.showSelectCustomer])

    useEffect(() => {
        if (!isFirstLoad.current) {
            loadData()
        }
    }, [page])

    const resetState = () => {
        setData([])
        setPage(0)
        setLoading(false)
        setHasMore(true)
        loadData(0)
        isFirstLoad.current = false
    }

    const loadData = (pg: number = page) => {
        if (loading || (!hasMore && pg !== 0)) return
        setLoading(true)
        getCustomerSale({saleId: accountId, page: pg, search}).then((res) => {
            if (res.status == 200 && res.response && res.response.items) {
                // For page 0, replace data completely; for other pages, append
                if (pg === 0) {
                    setData(res.response.items)
                } else {
                    // Filter out any duplicates before adding new items
                    const newItems = res.response.items.filter(
                        (newItem) =>
                            !data.some(
                                (existingItem) =>
                                    existingItem.id === newItem.id,
                            ),
                    )
                    setData((prevData) => [...prevData, ...newItems])
                }
                setHasMore(res.response.items.length > 0)
            }
            setLoading(false)
        })
    }

    const handleSearch = () => {
        resetState()
    }

    const handleLoadMore = () => {
        if (!loading && hasMore) {
            setPage((prevPage) => prevPage + 1)
        }
    }

    const ListEmptyComponent = useCallback(
        () => (
            <View
                style={{
                    flex: 1,
                    height: HeightScreen - 350,
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 12,
                }}
            >
                <BaseIcon source={ic_emptyIcon} size={48} />
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        marginTop: 8,
                        color: Colors.text2,
                    }}
                >
                    Không có dữ liệu
                </Text>
            </View>
        ),
        [],
    )

    return (
        <Actionsheet.Content style={{backgroundColor: 'white'}}>
            <View
                style={{
                    height: HeightScreen - 54,
                    width: WidthScreen,
                    backgroundColor: 'white',
                }}
            >
                <HStack
                    style={{
                        margin: 12,
                        height: 44,
                        backgroundColor: Colors.backgroundColor2,
                        padding: 12,
                        borderRadius: 22,
                        marginTop: 0,
                    }}
                >
                    <BaseIcon
                        size={16}
                        source={icSearchTab}
                        tintColor={Colors.text2}
                    />
                    <TextInput
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginLeft: 8,
                            flex: 1,
                            padding: 0,
                        }}
                        placeholder="Tìm kiếm"
                        placeholderTextColor={Colors.text2}
                        value={search}
                        onChangeText={setSearch}
                        onSubmitEditing={handleSearch}
                        autoCorrect={false}
                        autoComplete="off"
                    />
                </HStack>
                <FlatList
                    style={{flex: 1}}
                    data={data}
                    renderItem={({item}) => (
                        <CustomerItemCard
                            item={item}
                            onPress={() => props.onSelect(item)}
                        />
                    )}
                    ListEmptyComponent={ListEmptyComponent}
                    keyExtractor={(item) =>
                        item.id?.toString() ||
                        item.customerId?.toString() ||
                        Math.random().toString()
                    }
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        loading ? (
                            <View
                                style={{
                                    height: 50,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <Text>Loading...</Text>
                            </View>
                        ) : (
                            <View style={{height: 200}} />
                        )
                    }
                />
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({})

export default SelectCustomerSheet
