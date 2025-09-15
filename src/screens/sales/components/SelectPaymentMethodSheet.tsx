import {ic_calendar_new, ic_close_modal, icSearchTab} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useEffect, useState, useRef} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'
import {TextInput} from 'react-native-gesture-handler'
import {getPaymentMethod} from '../helper'

interface Props {
    onPress: (item: any) => void
    onClose: () => void
    paymentMethod: any
    isOpen?: boolean
}

const SelectPaymentMethodSheet: FC<Props> = (props) => {
    const {onPress, onClose, paymentMethod, isOpen} = props
    const [data, setData] = useState([])
    const [filteredData, setFilteredData] = useState([])
    const [search, setSearch] = useState('')
    const [selected, setSelected] = useState(paymentMethod)
    const searchInputRef = useRef(null)
    useEffect(() => {
        getPaymentMethod()
            .then((res) => {
                if (res.status === 200) {
                    const sortedData = res.response.sort((a, b) => {
                        if (a.id === 69) return -1
                        if (b.id === 69) return 1
                        return 0
                    })
                    setData(sortedData)
                    setFilteredData(sortedData)
                }
            })
            .catch((error) => {
                console.log('error', error)
            })
    }, [])

    useEffect(() => {
        if (isOpen) {
            searchInputRef.current?.focus()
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
        if (data.length > 0) {
            // Don't filter if search is only spaces
            if (search.trim() === '') {
                setFilteredData(data)
                return
            }

            const searchWithoutDiacritics = removeDiacritics(
                search.trim().toLowerCase(),
            )

            const filtered = data.filter((item) => {
                const nameWithoutDiacritics = removeDiacritics(
                    item.name.trim().toLowerCase(),
                )
                return nameWithoutDiacritics.includes(searchWithoutDiacritics)
            })

            setFilteredData(filtered)
        }
    }, [search, data])
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>
                        Phương thức thanh toán
                    </Text>
                    <BaseTouchable
                        onPress={() => {
                            props.onClose()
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
                    />
                </HStack>
                <ScrollView>
                    <FlatList
                        data={filteredData}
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
                                            selected.id == item.id
                                                ? '#F68B1E'
                                                : '#F5F5F5',
                                    },
                                ]}
                                onPress={() =>
                                    // console.log(`Selected status: ${item}`)
                                    onPress(item)
                                }
                            >
                                <Text style={styles.txtTitle} numberOfLines={2}>
                                    {item.name}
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

export default memo(SelectPaymentMethodSheet)
