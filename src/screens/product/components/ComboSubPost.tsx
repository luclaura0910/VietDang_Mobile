import {
    Colors,
    FontSizes,
    Radius,
    Spacing,
    WidthScreen,
    formatCurrency,
    getImageSource,
    showBottomPopup,
} from '@/common'
import {Line} from '@/components'
import {PostTypeCode, useTranslation} from '@/core'
import {get} from 'lodash'
import {Button, FlatList, HStack, Text} from 'native-base'
import React, {FC, memo, useCallback, useMemo, useState} from 'react'
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native'
import FastImage from 'react-native-fast-image'

interface SubPostProps {
    style?: ViewStyle
    title?: string
    listSubPosts: any[]
    idSubPost
    setIdSubPost
}

const pathImage = 'subPost.avatarImage.url'
const pathId = 'subPost.id'
const pathName = 'subPost.name'
const pathAmount = 'subPostPrice'

const ComboSubPost: FC<SubPostProps> = ({
    style,
    title,
    listSubPosts,
    idSubPost,
    setIdSubPost,
}) => {
    const listDisplay = useMemo(
        () =>
            listSubPosts?.filter?.(
                (item) =>
                    item?.subPost?.postType?.code !== PostTypeCode.SUB_OPTION,
            ),
        [listSubPosts],
    )

    const [price, setPrice] = useState(0)

    const {t} = useTranslation()

    const lengthMemo = useMemo(
        () => (listDisplay?.length || 0).toString(),
        [listDisplay],
    )

    const nameGroup = useMemo(() => {
        if (!idSubPost) {
            setIdSubPost(get(listSubPosts, `[0].${pathId}`, -1))
            return
        }
        const item = listSubPosts.find((item) => item.subPost?.id === idSubPost)
        setPrice(item?.subPostPrice ?? 0)
        return item?.subPost?.name
    }, [idSubPost])

    const postGift = useMemo(() => {
        // TODO: get Post Gift to display discount promotion here
    }, [idSubPost])

    const {listImage, numSlice} = useMemo(() => {
        let listImage = [] as any[]
        let numSlice = 0
        if (listDisplay.length >= 10) {
            listImage = listDisplay.slice(0, 10)
            numSlice = listDisplay.length - listImage.length + 1
        } else listImage = listDisplay

        return {
            listImage,
            numSlice,
        }
    }, [listDisplay])

    const onPress = (id: number, isShowMore?: boolean) => () => {
        // if (isShowMore) return showBottomPopup({renderContent})
        setIdSubPost(id)
    }

    const keyExtractor = useCallback((_, index) => `sub_combo_${index}`, [])

    const renderItem = ({item}) => {
        const image = get(item, 'subPost.avatarImage.url', '')
        const name = get(item, 'subPost.name', '')
        const price = get(item, 'subPostPrice', 0)
        const quantity = get(item, 'subPostQuantity', 0)

        return (
            <HStack style={styles.viewItem}>
                <FastImage source={getImageSource(image)} style={styles.icon} />
                <View style={styles.flex1}>
                    <Text style={styles.nameItem}>{name}</Text>
                    <HStack style={styles.viewAmount}>
                        <Text style={styles.amount}>
                            {formatCurrency(price)}
                        </Text>
                        <Text style={styles.quantity}>{`x${quantity}`}</Text>
                    </HStack>
                </View>
            </HStack>
        )
    }

    const renderSeparator = () => <Line.Horizontal />

    const renderContent = () => {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>
                    {t('product.allSubPostInCombo').replace(
                        '{number}',
                        lengthMemo,
                    )}
                </Text>
                <FlatList
                    style={styles.containerList}
                    keyExtractor={keyExtractor}
                    data={listDisplay || []}
                    renderItem={renderItem}
                    bounces={false}
                    ItemSeparatorComponent={renderSeparator}
                />
            </View>
        )
    }

    return (
        // <Button style={style} onPress={onPressShowAllSub}>
        //     <Text bold color={Colors.white}>
        //         {t('product.seeAllComboSubPost').replace(
        //             '{length}',
        //             lengthMemo,
        //         )}
        //     </Text>
        // </Button>
        <>
            <Text style={styles.textChoose}>Sản phẩm trong combo:</Text>
            <Text style={styles.textGroupItemName}>{nameGroup}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {listImage?.map?.((item, index, arr) => {
                    const imageSource = get(item, pathImage, '')
                    const idItem = get(item, pathId, -1)
                    const isSelected = idSubPost === idItem
                    const isLastItem = index === arr.length - 1
                    const isShowMore = isLastItem && numSlice > 0

                    return (
                        <TouchableOpacity
                            key={`group_item_${index}`}
                            style={{
                                borderRadius: 8,
                                overflow: 'hidden',
                                marginRight: 12,
                            }}
                            onPress={onPress(idItem, false)}
                        >
                            <ImageBackground
                                source={getImageSource(imageSource)}
                                style={[
                                    styles.image,
                                    {
                                        borderColor: Colors.orange,
                                        borderWidth: isSelected ? 1.5 : 0,
                                    },
                                ]}
                            >
                                {/* {isSelected && !isShowMore && (
                                    <IconVector
                                        style={styles.iconCheck}
                                        name="checkbox-marked-circle"
                                        color={Colors.green[400]}
                                        size={20}
                                    />
                                )}
                                {isShowMore && (
                                    <View style={styles.viewShowMore}>
                                        <View style={styles.bgOpacity} />
                                        <Text
                                            style={styles.numSlice}
                                        >{`+${numSlice}`}</Text>
                                    </View>
                                )} */}
                            </ImageBackground>
                        </TouchableOpacity>
                    )
                })}
            </ScrollView>
            <Text style={styles.txtPrice}>
                {price == 0 ? 'Tư vấn báo giá' : formatCurrency(price)}
            </Text>
            <View style={{marginBottom: 20}} />
        </>
    )
}

const styles = StyleSheet.create({
    flex1: {flex: 1},
    containerList: {alignSelf: 'flex-start'},
    container: {
        width: '100%',
        alignItems: 'center',
        paddingBottom: Spacing[5],
    },
    image: {
        width: 60,
        height: 60,
        // marginRight: Spacing[2],
        borderWidth: 0,
        overflow: 'hidden',
        borderRadius: 8,
    },
    description: {
        alignSelf: 'flex-start',
        marginVertical: Spacing[2],
    },
    title: {
        fontWeight: 'bold',
        fontSize: FontSizes['xl'],
    },
    amount: {
        fontSize: FontSizes[4],
        color: Colors.red[600],
        fontWeight: 'bold',
    },
    quantity: {
        fontSize: FontSizes[3],
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        backgroundColor: Colors.gray[300],
        borderRadius: Radius['2xl'],
        overflow: 'hidden',
    },
    viewAmount: {
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nameItem: {
        fontSize: FontSizes[3],
        fontWeight: 'bold',
    },
    icon: {
        width: 50,
        height: 50,
        marginRight: Spacing[2],
    },
    viewItem: {
        padding: Spacing[2],
        width: WidthScreen - Spacing[2] * 2,
        alignSelf: 'flex-start',
        alignItems: 'center',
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
        color: Colors.text3,
    },
})

export default memo(ComboSubPost)
