import {
    Colors,
    Radius,
    Shadows,
    Spacing,
    WidthScreen,
    dismiss,
    formatCurrency,
    getImageSource,
} from '@/common'
import {BaseImage, ExpandItem, QuantityButton} from '@/components'
import {FlashList} from '@shopify/flash-list'
import {debounce} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useCallback} from 'react'
import {StyleSheet, View} from 'react-native'
import {useListBundle} from './hooks/useListBundle'
import {IBottomSubPost, ISubPost} from './types'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_close_modal} from '@/assets'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'

const BottomSubPost: FC<IBottomSubPost> = ({
    subPost,
    isEdit = true,
    onChangeQuantity,
}) => {
    const {subCartItems, name} = subPost || {}

    const {listBundle} = useListBundle(subCartItems)

    const keySub = useCallback((item) => `SubPost${item.cartItemId}`, [])

    const keyBundle = useCallback((item) => `Bundle_${item.cartItemId}`, [])

    const keyListBundle = useCallback(
        (item) => `List_Bundle_${item.cartItemId}`,
        [],
    )

    const renderItemSubPost = useCallback(({item}) => {
        return (
            <ItemSubPost
                cartItemId={item.cartItemId}
                name={item.name}
                imageUrl={item.postAvatarImage?.url}
                postQuantity={item.postQuantity}
                unitPrice={item.unitPrice}
                isPostQuanEditable={isEdit && item.isPostQuanEditable}
                maxQuantity={item.maxQuantity || 9999}
                onChangeQuantity={onChangeQuantity}
            />
        )
    }, [])

    const renderBundleItem = useCallback(({item}) => {
        const {name: nameBundle, subCartItems: subCartBundle} = item || {}

        return (
            // <ExpandItem
            //     containerStyle={styles.containerBundle}
            //     title={nameBundle}
            //     defaultExpand={true}
            // >
            //     <View style={styles.flashListView}>
            //         <FlashList
            //             bounces={false}
            //             data={subCartBundle}
            //             keyExtractor={keyBundle}
            //             renderItem={renderItemSubPost}
            //             estimatedItemSize={50}
            //             showsVerticalScrollIndicator={false}
            //         />
            //     </View>
            // </ExpandItem>
            <View style={styles.flashListView}>
                <FlashList
                    bounces={false}
                    data={subCartBundle}
                    keyExtractor={keyBundle}
                    renderItem={renderItemSubPost}
                    estimatedItemSize={50}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        )
    }, [])

    const renderFooter = useCallback(() => {
        return (
            <View style={styles.flashListView}>
                <FlashList
                    bounces={false}
                    keyExtractor={keyListBundle}
                    data={listBundle}
                    renderItem={renderBundleItem}
                    estimatedItemSize={50}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        )
    }, [])

    // const renderContract = useCallback(() => {
    //     if (!cartItemContracts?.length) return null;
    //     return (
    //         <ContractSection
    //             cartItemId={cartItemId}
    //             name={name}
    //             unitPrice={unitPrice}
    //             icon={postAvatarImage?.url}
    //             cartItemContracts={cartItemContracts}
    //             postQuantity={postQuantity}
    //         />
    //     );
    // }, []);

    return (
        <View style={styles.container}>
            {/* <Text style={styles.title}>{name}</Text> */}
            <View style={styles.header}>
                <View style={styles.left}>
                    <Text style={styles.txtTitle}>Sản phẩm mua kèm</Text>
                    <Text style={styles.txtSubTitle}>
                        (Bắt buộc mua ít nhất 1 sp)
                    </Text>
                </View>
                <BaseTouchable onPress={() => dismiss()}>
                    <BaseIcon source={ic_close_modal} size={24} />
                </BaseTouchable>
            </View>
            <FlashList
                keyExtractor={keySub}
                data={[]}
                bounces={false}
                // ListHeaderComponent={renderContract}
                renderItem={renderItemSubPost}
                ListFooterComponent={renderFooter}
                estimatedItemSize={100}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

const ItemSubPost = memo<ISubPost>(
    ({
        cartItemId,
        imageUrl,
        name,
        unitPrice,
        postQuantity,
        isPostQuanEditable = false,
        maxQuantity = 99,
        onChangeQuantity,
    }) => {
        const changeQuantity = (quantity) => {
            onChangeQuantity?.(cartItemId, quantity)
        }

        const debounceChangeQuantity = useCallback(
            debounce(changeQuantity, 500),
            [],
        )

        return (
            // <HStack style={styles.containerItem}>
            //     {/* <BaseImage
            //         source={getImageSource(imageUrl)}
            //         style={styles.iconSubPost}
            //     /> */}
            //     <View style={styles.contentItem}>
            //         <Text style={styles.txtName} numberOfLines={1}>{name}</Text>
            //         <HStack justifyContent={'space-between'}>
            //             <Text>{formatCurrency(unitPrice)}</Text>
            //             {isPostQuanEditable ? (
            //                 <QuantityButton
            //                     value={postQuantity}
            //                     max={maxQuantity}
            //                     onChange={debounceChangeQuantity}
            //                 />
            //             ) : (
            //                 <Text>{`x${postQuantity}`}</Text>
            //             )}
            //         </HStack>
            //     </View>
            // </HStack>
            <View style={styles.itemSubPost}>
                <View style={styles.itemSubPostLeft}>
                    <Text style={styles.txtName} numberOfLines={1}>
                        {name}
                    </Text>
                    <Text>{formatCurrency(unitPrice)}</Text>
                </View>
                <View>
                    {isPostQuanEditable ? (
                        <QuantityButton
                            value={postQuantity}
                            max={maxQuantity || 9999}
                            onChange={debounceChangeQuantity}
                        />
                    ) : (
                        <Text
                            style={styles.txtPostQuantity}
                        >{`SL: ${postQuantity}`}</Text>
                    )}
                </View>
            </View>
        )
    },
)

const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: WidthScreen,
    },
    containerBundle: {
        margin: Spacing[2],
    },
    containerItem: {
        // backgroundColor: Colors.white,
        alignItems: 'center',
        margin: Spacing[2],
        padding: Spacing[2],
        borderRadius: Radius.md,
        ...Shadows[2],
    },
    contentItem: {
        flex: 1,
        marginHorizontal: Spacing[2],
    },
    iconSubPost: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderRadius: Radius.md,
        borderColor: Colors.gray[300],
    },
    title: {
        fontWeight: 'bold',
        alignSelf: 'center',
        marginBottom: Spacing[1],
        textAlign: 'center',
    },
    flashListView: {
        minHeight: 50,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    left: {
        flex: 1,
    },
    txtTitle: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
        color: Colors.text3,
    },
    txtSubTitle: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
    txtName: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        color: Colors.text3,
    },
    itemSubPost: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 12,
        marginTop: 16,
    },
    itemSubPostLeft: {
        flex: 1,
        marginRight: 51,
    },
    txtPostQuantity: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
    },
})

export default memo(BottomSubPost)
