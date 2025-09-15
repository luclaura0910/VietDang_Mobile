import {startFeature} from '@/common'
import {PostTypeCode, ProductRealm, saveRealm} from '@/core'
import {get, identity, isEmpty, merge, pick, pickBy, set} from 'lodash'
import {useEffect, useRef, useState} from 'react'
import {CONFIG_DETAIL} from '../constants'
import {getDetailPost, getPromotionItemInGroup} from '../helper'
import {CartPostApi} from '../types'

const {COMBO, GROUP, SUB_OPTION, SINGLE} = PostTypeCode

const useProductDetail = (productItem) => {
    const [detailPost, setDetailPost] = useState<any>({})
    const [idSubPost, setIdSubPost] = useState<number>(0)
    const [postGift, setPostGift] = useState(null)
    const timerEffect = useRef<any>(null)
    const refBundle = useRef<any>(null)
    const [extraInfo, setExtraInfo] = useState<any>({
        amountDisplay: '',
        listBundle: [],
        detailInfo: {},
    })

    const {
        amountDisplay,
        listBundle,
        detailInfo,
        promotionAmount,
        percentPromotion,
    } = extraInfo

    const {
        id,
        category,
        description = '',
        unitPrice,
        totalUnitPrice,
        postType,
        postSubPosts,
        isOnlyS1,
        images,
    } = detailPost || {}

    useEffect(() => {
        if (!productItem?.id) return
        getDetailPost(productItem.id).then(({response}) => {
            if (isEmpty(response)) return
            const postMerge = {...productItem, ...response}
            setDetailPost(postMerge)
            response.postGift?.unitPricePromotion
                ? setPostGift(response.postGift)
                : setPostGift(null)
            saveRealm(ProductRealm.TAG, {
                ...postMerge,
                watched: true,
                timeWatched: Date.now(),
            })
        })
    }, [productItem?.id])

    useEffect(() => {
        clearTimeout(timerEffect.current)
        timerEffect.current = setTimeout(() => {
            let amountDisplay = 0
            let listBundle = []
            let detailInfo = {}

            if (postType?.code === SINGLE) {
                amountDisplay = unitPrice
                listBundle = postSubPosts
                detailInfo = getDetailInfo(detailPost)
            }
            if (postType?.code === COMBO) {
                amountDisplay = totalUnitPrice
                listBundle = postSubPosts?.filter?.(
                    (item) => item.subPost?.postType?.code === SUB_OPTION,
                )
            }
            if (postType?.code === GROUP) {
                const subPost = postSubPosts?.find?.(
                    (item) => item.subPost?.id === idSubPost,
                )
                amountDisplay = get(subPost, 'subPostPrice', 0)
                listBundle = get(subPost, 'subPost.postSubPosts', [])
                detailInfo = merge(
                    getDetailInfo(subPost?.subPost),
                    getDetailInfo(subPost?.subPost?.productDetail),
                )
                !isOnlyS1 &&
                    getPromotionItemInGroup(idSubPost)
                        .then(({response = []}) => {
                            const promotions =
                                response
                                    .map((item) =>
                                        item?.promotions?.[0]
                                            ? {
                                                  ...item,
                                                  ...item?.promotions?.[0],
                                              }
                                            : null,
                                    )
                                    .filter((item) => !!item) || []

                            setDetailPost((prev) => {
                                set(prev, 'activePromotions', promotions)
                                return {...prev}
                            })
                        })
                        .catch(() => {})
            }

            setExtraInfo({
                amountDisplay,
                listBundle,
                detailInfo,
                promotionAmount,
                percentPromotion,
            })
        }, 200)

        return () => clearTimeout(timerEffect.current)
    }, [unitPrice, idSubPost])

    const getDetailInfo = (postDetail) => {
        return pick(pickBy(postDetail, identity), Object.keys(CONFIG_DETAIL))
    }

    const gotoCart = () => {
        startFeature({feature: 'Cart'})
    }

    const getDetailData = () => {
        return detailPost
    }

    const getItemCompact = (): CartPostApi => {
        const itemApi: CartPostApi = {}
        let bundle: CartPostApi[] =
            refBundle?.current?.getListBundleSelected?.() || []
        if (postType?.code === SINGLE) {
            postSubPosts?.forEach?.((item) => {
                if (item?.isObligatory) {
                    const postFirst = item.subPost?.postSubPosts?.[0]
                    const bundleLevel2 = {
                        postId: postFirst.subPost.id,
                        postQuantity: 1,
                    }
                    if (!bundle.some((b) => b.postId === item.subPost.id)) {
                        bundle.push({
                            postId: item?.subPost?.id,
                            postQuantity: item?.subPostQuantity,
                            categoryId: item?.subPost?.category?.id,
                            customerCartPostRequestList: [bundleLevel2],
                        })
                    }
                }
            })
        }

        if (postType?.code === COMBO) {
            postSubPosts?.forEach?.(
                (item) =>
                    item?.subPost?.postType?.code !== PostTypeCode.SUB_OPTION &&
                    bundle.push({
                        postId: item?.subPost?.id,
                        postQuantity: item?.subPostQuantity,
                        categoryId: item?.subPost?.category?.id,
                    }),
            )
        }

        if (postType?.code === GROUP) {
            const subPost = postSubPosts?.find?.(
                (item) => item.subPost?.id === idSubPost,
            )
            bundle = [
                {
                    postId: subPost?.subPost?.id || id,
                    postQuantity: 1,
                    categoryId: subPost?.subPost?.category?.id || category?.id,
                    customerCartPostRequestList: bundle,
                },
            ]
        }

        itemApi.postId = id
        itemApi.categoryId = category?.id
        itemApi.customerCartPostRequestList = bundle

        return itemApi
    }

    return {
        ...detailPost,
        description,
        idSubPost,
        setIdSubPost,
        amountDisplay,
        listBundle,
        detailInfo,
        refBundle,
        gotoCart,
        promotionAmount,
        percentPromotion,
        getItemCompact,
        images,
        postGift,
        getDetailData,
    }
}

export default useProductDetail
