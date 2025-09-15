import {ic_arrow_right, ic_close_modal, icSearchBottom, line1, line2} from '@/assets'
import {Colors, formatCurrency, startFeature} from '@/common'
import { BaseImage } from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import { Actionsheet } from 'native-base'
import {FC, memo, useState} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface CustomCardProductItemCardProps {
    item: any
    onPressAddition?(): void
}

const CustomCardProductItemCard = (props: CustomCardProductItemCardProps) => {

    const [isOpenAdditionProducts, setIsOpenAdditionProducts] = useState(false)

    const getPriceFromItems = (item) => {
        if (item.postType.code === 'GROUP') {
            const itemList = item.subCartItems ?? []
            const sum = itemList.reduce((i, a) => {
                return i + (a.totalPrice * a.postQuantity)
            }, 0)
            return sum
        }
        return 0
    }

    const totalPrice = getPriceFromItems(props?.item) || 0

    const getAdditionProducts = (item) => {
        if (item.postType.code === 'GROUP') {
            return item.subCartItems[0].subCartItems[0].subCartItems
        }
        else if (item.postType.code === 'COMBO') {
            return item.subCartItems[0].subCartItems ?? []
        }
        return []
    }

    const additionProducts =  getAdditionProducts(props.item)

    const renderTypeBadge = (type) => {
        switch (type) {
            case 'SINGLE':
                return <></>
            case 'COMBO':
                return (
                    <View style={[styles.badgeContainer, {backgroundColor: Colors.blue2}]}>
                        <Text style={styles.txtBadge}>COMBO</Text>
                    </View>
                )
            case 'GROUP':
                return (
                    <View style={[styles.badgeContainer, {backgroundColor: Colors.orange}]}>
                        <Text style={styles.txtBadge}>GROUP</Text>
                    </View>
                )
            default:
                return <></>
        }
    }

    

    const renderSingleItem = () => {
        return (
            <View style={styles.bodyContainer}>
                <View style={styles.imageContainer}>
                    <BaseIcon
                        source={{
                            uri: props.item.postAvatarImage?.url,
                        }}
                        size={64}
                        resizeMode='cover'
                    />
                    {renderTypeBadge(props.item.postType?.code ?? '')}
                </View>
                <View style={styles.descContainer}>
                    <Text style={styles.txtItemTitle} numberOfLines={1}>
                        {
                            props.item.productName
                        }
                    </Text>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', alignItems:'center'}}>
                        <Text style={styles.txtAmount}>Số lượng: </Text>
                        <Text style={[styles.txtAmount, {flexGrow: 1}]}>
                            {
                                props.item.postQuantity
                            }
                        </Text>
                        <Text style={styles.txtPrice}>
                            {formatCurrency(
                                props.item.unitPrice ?? 0
                            )}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    const renderGroupItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <BaseIcon
                            source={{
                                uri: props.item.postAvatarImage?.url,
                            }}
                            size={64}
                            resizeMode='cover'
                        />
                        {renderTypeBadge(props.item.postType?.code ?? '')}
                    </View>
                    <View style={[styles.descContainer]}>
                        <Text style={styles.txtItemTitle} numberOfLines={1}>
                            {
                                props.item.productName
                            }
                        </Text>
                        <View style={{flexGrow: 1, justifyContent: 'space-between', alignItems: 'flex-end', flexDirection: 'row'}}>
                            <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}>
                                {`Số lượng: ${props.item?.postQuantity ?? 0}`}
                            </Text>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    totalPrice
                                )}
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {props?.item.subCartItems?.map((i, index) => {
                        return (
                            <View style={{height: 64, flexDirection: 'row'}}>
                                <View style={{width: 64, height: 64, paddingLeft: 32}}>
                                    <BaseImage source={line1} style={{width: 34, height: 40}} />
                                </View>
                                <View style={{flexDirection: 'column', flexShrink: 1, justifyContent: 'center', gap: 4, paddingHorizontal: 8, paddingTop: 8}}>
                                    <Text style={{fontSize: 12, fontWeight: '600', color: Colors.text3}} numberOfLines={1}>{i.name}</Text>
                                    <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}>Số lượng: {i.postQuantity}</Text>
                                </View>
                                <View style={{justifyContent: 'center'}}>
                                    <Text style={{fontSize: 14, fontWeight: '500', color: Colors.text2}}>{formatCurrency(i.unitPrice)}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
                {(props?.item.subCartItems[0]?.subCartItems && props?.item.subCartItems[0]?.subCartItems.length > 0) && 
                    <BaseTouchable hitSlop={{top: 5, bottom: 5}} onPress={() => {
                        setIsOpenAdditionProducts(true)
                    }}>
                        <View style={{flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={{fontSize: 12, fontWeight: '400', color: Colors.orange}}>
                                {`Có sản phẩm mua kèm và sản phẩm tặng kèm`}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={14}/>
                        </View>
                    </BaseTouchable>
                }
            </View>
        )
    }

    const renderComboItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <BaseIcon
                            source={{
                                uri: props.item.postAvatarImage?.url,
                            }}
                            size={64}
                            resizeMode='cover'
                        />
                        {renderTypeBadge(props.item.postType?.code ?? '')}
                    </View>
                    <View style={styles.descContainer}>
                        <Text style={styles.txtItemTitle} numberOfLines={1}>
                            {
                                props.item?.productName
                            }
                        </Text>
                        <Text style={styles.txtAmount} numberOfLines={1}>
                            {
                                `Số lượng: ${props.item?.postQuantity ?? 0}`
                            }
                        </Text>
                        <View style={{flexGrow: 1, justifyContent: 'flex-end'}}>
                            <Text style={styles.txtPrice}>
                                {formatCurrency(
                                    props?.item?.finalPrice
                                )}
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {props?.item.subCartItems?.map((i, index) => {
                        const newArr = [...(props?.item.subCartItems || [])]
                        var isLast = false
                        if (newArr?.length === 0) return
                        if (newArr?.length === 1 || newArr?.length - 1 === index) {
                            // return <BaseImage source={line1} style={{width: 34, height: 40}} />
                            isLast = true
                        }
                
                        return (
                            <View style={{height: 64, flexDirection: 'row'}}>
                                <View style={{width: 64, height: 64, paddingLeft: 32}}>
                                    {
                                        isLast ?
                                        <BaseImage source={line1} style={{width: 34, height: 40, marginLeft: 2}} resizeMode='cover'/>
                                        : <BaseImage source={line2} style={{width: 34, height: 65, marginRight: 0}} resizeMode='cover'/>
                                    }
                                    
                                </View>
                                <View style={{flexDirection: 'column', flexShrink: 1, justifyContent: 'center', gap: 4, paddingHorizontal: 8, paddingTop: 8}}>
                                    <Text style={{fontSize: 12, fontWeight: '600', color: Colors.text3}} numberOfLines={1}>{i.name}</Text>
                                    <Text style={{fontSize: 12, fontWeight: '400', color: Colors.text2}}>Số lượng: {i.postQuantity}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
                {(props?.item.subCartItems[0]?.subCartItems && props?.item.subCartItems[0]?.subCartItems.length > 0) && 
                    <BaseTouchable hitSlop={{top: 5, bottom: 5}} onPress={() => {
                        setIsOpenAdditionProducts(true)
                    }}>
                        <View style={{flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={{fontSize: 12, fontWeight: '400', color: Colors.orange}}>
                                {`Có sản phẩm mua kèm và sản phẩm tặng kèm`}
                            </Text>
                            <BaseIcon source={ic_arrow_right} size={14}/>
                        </View>
                    </BaseTouchable>
                }
            </View>
        )
    }

    const renderOrderAdditionProductsSheet = () => {
        return (
            <Actionsheet
                isOpen={isOpenAdditionProducts}
                onClose={() => {
                    setIsOpenAdditionProducts(false)
                }}
            >
                <Actionsheet.Content style={styles.sheetContent}>
                    <View style={[styles.sheetWrapper, {gap: 2}]}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>Sản phẩm mua kèm</Text>
                            <BaseTouchable
                                onPress={() => setIsOpenAdditionProducts(false)}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        {additionProducts.map((item) => {
                            return (
                                <View style={{flexDirection: 'row', height: 60, justifyContent: 'flex-start', alignItems: 'center'}}>
                                    <BaseIcon source={{uri: item.postAvatarImage?.url}} size={50} resizeMode='cover' customStyle={{borderRadius: 4}}/>
                                    <View style={{flexGrow: 1, flexShrink: 1, alignSelf: 'stretch', justifyContent: 'center', alignItems: 'flex-start', gap: 2, marginHorizontal: 12}}>
                                        <Text style={{fontSize: 14, fontWeight: '500', color: Colors.text3}} numberOfLines={1}>{item.name ?? ''}</Text>
                                        <Text style={{fontSize: 12, fontWeight: '500', color: Colors.text2}}>{`${formatCurrency(item.finalPrice ?? 0)} • Số lượng: ${item.postQuantity ?? 1}`}</Text>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        )
    }

    const renderPostItem = () => {
        switch (props?.item.postType.code) {
            case 'COMBO':
                return renderComboItem()
            case 'GROUP':
                return renderGroupItem()
            default: 
                return renderSingleItem()    
        }
    }

    return (
        <BaseTouchable style={{alignSelf: 'stretch'}} activeOpacity={1}>
            <View style={[styles.container]}>
                {renderPostItem()}
                {/* {renderOrderAdditionProductsSheet()} */}
            </View>
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: Colors.white,
        marginVertical: 0,
        padding: 12,
    },
    titleContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    bodyContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        // marginTop: 20,
        // backgroundColor: 'red'
    },
    imageContainer: {
        width: 64,
        height: 64,
        maxWidth: 64,
        maxHeight: 64,
        borderRadius: 4,
        overflow: 'hidden',
    },
    badgeContainer: {
        position: 'absolute',
        top: 0,
        right: 0,
        paddingVertical: 2,
        paddingHorizontal: 4,
        borderBottomLeftRadius: 4,
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'space-between',
    },
    txtTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '500',
    },
    txtOrderCartTypeMain: {
        color: Colors.orange,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.orange,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    txtOrderCartTypePick: {
        color: Colors.blue2,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.blue2,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    txtStatus: {
        color: Colors.success,
        fontSize: 10,
        fontWeight: '500',
        borderColor: Colors.success,
        borderWidth: 0.5,
        borderRadius: 6,
        padding: 4,
    },
    txtBadge: {
        fontSize: 10,
        fontWeight: '500',
        color: Colors.white2,
        overflow: 'hidden',
    },
    txtItemTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '600',
    },
    txtAmount: {
        color: Colors.text2,
        fontSize: 12,
        fontWeight: '400',
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 16,
        fontWeight: '500',
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 34,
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
        width: '100%',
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
    },
})

export default CustomCardProductItemCard
