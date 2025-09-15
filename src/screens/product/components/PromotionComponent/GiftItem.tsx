import {Colors, Radius, Spacing, getImageSource} from '@/common'
import {PostTypeCode, useTranslation} from '@/core'
import {set} from 'lodash'
import {FlatList, HStack, Text} from 'native-base'
import React, {
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useState,
} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {PromotionGiftRequests} from '../../types'
import GiftSubGroup from './GiftSubGroup'

const CONFIG_COLOR = {
    isSuccess: Colors.green[600],
    isError: Colors.red[600],
}

const GiftItem = ({item, canEdit, numGiftReceive, update, disabled}, ref) => {
    const {giftId, giftInfo, giftQuantity, giftAvatarUrl, giftName} = item

    const {subGiftInfos} = giftInfo || {}

    const [listSubGift, setListSubGift] = useState<any[]>([])

    const {t} = useTranslation()

    const numSelectedSubGift = useMemo(
        () => listSubGift?.reduce?.((a, b) => a + b.subPostQuantity, 0),
        [listSubGift],
    )

    const totalGiftCanSelect = useMemo(
        () => giftQuantity * (numGiftReceive || 1),
        [giftQuantity, numGiftReceive],
    )

    const isSubGiftInRange = useMemo(
        () => numSelectedSubGift <= totalGiftCanSelect,
        [numSelectedSubGift, numGiftReceive],
    )

    const isSubGiftEnough = useMemo(
        () => numSelectedSubGift >= totalGiftCanSelect,
        [numSelectedSubGift, numGiftReceive],
    )

    useEffect(() => {
        setListSubGift(
            subGiftInfos?.map?.((item) => ({...item, subPostQuantity: 0})),
        )
    }, [giftId])

    const giftType = useMemo(
        () => giftInfo?.postType?.code,
        [],
    ) as keyof typeof PostTypeCode

    const isGroup = useMemo(() => giftType === PostTypeCode.GROUP, [giftType])

    const {color, textNumberGift} = useMemo(() => {
        let color = CONFIG_COLOR.isSuccess
        let textNumberGift = t('product.youAwarded').replace(
            '{number}',
            totalGiftCanSelect + '',
        )

        if (isGroup && !!canEdit) {
            textNumberGift = t('product.youCanChooseUpTo')
                .replace('{number}', totalGiftCanSelect + '')
                .replace('{selected}', numSelectedSubGift + '')
            color = isSubGiftInRange
                ? CONFIG_COLOR.isSuccess
                : CONFIG_COLOR.isError
        }

        return {color, textNumberGift}
    }, [listSubGift, numGiftReceive])

    const getGiftSubPost = () => {
        return listSubGift
            ?.map?.((item) => ({
                giftId: item.subPost?.id,
                giftQuantity: item.subPostQuantity || 0,
                giftIsChosen: item.subPostQuantity > 0,
            }))
            ?.filter?.((item) => item.giftQuantity != null)
    }

    const getGiftPost = (): PromotionGiftRequests => ({
        giftId,
        giftQuantity: 1,
        promotionGiftRequests: isGroup ? getGiftSubPost() : [],
        isSuccess: isGroup ? isSubGiftInRange : true,
    })

    const onChangeQuantity = ({index, value}) => {
        const list = [...listSubGift] as any[]
        set(list, `[${index}].subPostQuantity`, value)
        setListSubGift(list)
    }

    useImperativeHandle(ref, () => ({getGiftPost}))

    const keyExtractor = useCallback((_, index) => `subPost_${index}`, [])

    const renderGift = ({item, index}) => {
        const {subPost, subPostQuantity} = item
        const {name, avatarImageUrl, chosenQuantity} = subPost || {}
        return (
            <GiftSubGroup
                index={index}
                name={name}
                canEdit={canEdit}
                icon={avatarImageUrl}
                defaultQuantity={chosenQuantity}
                maxQuantity={isSubGiftEnough ? subPostQuantity : 99}
                onChangeQuantity={onChangeQuantity}
                update={update}
                disabled={disabled}
            />
        )
    }

    return (
        <View style={styles.viewItem}>
            <HStack>
                <FastImage
                    source={getImageSource(giftAvatarUrl)}
                    style={styles.icon}
                />
                <View style={styles.flex1}>
                    <Text numberOfLines={2}>{giftName}</Text>
                    <Text color={color}>{textNumberGift}</Text>
                </View>
            </HStack>
            {!!isGroup && !!listSubGift?.length && (
                <FlatList
                    style={styles.listSubGift}
                    keyExtractor={keyExtractor}
                    data={listSubGift}
                    renderItem={renderGift}
                />
            )}
        </View>
    )
}

export default memo(forwardRef(GiftItem))

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    viewItem: {
        flex: 1,
        marginVertical: Spacing[2],
        paddingHorizontal: Spacing[4],
        paddingVertical: Spacing[2],
        backgroundColor: Colors.white,
    },
    icon: {
        width: 50,
        height: 50,
        marginRight: Spacing[2],
        borderWidth: 1,
        borderRadius: Radius.md,
    },
    listSubGift: {
        paddingLeft: Spacing[2],
    },
})
