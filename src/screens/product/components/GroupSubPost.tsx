import {
    Colors,
    FontSizes,
    HeightScreen,
    Radius,
    Spacing,
    WidthScreen,
    showBottomPopup,
    formatCurrency,
    getImageSource,
} from '@/common'
import {IconVector} from '@/components'
import {IRenderContentPopup} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {get} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {
    FC,
    memo,
    useCallback,
    useMemo,
    useRef,
    useState,
    useEffect,
} from 'react'
import {FastStore, keyFastStore, useTranslation} from '@/core'
import {getPostSubPost} from '@/screens/product/helper'
import {
    ImageBackground,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
    ActivityIndicator,
} from 'react-native'
import FastImage from 'react-native-fast-image'

interface GroupSubPostProps {
    style?: ViewStyle
    idSubPost?: number
    setIdSubPost?: any
    listSubPosts: any[]
    postId?: number
}

const HeightPopup = HeightScreen * 0.7
const ImageWidth = 50
const MaxNumberItem = Math.floor(WidthScreen / (ImageWidth + Spacing[2]))
const pathImage = 'subPost.avatarImage.url'
const pathId = 'subPost.id'
const pathName = 'subPost.name'
const pathAmount = 'subPostPrice'

const GroupSubPost: FC<GroupSubPostProps> = ({
    listSubPosts,
    idSubPost,
    setIdSubPost,
    postId,
}) => {
    const refClosePopup = useRef<any>(null)
    const defaultImage = FastStore.getCacheItem(keyFastStore.defaultImage)
    const defaultImageUrl = defaultImage?.find(
        (item) => item.type === 'POST',
    )?.url

    const {t} = useTranslation()

    const onPress = (id: number, isShowMore?: boolean) => () => {
        if (isShowMore) return showBottomPopup({renderContent})
        setIdSubPost(id)
    }

    const [price, setPrice] = useState(0)
    const [postGift, setPostGift] = useState(null)
    const [allSubPosts, setAllSubPosts] = useState(listSubPosts)
    const [currentPage, setCurrentPage] = useState(1)
    const [isLoadingMore, setIsLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)

    // Initialize allSubPosts when listSubPosts changes
    useEffect(() => {
        setAllSubPosts(listSubPosts)
        setCurrentPage(1)
        setHasMoreData(true)
    }, [listSubPosts])

    const loadMoreData = useCallback(async () => {
        if (!postId || isLoadingMore || !hasMoreData) return

        setIsLoadingMore(true)
        try {
            const response = await getPostSubPost(postId, currentPage + 1)
            console.log('response response response', response)
            const newData =
                response?.data?.items || response?.response?.items || []

            if (newData.length > 0) {
                // Filter out duplicates by ID
                const existingIds = new Set(
                    allSubPosts.map((item) => get(item, pathId)),
                )
                const filteredNewData = newData.filter(
                    (item) => !existingIds.has(get(item, pathId)),
                )

                if (filteredNewData.length > 0) {
                    setAllSubPosts((prev) => [...prev, ...filteredNewData])
                    setCurrentPage((prev) => prev + 1)
                } else {
                    setHasMoreData(false)
                }
            } else {
                setHasMoreData(false)
            }
        } catch (error) {
            console.log('Error loading more sub posts:', error)
            setHasMoreData(false)
        } finally {
            setIsLoadingMore(false)
        }
    }, [postId, currentPage, isLoadingMore, hasMoreData, allSubPosts])

    const nameGroup = useMemo(() => {
        if (!idSubPost) {
            setIdSubPost(get(allSubPosts, `[0].${pathId}`, -1))
            return
        }
        const item = allSubPosts.find((item) => item.subPost?.id === idSubPost)
        setPrice(item?.subPost?.totalUnitPrice ?? 0)
        item.subPost?.postGift?.unitPricePromotion
            ? setPostGift(item.subPost.postGift)
            : setPostGift(null)
        return item?.subPost?.name
    }, [idSubPost, allSubPosts])

    const keyExtractor = useCallback(
        (item, index) => `group_sub_post_${get(item, pathId, index)}`,
        [],
    )

    const renderItem = ({item}) => {
        const imageSource = get(item, pathImage, '')
        const namePost = get(item, pathName, '')
        const idItem = get(item, pathId, -1)
        const amount = get(item, pathAmount, 0)
        const isSelected = idSubPost === idItem
        return (
            <TouchableOpacity
                onPress={() => {
                    onPress(idItem)()
                    refClosePopup.current?.()
                }}
                style={styles.itemPopup}
            >
                <FastImage
                    source={getImageSource(imageSource)}
                    style={styles.image}
                />
                <View style={styles.flex1}>
                    <Text>{namePost}</Text>
                    <Text color={Colors.red[600]}>
                        {formatCurrency(amount)}
                    </Text>
                </View>
                {!!isSelected && (
                    <IconVector
                        style={{marginHorizontal: Spacing[2]}}
                        name="checkbox-marked-circle"
                        color={Colors.green[400]}
                        size={20}
                    />
                )}
            </TouchableOpacity>
        )
    }

    const renderContent = ({onClosePopup}: IRenderContentPopup) => {
        refClosePopup.current = onClosePopup

        return (
            <View style={{minHeight: HeightPopup, width: WidthScreen}}>
                <FlashList
                    keyExtractor={keyExtractor}
                    data={allSubPosts}
                    renderItem={renderItem}
                    bounces={false}
                    estimatedItemSize={HeightPopup}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        )
    }

    return (
        <>
            <Text style={styles.textChoose}>Sản phẩm trong group:</Text>
            <Text style={styles.textGroupItemName}>{nameGroup}</Text>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={allSubPosts}
                keyExtractor={keyExtractor}
                renderItem={({item, index}) => {
                    const imageSource =
                        get(item, pathImage, '') || defaultImageUrl

                    const idItem = get(item, pathId, -1)
                    const isSelected = idSubPost === idItem
                    const source = getImageSource(imageSource, defaultImageUrl)
                    return (
                        <TouchableOpacity
                            style={{
                                borderRadius: 8,
                                overflow: 'hidden',
                                marginRight: 12,
                            }}
                            onPress={onPress(idItem, false)}
                        >
                            <ImageBackground
                                source={source}
                                style={[
                                    styles.image,
                                    {
                                        borderColor: Colors.orange,
                                        borderWidth: isSelected ? 1.5 : 0,
                                    },
                                ]}
                            ></ImageBackground>
                        </TouchableOpacity>
                    )
                }}
                onEndReached={loadMoreData}
                onEndReachedThreshold={0.5}
                ListFooterComponent={() => {
                    if (isLoadingMore) {
                        return (
                            <View style={styles.loadingFooter}>
                                <ActivityIndicator
                                    size="small"
                                    color={Colors.orange}
                                />
                            </View>
                        )
                    }
                    return null
                }}
            />
            {postGift ? (
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                        marginTop: 20,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 22,
                            fontWeight: '600',
                            color: Colors.orange,
                        }}
                    >
                        {formatCurrency(postGift.unitPricePromotion ?? 0)}
                    </Text>
                    <Text
                        style={[
                            {flexGrow: 1, marginBottom: 4},
                            {
                                fontSize: 14,
                                fontWeight: '500',
                                color: Colors.text2,
                                textDecorationLine: 'line-through',
                            },
                        ]}
                    >
                        {formatCurrency(price)}
                    </Text>
                    <Text
                        style={[
                            {
                                height: 24,
                                marginBottom: 4,
                                paddingHorizontal: 8,
                                backgroundColor: '#FCDCC4',
                                borderRadius: 8,
                                overflow: 'hidden',
                                fontSize: 14,
                                fontWeight: '500',
                                color: Colors.orange,
                            },
                        ]}
                    >
                        {`-${postGift.maxDiscount ?? 0}%`}
                    </Text>
                </View>
            ) : (
                <Text style={styles.txtPrice}>
                    {price == 0 ? 'Tư vấn báo giá' : formatCurrency(price)}
                </Text>
            )}
            <View style={{marginBottom: 20}} />
        </>
    )
}

export default memo(GroupSubPost)

const styles = StyleSheet.create({
    flex1: {flex: 1},
    image: {
        width: 60,
        height: 60,
        // marginRight: Spacing[2],
        borderWidth: 0,
        overflow: 'hidden',
        borderRadius: 8,
    },
    iconCheck: {
        position: 'absolute',
        top: -10,
        left: -10,
        backgroundColor: Colors.white,
        borderRadius: Radius['2xl'],
        overflow: 'hidden',
    },
    bgOpacity: {
        position: 'absolute',
        opacity: 0.5,
        bottom: 0,
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.black,
    },
    numSlice: {
        color: Colors.white,
        fontSize: FontSizes.lg,
        fontWeight: 'bold',
    },
    viewShowMore: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemPopup: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginVertical: Spacing[2],
    },
    textChoose: {
        marginBottom: 0,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: Colors.text2,
    },
    textGroupItemName: {
        marginBottom: 12,
        fontSize: 12,
        fontWeight: '600',
        lineHeight: 18,
        color: Colors.text3,
    },
    txtPrice: {
        marginTop: 8,
        fontSize: 22,
        lineHeight: 33,
        fontWeight: '600',
        color: Colors.orange,
    },
    loadingFooter: {
        paddingHorizontal: 12,
        justifyContent: 'center',
        alignItems: 'center',
        width: 60,
        height: 60,
    },
})
