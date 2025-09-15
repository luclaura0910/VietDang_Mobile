import {
    ic_arrow_down,
    ic_close_modal,
    ic_folder_no_data,
    icInfo,
    icMinimize,
    line1,
    line2,
} from '@/assets'
import {Colors, formatCurrency, rootNavigation, showToast} from '@/common'
import {BaseImage, QuantityButton} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {saleDraftOrderActions} from '@/ducks/SaleDraftOrder'
import Header from '@/screens/setting/components/Header'
import {INavigatorProps} from '@/types/navigatorProps'
import {Actionsheet, HStack} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {View, FlatList, StyleSheet, Text, ScrollView} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useDispatch} from 'react-redux'
import {getAllCartFromBE, updateCartItemWithValue} from '../helper'

enum ItemObligatoryType {
    ObligatoryOne = 1,
    ObligatoryMany = 2,
    NonObligatoryOne = 3,
    NonObligatoryMany = 4,
}

const obligatoryColor = (obType: ItemObligatoryType) => {
    switch (obType) {
        case ItemObligatoryType.ObligatoryOne:
            return '#DC3545'
        case ItemObligatoryType.ObligatoryMany:
            return '#DC3545'
        case ItemObligatoryType.NonObligatoryOne:
            return Colors.text3
        case ItemObligatoryType.NonObligatoryMany:
            return Colors.text3
    }
}

const obligatoryName = (obType: ItemObligatoryType, name: string) => {
    switch (obType) {
        case ItemObligatoryType.ObligatoryOne:
            // return '*Bắt buộc, mua 1'
            return `*${name}`
        case ItemObligatoryType.ObligatoryMany:
            // return '*Bắt buộc, mua nhiều'
            return `*${name}`
        case ItemObligatoryType.NonObligatoryOne:
            // return 'Không bắt buộc, mua 1'
            return name
        case ItemObligatoryType.NonObligatoryMany:
            // return 'Không bắt buộc, mua nhiều'
            return name
    }
}
const obligatoryDesc = (obType: ItemObligatoryType) => {
    switch (obType) {
        case ItemObligatoryType.ObligatoryOne:
            return 'Bắt buộc mua ít nhất 1 sản phẩm'
        case ItemObligatoryType.ObligatoryMany:
            return 'Bắt buộc mua ít nhất 1 sản phẩm, có thể chọn nhiều'
        case ItemObligatoryType.NonObligatoryOne:
            return 'Không bắt buộc, chọn tối đa 1 sản phẩm'
        case ItemObligatoryType.NonObligatoryMany:
            return 'Không bắt buộc, có thể chọn nhiều sản phẩm'
    }
}

const CartItemBundleNew: FC<INavigatorProps> = ({navigator, params}) => {
    const {item, subOptionItems, groupSelectedIndex, cartId} = params

    const [selectedPost, setSelectedPost] = useState<any | null>(null)
    const [data, setData] = useState<any>([])
    const [expandingArray, setExpandingArray] = useState<boolean[]>([])
    const [selectedIndex, setSelectedIndex] = useState<number>(
        groupSelectedIndex || 0,
    )

    const [isShowSelectProductSheet, setIsShowSelectProductSheet] =
        useState(false)

    const dispatch = useDispatch()

    useEffect(() => {
        if (item) {
            const postType = item.postType.code
            if (postType == 'COMBO' || postType == 'SINGLE') {
                mappingData(item, subOptionItems)
            } else {
                const selectedItem = item.subCartItems[selectedIndex]
                const selectedSubOptions = selectedItem.subCartItems.filter(
                    (element) => {
                        if (element.postType.code === 'SUB_OPTION')
                            return element
                    },
                )
                mappingData(selectedItem, selectedSubOptions)
            }
        }
    }, [])

    const mappingData = (post, subOptionArray) => {
        const obligatoryOne: any[] = []
        const obligatoryMany: any[] = []
        const nonObligatoryOne: any[] = []
        const nonObligatoryMany: any[] = []
        let ooName: string = ''
        let omName: string = ''
        let nooName: string = ''
        let nomName: string = ''
        const expanding: boolean[] = []

        subOptionArray.forEach((element) => {
            if (element.subOptionType) {
                console.log(
                    'hungdq',
                    element.subOptionType.id,
                    element.subOptionType.code,
                )
                if (element.isObligatory) {
                    if (element.subOptionType.code === 'RADIOBOX') {
                        obligatoryOne.push(...element.subCartItems)
                        expanding.push(true)
                        ooName = element.name
                    } else {
                        obligatoryMany.push(...element.subCartItems)
                        expanding.push(true)
                        omName = element.name
                    }
                } else {
                    if (element.subOptionType.code === 'RADIOBOX') {
                        nonObligatoryOne.push(...element.subCartItems)
                        expanding.push(true)
                        nooName = element.name
                    } else {
                        nonObligatoryMany.push(...element.subCartItems)
                        expanding.push(true)
                        nomName = element.name
                    }
                }
                /*
                if (element.subOptionType.id === ItemObligatoryType.ObligatoryOne) {
                    obligatoryOne.push(...element.subCartItems)
                    expanding.push(true)
                }
                else if (element.subOptionType.id === ItemObligatoryType.ObligatoryMany) {
                    obligatoryMany.push(...element.subCartItems)
                    expanding.push(true)
                }
                else if (element.subOptionType.id === ItemObligatoryType.NonObligatoryOne) {
                    nonObligatoryOne.push(...element.subCartItems)
                    expanding.push(true)
                }
                else if (element.subOptionType.id === ItemObligatoryType.NonObligatoryMany) {
                    nonObligatoryMany.push(...element.subCartItems)
                    expanding.push(true)
                }
                    */
            }
        })

        const mappedData: any[] = []
        if (obligatoryOne.length > 0) {
            mappedData.push({
                type: ItemObligatoryType.ObligatoryOne,
                name: ooName,
                items: obligatoryOne,
                hidden: false,
            })
        }
        if (obligatoryMany.length > 0) {
            mappedData.push({
                type: ItemObligatoryType.ObligatoryMany,
                name: omName,
                items: obligatoryMany,
                hidden: false,
            })
        }
        if (nonObligatoryOne.length > 0) {
            mappedData.push({
                type: ItemObligatoryType.NonObligatoryOne,
                name: nooName,
                items: nonObligatoryOne,
                hidden: false,
            })
        }
        if (nonObligatoryMany.length > 0) {
            mappedData.push({
                type: ItemObligatoryType.NonObligatoryMany,
                name: nomName,
                items: nonObligatoryMany,
                hidden: false,
            })
        }
        setSelectedPost(post)
        setData(mappedData)
        setExpandingArray(expanding)
    }

    const renderInfoType = (item) => {
        const isObligatory = item.isObligatory
        const isSelect1 = item.subPost.subOptionType?.id === 1 || false
        if (isObligatory) {
            return (
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                        marginLeft: 4,
                    }}
                >
                    Bắt buộc, {isSelect1 ? 'Mua 1' : 'Mua nhiều'}
                </Text>
            )
        } else {
            return (
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: '400',
                        color: Colors.text2,
                        marginLeft: 4,
                    }}
                >
                    Không bắt buộc, {isSelect1 ? 'Mua 1' : 'Mua nhiều'}
                </Text>
            )
        }
    }

    const callPutCart = (element, value) => {
        updateCartItemWithValue(element.cartItemId, value)
            .then((res) => {})
            .catch((error) => {
                showToast({
                    status: 'error',
                    description: error.error_message || 'Đã có lỗi xảy ra',
                })
            })
    }

    const renderItem2 = ({item, index}) => {
        return (
            <View style={{padding: 12, justifyContent: 'flex-start', gap: 0}}>
                <View style={{gap: 4}}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                fontWeight: '500',
                                color: obligatoryColor(item.type),
                            }}
                        >
                            {`${obligatoryName(item.type, item.name)}`}
                        </Text>
                        <BaseTouchable onPress={() => {}}>
                            <BaseIcon
                                source={
                                    expandingArray[index] ? icMinimize : icInfo
                                }
                                size={20}
                            />
                        </BaseTouchable>
                    </View>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingRight: 12,
                            gap: 4,
                        }}
                    >
                        <BaseIcon source={icInfo} size={12} />
                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: '400',
                                color: Colors.text2,
                            }}
                            numberOfLines={2}
                        >
                            {`${obligatoryDesc(item.type)}`}
                        </Text>
                    </View>
                </View>
                <View style={{height: 8}} />
                {item.items.map((element, index) => {
                    const newArr = [...(item.items || [])]
                    const isLast =
                        newArr?.length === 1 || newArr?.length - 1 === index
                    const {postQuantity, maxQuantity} = element || {}
                    return (
                        <View
                            key={index}
                            style={{
                                height: 64,
                                flexDirection: 'row',
                            }}
                        >
                            <View
                                style={{
                                    width: 50,
                                    height: 64,
                                    paddingLeft: 4,
                                }}
                            >
                                <BaseImage
                                    source={isLast ? line1 : line2}
                                    style={{
                                        width: 34,
                                        height: isLast ? 40 : 65,
                                        marginLeft: isLast ? 2 : 0,
                                    }}
                                    resizeMode="cover"
                                />
                            </View>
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
                                        paddingHorizontal: 0,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '600',
                                            color: Colors.text3,
                                        }}
                                        numberOfLines={1}
                                    >
                                        {element.name}
                                    </Text>
                                    <View
                                        style={{
                                            marginTop: 4,
                                            flexDirection: 'row',
                                            width: '100%',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                gap: 16,
                                                width: '100%',
                                                flexShrink: 1,
                                            }}
                                        >
                                            <View style={{}}>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    ĐVT
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    {
                                                        element
                                                            .productInventoryUnit
                                                            .name
                                                    }
                                                </Text>
                                            </View>
                                            {/* <View>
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
                                                        {
                                                            element.productInventoryNumber || 'N/A'
                                                        }
                                                    </Text>
                                                </View> */}
                                            {/* <View>
                                                    <Text
                                                        style={
                                                            styles.txtTitleItem
                                                        }
                                                    >
                                                        SL
                                                    </Text>
                                                    <Text
                                                        style={
                                                            styles.txtSubTitleItem
                                                        }
                                                    >
                                                        {postQuantity ?? 0}
                                                    </Text>
                                                </View> */}
                                        </View>
                                    </View>
                                </View>
                                <View
                                    style={{
                                        alignItems: 'flex-end',
                                        justifyContent: 'flex-end',
                                        flexGrow: 1,
                                        height: '100%',
                                        gap: 8,
                                    }}
                                >
                                    <QuantityButton
                                        value={postQuantity}
                                        max={maxQuantity || 9999}
                                        onChange={(value, type) => {
                                            callPutCart(element, value)
                                        }}
                                    />
                                    <Text
                                        style={[
                                            styles.txtSubTitleItem,
                                            {color: Colors.orange},
                                        ]}
                                    >
                                        {formatCurrency(
                                            element.finalPrice || 0,
                                        )}
                                    </Text>
                                </View>
                            </HStack>
                        </View>
                    )
                })}
            </View>
        )
    }

    const renderSelectProductSheet = () => {
        return (
            <Actionsheet
                isOpen={isShowSelectProductSheet}
                onClose={() => {
                    setIsShowSelectProductSheet(false)
                }}
            >
                <SelectProductSheet
                    onSelect={(index) => {
                        // setSelectedPost(item.subPost)
                        setSelectedIndex(index)
                        const selectedItem = item.subCartItems[index]
                        const selectedSubOptions =
                            selectedItem.subCartItems.filter((element) => {
                                if (element.postType.code === 'SUB_OPTION')
                                    return element
                            })
                        mappingData(selectedItem, selectedSubOptions)
                        setIsShowSelectProductSheet(false)
                    }}
                    selected={selectedIndex}
                    onClose={() => {
                        setIsShowSelectProductSheet(false)
                    }}
                    data={item.subCartItems}
                />
            </Actionsheet>
        )
    }

    const renderRowSeparator = () => {
        return (
            <View
                style={{
                    height: 1,
                    marginHorizontal: 12,
                    backgroundColor: Colors.backgroundColor2,
                }}
            />
        )
    }

    const renderEmpty = () => {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 12,
                }}
            >
                <BaseIcon source={ic_folder_no_data} size={48} />
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '500',
                        color: Colors.text2,
                    }}
                >
                    Không có sản phẩm mua kèm
                </Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={{height: 12}} />
            <Header
                title="Chọn sản phẩm mua kèm"
                onPressGoBack={() => {
                    // rootNavigation.current?.goBack()
                    navigator?.pop?.()
                }}
            />
            <HStack
                style={{
                    padding: 12,
                    paddingVertical: 0,
                    justifyContent: 'space-between',
                    marginTop: 12,
                    marginBottom: 12,
                }}
            >
                <BaseTouchable
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        height: 36,
                        flex: 1,
                        backgroundColor: Colors.white,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        paddingHorizontal: 12,
                    }}
                    onPress={() => {
                        setIsShowSelectProductSheet(true)
                    }}
                    disabled={
                        item?.postType?.code !== 'GROUP' ||
                        (item?.postType?.code !== 'GROUP' &&
                            item.postSubPosts.length == 0)
                    }
                >
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text3,
                            marginRight: 12,
                        }}
                        numberOfLines={1}
                    >
                        {selectedPost?.name}
                    </Text>
                    {item?.postType?.code == 'GROUP' ? (
                        <BaseIcon source={ic_arrow_down} size={8} />
                    ) : null}
                </BaseTouchable>
            </HStack>
            {data.length > 0 ? (
                <FlatList
                    data={
                        data
                        // item?.postType?.code !== 'GROUP'
                        //     ? item.postSubPosts
                        //     : item.postSubPosts.find(
                        //           (i) => i.subPost.id == selectedPost?.id,
                        //       )?.subPost.postSubPosts || []
                    }
                    renderItem={renderItem2}
                    ItemSeparatorComponent={renderRowSeparator}
                />
            ) : (
                renderEmpty()
            )}
            <HStack
                style={{
                    alignItems: 'center',
                    backgroundColor: Colors.white,
                    padding: 12,
                    justifyContent: 'space-between',
                    paddingBottom: useSafeAreaInsets().bottom + 12,
                }}
            >
                <BaseTouchable
                    style={[
                        styles.button,
                        {
                            backgroundColor: Colors.orange,
                            borderRadius: 12,
                            flexDirection: 'row',
                        },
                    ]}
                    onPress={() => {
                        getAllCartFromBE()
                        navigator?.pop?.()
                    }}
                >
                    <Text
                        style={[
                            styles.confirmText,
                            {fontSize: 18, marginLeft: 8},
                        ]}
                    >
                        OK
                    </Text>
                </BaseTouchable>
            </HStack>
            {item?.postType.code === 'GROUP' && renderSelectProductSheet()}
        </View>
    )
}

interface SheetProps {
    onSelect: (item: number) => void
    selected: number
    onClose: () => void
    data: any[]
}

const SelectProductSheet: FC<SheetProps> = (props) => {
    const {selected} = props
    useEffect(() => {}, [])
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View
                style={[
                    styles.sheetWrapper,
                    {gap: 10, paddingBottom: useSafeAreaInsets().bottom + 12},
                ]}
            >
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Sản Phẩm</Text>
                    <BaseTouchable
                        onPress={props.onClose}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <ScrollView>
                    <FlatList
                        data={props.data}
                        style={{marginTop: 12}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item, index}) => (
                            <BaseTouchable
                                customStyle={[
                                    styles.buttonContainer,
                                    {
                                        borderColor:
                                            index == selected
                                                ? '#F68B1E'
                                                : '#F5F5F5',
                                        borderWidth: 1,
                                        height: 45,
                                        backgroundColor: Colors.gray2,
                                        borderRadius: 8,
                                        alignItems: 'center',
                                    },
                                ]}
                                onPress={() => {
                                    props.onSelect(index)
                                }}
                            >
                                <Text style={styles.txtTitle} numberOfLines={1}>
                                    {item?.name}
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
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    button: {
        height: 42,
        flex: 1,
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
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
        fontWeight: '500',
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
    oldPrice: {
        fontSize: 10,
        fontWeight: '400',
        color: 'gray',
        textDecorationLine: 'line-through',
        marginLeft: 4,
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
        alignItems: 'center',
        marginBottom: 0,
        paddingHorizontal: 8,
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
})

export default memo(CartItemBundleNew)
