import {
    Colors,
    FontSizes,
    Spacing,
    WidthScreen,
    formatCurrency,
    getImageSource,
} from '@/common'
import {SubOptionTypeCode, useTranslation} from '@/core'
import {get, set} from 'lodash'
import {FlatList, HStack, Text} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {CONFIG_COMP, MAX_QUANTITY} from '../constants'
import {CartPostApi} from '../types'
import {QuantityButton} from '@/components'

const useBundlePostSelection = (bundle) => {
    const listSubPosts = get(bundle, 'subPost.postSubPosts', [])
    const isObligatory = get(bundle, 'isObligatory', false)
    const isMultiSelect =
        get(bundle, 'subPost.subOptionType.code', '') ===
        SubOptionTypeCode.COMBOBOX

    const initialQuantityList = listSubPosts.map((post) => {
        return 0
    })
    if (isObligatory) {
        initialQuantityList[0] = 1
    }

    const [bundleQuantityList, setBundleQuantityList] = useState(
        // get(bundle, 'subPost.postSubPosts', []),
        initialQuantityList,
    )

    const onChangeQuantityNew = (idPost) => (value) => {
        const newList = bundleQuantityList
        const index = listSubPosts.findIndex(
            (itemTemp) => itemTemp.subPost?.id === idPost,
        )
        // alert(`${index} - ${value}`)
        if (index < 0) return

        // set(listBundle, `[${index}].subPostQuantity`, value)
        // setListBundle([...listBundle])

        if (value > 0) {
            if (!isObligatory) {
                console.log(1, newList)
                newList[index] = value
            }
        } else {
            // value === 0
            if (!isObligatory) {
                console.log(2, newList)
                newList[index] = 0
            } else {
                console.log(3, newList)
                newList[index] = 1
            }
        }

        setBundleQuantityList(newList)
    }
    return {
        bundleQuantityList,
        onChangeQuantityNew,
    }
}

const BundleItemModal = ({bundle}, ref) => {
    const {t} = useTranslation()

    const isMultiSelect = useMemo(
        () =>
            get(bundle, 'subPost.subOptionType.code', '') ===
            SubOptionTypeCode.COMBOBOX,
        [bundle?.subPost?.subOptionType?.code],
    )

    const isObligatory = useMemo(() => get(bundle, 'isObligatory', false), [])

    const bundleNote = useMemo(() => {
        const isObligatory = get(bundle, 'isObligatory', false)
        const code = get(bundle, 'subPost.subOptionType.code', '')
        if (isObligatory) {
            if (code === SubOptionTypeCode.COMBOBOX) {
                return 'Bắt buộc mua ít nhất 1 sản phẩm, có thể chọn nhiều'
            } else {
                return 'Bắt buộc mua tối đa 1 sản phẩm'
            }
        } else {
            if (code === SubOptionTypeCode.COMBOBOX) {
                return 'Không bắt buộc, có thể mua nhiều sản phẩm'
            } else {
                return 'Không bắt buộc, mua tối đa 1 sản phẩm'
            }
        }
    }, [bundle?.isObligatory, bundle?.subPost?.subOptionType?.code])

    const [listBundle, setListBundle] = useState(
        get(bundle, 'subPost.postSubPosts', []),
    )

    useEffect(() => {
        const list = get(bundle, 'subPost.postSubPosts', []).map(
            (post, index) => {
                if (isObligatory) {
                    set(post, 'subPostQuantity', index === 0 ? 1 : 0)
                } else {
                    set(post, 'subPostQuantity', 0)
                }
                return post
            },
        )
        setListBundle(list)
    }, [bundle])

    // const {bundleQuantityList, onChangeQuantityNew} = useBundlePostSelection(bundle)

    const CompCheck = useMemo(
        () =>
            CONFIG_COMP[
                isMultiSelect
                    ? SubOptionTypeCode.COMBOBOX
                    : SubOptionTypeCode.RADIOBOX
            ],
        [isMultiSelect],
    )

    const selectedItemTemp = useRef<any>([])

    const [selectedItem, setSelectedItem] = useState<any>([])

    const keyExtractor = useCallback((_, index) => `bundle_item_${index}`, [])

    const onChangeValue = (value) => {
        if (isMultiSelect) {
            selectedItemTemp.current = value
            setSelectedItem(value)
        } else {
            selectedItemTemp.current = [value]
            setSelectedItem([value])
        }
    }

    const onChangeQuantity = (idPost) => (value) => {
        const index = listBundle?.findIndex(
            (itemTemp) => itemTemp.subPost?.id === idPost,
        )
        if (index < 0) return

        if (value > 0) {
            if (!isObligatory) {
                set(listBundle, `[${index}].subPostQuantity`, value)
            } else {
                if (isMultiSelect) {
                    set(listBundle, `[${index}].subPostQuantity`, value)
                } else {
                    listBundle.forEach((_, i) => {
                        set(listBundle, `[${i}].subPostQuantity`, 0)
                    })
                    set(listBundle, `[${index}].subPostQuantity`, value)
                }
            }
            // set(listBundle, `[${index}].subPostQuantity`, value)
        } else {
            // value === 0
            if (!isObligatory) {
                set(listBundle, `[${index}].subPostQuantity`, 0)
            } else {
                if (isMultiSelect) {
                    var total = listBundle
                        .map((e) => e.subPostQuantity)
                        .reduce((a, b) => a + b)
                    // listBundle.forEach(element => {
                    //     total += element.subPostQuantity
                    // });
                    if (total > 1)
                        set(listBundle, `[${index}].subPostQuantity`, 0)
                    else set(listBundle, `[${index}].subPostQuantity`, 1)
                } else {
                    set(listBundle, `[${index}].subPostQuantity`, 1)
                }
            }
        }

        // set(listBundle, `[${index}].subPostQuantity`, value)
        setListBundle([...listBundle])
    }

    const getSelectedBundle = () => {
        let listSelected = listBundle?.filter(
            (item) => item.subPostQuantity > 0,
        )
        listSelected = listSelected?.map?.((item) => {
            const itemApi: CartPostApi = {}
            const {subPost, subPostQuantity} = item
            itemApi.postId = subPost?.id
            itemApi.postQuantity = subPostQuantity
            itemApi.categoryId = subPost?.category?.id
            return itemApi
        })

        return listSelected?.length > 0
            ? {
                  postId: bundle?.subPost?.id,
                  postQuantity: 1,
                  categoryId: bundle?.subPost?.category?.id,
                  customerCartPostRequestList: listSelected,
              }
            : null
    }

    useImperativeHandle(ref, () => ({getSelectedBundle}))

    const renderItem = ({item, index}) => {
        const amount = get(item, 'subPost.unitPrice', 0)
        const name = get(item, 'subPost.name', '')
        const idPost = get(item, 'subPost.id', 0)
        const maxQuantity = item.maximumQuantity || MAX_QUANTITY
        const quantity = get(item, 'subPostQuantity', 0)
        const image = get(item, 'subPost.avatarImage.url', '')

        return (
            // <CompCheck
            //     value={idPost}
            // >
            <HStack style={styles.viewItem}>
                {/* <FastImage
                        source={getImageSource(image)}
                        style={styles.icon}
                    /> */}
                <View style={[styles.flex1]}>
                    <Text numberOfLines={2} style={styles.itemTitle}>
                        {name}
                    </Text>
                    <HStack style={styles.viewAmount}>
                        <Text style={styles.textAmount}>
                            {formatCurrency(amount)}
                        </Text>
                        <QuantityButton
                            max={maxQuantity || 9999}
                            value={quantity}
                            onChange={onChangeQuantity(idPost)}
                            // onChange={onChangeQuantityNew(idPost)}
                        />
                    </HStack>
                </View>
            </HStack>
            // </CompCheck>
        )
    }
    const defaultValue = isMultiSelect ? selectedItem : selectedItem[0]
    return (
        <View style={styles.container}>
            <Text
                style={{fontSize: 14, fontWeight: '600', color: Colors.green2}}
            >
                {bundle.subPost.name}
            </Text>
            <Text
                style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}
            >
                {bundleNote ?? ''}
            </Text>
            <CompCheck.Group
                name=""
                onChange={onChangeValue}
                defaultValue={defaultValue}
            >
                <FlatList
                    style={styles.flatView}
                    bounces={false}
                    data={listBundle}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                />
            </CompCheck.Group>
        </View>
    )
}

export default memo(forwardRef(BundleItemModal))

const styles = StyleSheet.create({
    viewItem: {
        flex: 1,
        marginVertical: Spacing[2],
        marginRight: Spacing[2],
    },
    flatView: {
        alignSelf: 'flex-start',
        width: WidthScreen,
        flexGrow: 0,
        // paddingHorizontal: 12,
        paddingRight: 12,
    },
    container: {
        width: WidthScreen,
        alignItems: 'flex-start',
        paddingBottom: Spacing[5],
    },
    textAmount: {
        // fontWeight: 'bold',
        // fontSize: FontSizes.lg,
        // color: Colors.red[400],
        fontWeight: 'normal',
        marginBottom: Spacing[0.5],
    },
    viewAmount: {
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    icon: {
        height: 50,
        width: 50,
        borderWidth: 1,
        marginRight: Spacing[2],
        alignSelf: 'center',
    },
    itemTitle: {
        fontWeight: 'bold',
        marginBottom: Spacing[0.5],
    },
    // marginLeft: {
    //     marginLeft: !isMultiSelect ? 12: 0,
    // },
    flex1: {
        flex: 1,
    },
})
