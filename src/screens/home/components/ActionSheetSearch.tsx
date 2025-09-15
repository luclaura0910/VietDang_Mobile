import {
    ic_eye,
    ic_hide_password,
    icArrowRight,
    icDelete,
    icSearchBottom,
} from '@/assets'

import {Colors, startFeature} from '@/common'
import {axiosInstance} from '@/core'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Authentication} from '@/core'
import {addString, clearStrings, selectedSearch} from '@/ducks/search'
import React, {useEffect, useState, useCallback, useMemo} from 'react'
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import PromotionSearchSection from './PromotionSearchSection'
import {getSuggestSearch} from '../helper'
const windowHeight = Dimensions.get('window').height
const windowWidth = Dimensions.get('window').width

interface ActionSheetSearchProps {
    onPress?(text?: string): void
    isOpen?: boolean
    customerId?: string | number
    hideSearch?: boolean
    onClose?(): void
    productsPromotion?: any[] // cant find interface
}
const ActionSheetSearch = (props: ActionSheetSearchProps) => {
    const {
        hideSearch = false,
        onClose,
        productsPromotion = [],
        isOpen,
        customerId,
    } = props
    const dispatch = useDispatch()
    const search = useSelector(selectedSearch)
    const [textSearch, setTextSearch] = useState('')
    const [showSuggestHistory, setShowSuggestHistory] = useState(true)
    const [suggestedProducts, setSuggestedProducts] = useState([])

    const isStaff = Authentication.getAuthn().accountType === 'STAFF'

    const onPressViewAllPromotionSearchSection = () => {
        onClose?.()
        startFeature({
            feature: 'SaleSearchDetail',
            params: {
                textSearch,
                isPromotion: 'true',
            },
        })
    }
    const fetchSuggestedProducts = useCallback(async () => {
        if (!customerId) return
        try {
            const {response} = await getSuggestSearch(customerId)

            if (response) {
                console.log('response', response)
                setSuggestedProducts(response)
            }
        } catch (error) {
            console.log('Error fetching suggested products:', error)
        }
    }, [customerId])

    useEffect(() => {
        if (!isStaff && Boolean(isOpen)) {
            fetchSuggestedProducts()
        }
    }, [isStaff, isOpen, customerId, fetchSuggestedProducts])

    const renderHistory = () => {
        return (
            <View style={styles.historyContainer}>
                {search?.map((item: any, index: number) => (
                    <BaseTouchable
                        customStyle={styles.itemSearch}
                        key={index}
                        onPress={() => props?.onPress?.(item)}
                    >
                        <Text>{item}</Text>
                    </BaseTouchable>
                ))}
            </View>
        )
    }

    const renderSuggest = useMemo(() => {
        return (
            <View style={styles.historyContainer}>
                {suggestedProducts.map((item: any, index: number) => (
                    <BaseTouchable
                        customStyle={styles.itemSuggest}
                        key={index}
                        onPress={() => {
                            props?.onPress?.(item.productName)
                        }}
                    >
                        <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            style={styles.suggestText}
                        >
                            {item.productName}
                        </Text>
                    </BaseTouchable>
                ))}
            </View>
        )
    }, [suggestedProducts, props])

    return (
        <ScrollView style={styles.container}>
            {!hideSearch && (
                <View style={styles.search}>
                    <BaseIcon source={icSearchBottom} size={16} />
                    <View style={styles.inputSearch}>
                        <TextInput
                            style={styles.input}
                            placeholder="Tìm kiếm"
                            returnKeyType="search"
                            onChangeText={(text) => setTextSearch(text)}
                            onSubmitEditing={() => {
                                if (!isStaff) {
                                    dispatch(addString(textSearch))
                                    props.onPress?.(textSearch)
                                    setTextSearch('')
                                }
                            }}
                            value={textSearch}
                        />
                    </View>

                    {textSearch && (
                        <BaseTouchable
                            customStyle={[
                                styles.btnFilter,
                                {backgroundColor: Colors.orange},
                            ]}
                            onPress={() => {
                                if (isStaff) {
                                    onClose?.()
                                    startFeature({
                                        feature: 'SaleSearchDetail',
                                        params: {
                                            textSearch,
                                        },
                                    })
                                } else {
                                    dispatch(addString(textSearch))
                                    props.onPress?.(textSearch)
                                    setTextSearch('')
                                }
                            }}
                        >
                            <BaseIcon source={icArrowRight} size={16} />
                        </BaseTouchable>
                    )}
                </View>
            )}

            <View style={styles.history}>
                <Text style={styles.txtHistory}>Lịch sử tìm kiếm</Text>
                <BaseTouchable
                    onPress={() => {
                        dispatch(clearStrings())
                    }}
                >
                    <BaseIcon source={icDelete} size={16} />
                </BaseTouchable>
            </View>
            {renderHistory()}
            {!isStaff && (
                <View style={styles.history}>
                    <Text style={styles.txtHistory}>Đề xuất tìm kiếm</Text>
                    <BaseTouchable
                        onPress={() =>
                            setShowSuggestHistory(!showSuggestHistory)
                        }
                    >
                        <BaseIcon
                            source={
                                showSuggestHistory ? ic_eye : ic_hide_password
                            }
                            size={16}
                        />
                    </BaseTouchable>
                </View>
            )}
            {showSuggestHistory && !isStaff && renderSuggest}
            {/* <SpecialSectionCard /> */}
            {isStaff && (
                <View>
                    {/* {<MostSearchSection />} */}
                    {
                        <PromotionSearchSection
                            productsPromotion={productsPromotion}
                            onCloseParent={onClose}
                            onPressViewAll={
                                onPressViewAllPromotionSearchSection
                            }
                        />
                    }
                </View>
            )}
        </ScrollView>
    )
}
const styles = StyleSheet.create({
    container: {
        height: windowHeight,
        width: windowWidth,
    },
    search: {
        flexDirection: 'row',
        backgroundColor: Colors.backgroundColor5,
        borderRadius: 100,
        height: 44,
        marginHorizontal: 12,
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
    itemSearch: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 38,
        backgroundColor: Colors.backgroundColor2,
        marginRight: 12,
        marginBottom: 12,
        alignSelf: 'center',
    },
    itemSuggest: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 38,
        backgroundColor: Colors.backgroundColor7,
        marginRight: 12,
        marginBottom: 12,
        alignSelf: 'center',
        maxWidth: '90%',
    },
    suggestText: {
        textAlign: 'center',
    },
    historyContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 12,
        paddingHorizontal: 12,
        paddingBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
    },
})
export default ActionSheetSearch
