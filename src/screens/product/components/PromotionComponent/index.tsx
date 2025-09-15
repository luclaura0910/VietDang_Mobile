import {Colors, Spacing} from '@/common'
import {PromotionTypeCode, useTranslation} from '@/core'
import {isAfter} from 'date-fns'
import {Checkbox, FlatList, Text} from 'native-base'
import React, {
    ForwardRefRenderFunction,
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
import DiscountPromotion from './DiscountPromotion'
import ListGift from './ListGift'
import PromotionItem from './PromotionItem'
import {IPromotionComponent} from '../../types'
import {Line} from '@/components'
import {useProductDetail} from '../../hooks'
import {deletePromotion} from '../../helper'
import {getAllCartFromBE} from '@/screens/cart/helper'

const {DISCOUNT, MIX, GIFT} = PromotionTypeCode

const STATE_PROMOTION = {
    NORMAL: [DISCOUNT, GIFT],
    ONLY_MIX: [MIX],
    NONE: [DISCOUNT, GIFT, MIX],
}

const PromotionComponent: ForwardRefRenderFunction<any, IPromotionComponent> = (
    {
        style,
        canEdit = false,
        unitPrice = [],
        listPromotions = [],
        quantity = 0,
        promotionSelected = [],
        cartItemId,
        disabled = false,
    },
    ref?: any,
) => {
    const memoSelectedBE = useMemo(
        () => promotionSelected?.map?.((item) => item?.id + '') || [],
        [],
    )

    const mergeList = useMemo(() => {
        const list =
            listPromotions?.filter?.(
                (item) => !memoSelectedBE?.includes?.(item?.id + ''),
            ) || []
        return [...promotionSelected, ...list]
    }, [])

    const [selected, setSelected] = useState<string[]>(memoSelectedBE || [])
    const resetSelected = () => {
        console.log('resetSelected')
        setSelected([])
        getAllCartFromBE()
    }
    const {t} = useTranslation()

    const refListGift = useRef<any>()

    const gift = useMemo(() => {
        return (
            mergeList?.filter?.(
                (item) =>
                    selected?.includes?.(item?.id + '') &&
                    [GIFT, MIX].includes(item?.promotionType?.code),
            ) || []
        )
    }, [mergeList, selected])

    const State_Comp = useMemo(() => {
        if (!selected?.length) return STATE_PROMOTION.NONE
        const [first] = selected
        const item = listPromotions?.find?.((item) => item.id === +first)
        if (item?.promotionType?.code === MIX) return STATE_PROMOTION.ONLY_MIX
        return STATE_PROMOTION.NORMAL
    }, [selected])

    const onChange = (listCheck: string[]) => {
        const temp = listCheck?.reduce?.(
            (prev, cur) => {
                const item = listPromotions?.find?.((item) => item.id === +cur)
                if (!item) return prev
                const type = item?.promotionType?.code || DISCOUNT
                return {...prev, [type]: item?.id + ''}
            },
            {
                [MIX]: '',
                [GIFT]: '',
                [DISCOUNT]: '',
            },
        )
        setSelected(
            [temp[DISCOUNT], temp[GIFT], temp[MIX]].filter((item) => !!item),
        )
    }

    const getPromotionApi = () => {
        const {promotionId, listGift} =
            refListGift.current?.getGiftApi?.() || {}

        return {
            promotionIds: selected?.map?.((item) => +item),
            promotionGiftRequests: listGift?.filter((item) => !!item) || [],
            promotionId,
        }
    }

    const getIsSuccessPromotion = () => {
        let isSuccess = true
        let errorMessage = ''
        const listSelected = listPromotions?.filter?.((item) => {
            return selected?.includes?.(item?.id + '')
        })
        listSelected?.forEach?.((item) => {
            const number = item?.postQuantityCondition - (quantity || 0)
            const notEnoughQuantity = number > 0
            if (notEnoughQuantity) {
                isSuccess = false
                errorMessage = `${t('product.errorPromotion')} ${item?.title}\n`
            }
        })
        return {
            isSuccess,
            errorMessage,
        }
    }

    useImperativeHandle(ref, () => ({
        getPromotionApi,
        getIsSuccessPromotion,
        resetSelected,
    }))

    const keyExtractor = useCallback((item) => `item_${item.id}`, [])

    const titleChoose = useMemo(() => {
        const listGift = listPromotions?.filter?.((item) =>
            selected?.includes?.(item?.id + ''),
        )
        if (!listGift?.length) return ''
        return listGift?.reduce?.((prev, cur, index) => {
            const isLast = index === listGift?.length - 1
            return `${prev}${cur?.title}${isLast ? '' : '\n\n'}`
        }, '')
    }, [selected])

    const renderPromotionItem = ({item}) => {
        if (isAfter(new Date(), new Date(item?.expirationDate))) return null
        const type = item?.promotionType?.code || DISCOUNT
        const number = item?.postQuantityCondition - (quantity || 0)
        const notEnoughQuantity = number > 0
        const inRuleMultiPromotion = State_Comp.includes(type)
        const isError =
            notEnoughQuantity ||
            !inRuleMultiPromotion ||
            item?.postQuantityCondition == 0
        const colorSubText = isError ? Colors.red[600] : Colors.green[600]
        let subText = t('product.eligible')
        if (notEnoughQuantity) {
            subText = t('product.notEligible').replace('{number}', number + '')
        }

        if (!inRuleMultiPromotion) {
            subText = t('product.promotionCantSelected')
        }

        if (item?.postQuantityCondition == 0) {
            subText = t('Không đủ điều kiện áp dụng')
        }

        const disableCheck =
            (isError && canEdit && !selected?.includes(item?.id + '')) ||
            disabled

        return (
            <PromotionItem
                disableCheck={disableCheck}
                canEdit={canEdit}
                subText={`${subText}\n${item?.promotionType?.name || ''}`}
                colorSubText={colorSubText}
                title={item?.title}
                id={item?.id}
                cartItemId={cartItemId}
                selected={selected}
                setSelected={(value) => {
                    setSelected(value)
                }}
            />
        )
    }

    const renderDiscount = () => {
        const gift =
            listPromotions?.filter?.(
                (item) =>
                    selected?.includes?.(item?.id + '') &&
                    [DISCOUNT, MIX].includes(item?.promotionType?.code),
            ) || []
        if (!gift.length) return null

        const {postDiscount, postQuantityCondition, amountDiscount} =
            gift[0] || {}

        return (
            <DiscountPromotion
                quantity={quantity}
                unitPrice={unitPrice}
                postDiscount={postDiscount}
                postQuantityCondition={postQuantityCondition}
                amountDiscount={amountDiscount}
            />
        )
    }

    const renderGift = () => {
        if (!gift.length) return null
        return gift.map((item, index) => {
            return (
                <ListGift
                    // ref={refListGift}
                    promotionId={item.id}
                    canEdit={canEdit}
                    postQuantityCondition={gift?.[0]?.postQuantityCondition}
                    quantity={quantity}
                    promotionGifts={item.promotionGifts || []}
                    cartItemId={cartItemId}
                    key={`listGift-${index}`}
                    disabled={disabled}
                />
            )
        })
    }
    return (
        <View style={[styles.flex1, style]}>
            <Text style={{marginHorizontal: Spacing[2]}}>
                {t('home.promotion')}
            </Text>
            <View>
                <FlatList
                    style={styles.viewListPromotion}
                    data={listPromotions}
                    keyExtractor={keyExtractor}
                    renderItem={renderPromotionItem}
                    bounces={false}
                    horizontal
                />
            </View>
            {titleChoose && (
                <View style={styles.viewTitle}>
                    <Text color={Colors.trueGray[400]}>
                        {t('product.selectPromotion')}
                    </Text>
                    <Text color={Colors.primary[600]}>{titleChoose}</Text>
                </View>
            )}
            {renderDiscount()}
            {renderGift()}
        </View>
    )
}

export default memo(forwardRef(PromotionComponent))

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    viewListPromotion: {
        height: 100 + Spacing[2] * 2,
        flexGrow: 0,
    },
    viewTitle: {
        backgroundColor: Colors.white,
        padding: Spacing[2],
    },
})
