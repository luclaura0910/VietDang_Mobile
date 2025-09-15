import {ic_close_modal, icSearchTab} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import {FC, memo, useEffect, useState, useRef} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    Keyboard,
} from 'react-native'
import {TextInput} from 'react-native-gesture-handler'

interface Props {
    onPress: (item: any) => void
    onClose: () => void
    addressList: any[]
    selectedAddress?: string
    isOpen?: boolean
}

const SelectShippingAddressSheet: FC<Props> = (props) => {
    const {onPress, onClose, addressList, selectedAddress, isOpen} = props
    const [data, setData] = useState(addressList || [])
    const [filteredData, setFilteredData] = useState(addressList || [])
    const [search, setSearch] = useState('')
    const [selected, setSelected] = useState('')
    const searchInputRef = useRef(null)

    useEffect(() => {
        setData(addressList || [])
        setFilteredData(addressList || [])
    }, [addressList])

    useEffect(() => {
        if (isOpen) {
            setSearch('')
            setTimeout(() => {
                searchInputRef.current?.focus()
            }, 1000)
        }
    }, [isOpen])

    // Function to remove diacritics from Vietnamese text
    const removeDiacritics = (str) => {
        return str
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
    }

    useEffect(() => {
        // Don't filter if search is only spaces
        if (search.trim() === '') {
            setFilteredData(data)
            return
        }

        const searchWithoutDiacritics = removeDiacritics(
            search.trim().toLowerCase(),
        )

        const filtered = data.filter((item) => {
            const addressDetailWithoutDiacritics = removeDiacritics(
                (item.addressDetail || '').trim().toLowerCase(),
            )
            return addressDetailWithoutDiacritics.includes(
                searchWithoutDiacritics,
            )
        })

        setFilteredData(filtered)
    }, [search, data])

    // If there are no matching results, add the search text as a custom address
    const displayData =
        filteredData.length > 0
            ? filteredData
            : search.trim() !== ''
            ? [{addressDetail: search, isCustom: true}]
            : []
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Địa chỉ giao hàng</Text>
                    <BaseTouchable
                        onPress={() => {
                            onClose()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <HStack
                    style={{
                        height: 44,
                        backgroundColor: Colors.backgroundColor2,
                        padding: 12,
                        borderRadius: 22,
                        marginBottom: 10,
                    }}
                >
                    <BaseIcon
                        size={16}
                        source={icSearchTab}
                        tintColor={Colors.text2}
                    />
                    <TextInput
                        ref={searchInputRef}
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
                        autoCorrect={false}
                        autoComplete="off"
                        autoFocus={true}
                        clearButtonMode="while-editing"
                    />
                </HStack>
                <ScrollView>
                    <FlatList
                        data={displayData}
                        style={{flex: 1}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        ListFooterComponent={() => (
                            <View style={{height: 100}} />
                        )}
                        renderItem={({item, index}) => (
                            <BaseTouchable
                                customStyle={[
                                    styles.buttonContainer,
                                    {
                                        borderColor:
                                            selected === item.addressDetail
                                                ? '#F68B1E'
                                                : '#F5F5F5',
                                    },
                                ]}
                                onPress={() => onPress(item)}
                            >
                                <Text style={styles.txtTitle} numberOfLines={3}>
                                    {item.isCustom
                                        ? `${item.addressDetail}`
                                        : item.addressDetail}
                                </Text>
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
        flex: 1,
    },
    buttonContainer: {
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        padding: 12,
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
        height: '90%',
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

export default memo(SelectShippingAddressSheet)
