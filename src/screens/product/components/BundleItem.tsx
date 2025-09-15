import {
    Colors,
    FontSizes,
    Radius,
    Spacing,
    WidthScreen,
    showBottomPopup,
    formatCurrency,
    getImageSource,
} from '@/common'
import {SubOptionTypeCode, useTranslation} from '@/core'
import {get, set} from 'lodash'
import {Button, FlatList, HStack, Text} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {CONFIG_COMP, MAX_QUANTITY} from '../constants'
import {CartPostApi} from '../types'
import {IRenderContentPopup} from '@/types'
import {QuantityButton} from '@/components'

const BundleItem = ({bundle}, ref) => {
    const nameSubPost = useMemo(
        () => get(bundle, 'subPost.name', ''),
        [bundle?.subPost?.name],
    )

    const {t} = useTranslation()

    const isMultiSelect = useMemo(
        () =>
            get(bundle, 'subPost.subOptionType.code', '') ===
            SubOptionTypeCode.COMBOBOX,
        [bundle?.subPost?.subOptionType?.code],
    )

    const [listBundle, setListBundle] = useState(
        get(bundle, 'subPost.postSubPosts', []),
    )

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

    const textSelected = useMemo(() => {
        let text = '0'
        if (selectedItem?.length > 1) text = selectedItem?.length + ''
        if (selectedItem?.length === 1) {
            const item = listBundle?.find(
                (item) => item.subPost?.id === selectedItem[0],
            )
            text = item?.subPost?.name || '0'
        }
        return t('product.selectedNumber').replace('{number}', text)
    }, [selectedItem, listBundle])

    const onPressEditBundle = () => {
        showBottomPopup({renderContent})
    }

    const keyExtractor = useCallback((_, index) => `bundle_item_${index}`, [])

    const onChangeValue = (value) => {
        if (isMultiSelect) selectedItemTemp.current = value
        else selectedItemTemp.current = [value]
    }

    const onPressSave = (onClosePopup) => () => {
        setSelectedItem(selectedItemTemp.current)
        onClosePopup?.()
    }

    const onChangeQuantity = (idPost) => (value) => {
        const index = listBundle?.findIndex(
            (itemTemp) => itemTemp.subPost?.id === idPost,
        )
        if (index < 0) return

        set(listBundle, `[${index}].subPostQuantity`, value)
        setListBundle([...listBundle])
    }

    const getSelectedBundle = () => {
        let listSelected = listBundle?.filter((item) =>
            selectedItem?.includes?.(item.subPost?.id),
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

    const renderItem = ({item}) => {
        const amount = get(item, 'subPost.unitPrice', 0)
        const name = get(item, 'subPost.name', '')
        const idPost = get(item, 'subPost.id', 0)
        const maxQuantity = item.maximumQuantity || MAX_QUANTITY
        const quantity = get(item, 'subPostQuantity', 0)
        const image = get(item, 'subPost.avatarImage.url', '')

        return (
            <CompCheck style={styles.marginLeft} value={idPost}>
                <HStack style={styles.viewItem}>
                    <FastImage
                        source={getImageSource(image)}
                        style={styles.icon}
                    />
                    <View style={styles.flex1}>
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
                            />
                        </HStack>
                    </View>
                </HStack>
            </CompCheck>
        )
    }

    const renderContent = ({onClosePopup}: IRenderContentPopup) => {
        const defaultValue = isMultiSelect ? selectedItem : selectedItem[0]
        return (
            <View style={styles.container}>
                <Text bold fontSize={'xl'}>
                    {nameSubPost}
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
                <HStack style={styles.viewButtonSave}>
                    <Button
                        style={styles.buttonDialog}
                        variant="outline"
                        onPress={onClosePopup}
                    >
                        {t('close')}
                    </Button>
                    <Button
                        style={styles.buttonDialog}
                        onPress={onPressSave(onClosePopup)}
                    >
                        {t('product.save')}
                    </Button>
                </HStack>
            </View>
        )
    }

    return (
        <HStack style={styles.content}>
            <View style={styles.titleContent}>
                <Text bold fontSize={FontSizes['xl']}>
                    {nameSubPost}
                </Text>
                <Text>{textSelected}</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={onPressEditBundle}>
                <Text style={styles.textColors}>{t('product.edit')}</Text>
            </TouchableOpacity>
        </HStack>
    )
}

export default memo(forwardRef(BundleItem))

const styles = StyleSheet.create({
    content: {
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        marginVertical: Spacing[3],
        padding: Spacing[2],
    },
    titleContent: {
        flex: 1,
        paddingRight: Spacing[2],
    },
    viewItem: {
        flex: 1,
        marginVertical: Spacing[2],
        marginRight: Spacing[2],
    },
    flatView: {
        alignSelf: 'flex-start',
        width: WidthScreen,
    },
    container: {
        width: WidthScreen,
        alignItems: 'center',
        paddingBottom: Spacing[5],
    },
    textAmount: {
        fontWeight: 'bold',
        fontSize: FontSizes.lg,
        color: Colors.red[400],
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
    button: {
        backgroundColor: 'blue',
        paddingHorizontal: Spacing[3],
        paddingVertical: Spacing[2],
        borderRadius: Radius.md,
    },
    textColors: {
        fontWeight: 'bold',
        color: Colors.white,
        fontSize: FontSizes['xs'],
    },
    viewButtonSave: {
        position: 'absolute',
        bottom: 30,
        left: 10,
        right: 10,
    },
    buttonDialog: {
        flex: 1,
        marginHorizontal: Spacing[1],
    },
    marginLeft: {
        marginLeft: Spacing[2],
    },
    flex1: {
        flex: 1,
    },
})
