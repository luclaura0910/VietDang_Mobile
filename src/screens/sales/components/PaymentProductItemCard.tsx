import {
    ic_arrow_right,
    ic_close_modal,
    ic_dot_slide,
    icMinimize,
    icSearchBottom,
    icTicketSale,
    line1,
    line2,
} from '@/assets'
import {Colors, formatCurrency, startFeature} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack} from 'native-base'
import {FC, memo, useState} from 'react'
import {View, Text, StyleSheet} from 'react-native'

interface PaymentProductItemCardProps {
    item: any
    onPressAddition?(): void
    isPayment?: boolean
}

const PaymentProductItemCard = (props: PaymentProductItemCardProps) => {
    const renderItem = () => {
        return (
            <View>
                <View style={styles.bodyContainer}>
                    <View style={styles.imageContainer}>
                        <View
                            style={{
                                height: 64,
                                width: 2,
                                left: 33.5,
                                backgroundColor: Colors.border2,
                                borderRadius: 2,
                            }}
                        />
                        <View
                            style={[
                                styles.badgeContainer,
                                {backgroundColor: Colors.blue2},
                            ]}
                        >
                            <Text style={styles.txtBadge}>Combo</Text>
                        </View>
                    </View>
                    <View style={styles.descContainer}>
                        <View style={{flexDirection: 'row'}}>
                            <Text
                                style={[styles.txtItemTitle, {flex: 1}]}
                                numberOfLines={2}
                            >
                                {props.item?.productName}
                            </Text>
                            <BaseTouchable>
                                <BaseIcon size={20} source={icMinimize} />
                            </BaseTouchable>
                        </View>
                        <View style={{flexGrow: 1, marginTop: 8}}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}
                            >
                                <Text style={styles.txtPrice}>
                                    {formatCurrency(props?.item?.finalPrice)}
                                </Text>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.text2,
                                    }}
                                >
                                    Tổng SL:
                                    <Text style={{color: Colors.text3}}>2</Text>
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{backgroundColor: 'transparent'}}>
                    {props?.item.subCartItems?.map((i, index) => {
                        const newArr = [...(props?.item.subCartItems || [])]
                        var isLast = false
                        if (newArr?.length === 0) return
                        if (
                            newArr?.length === 1 ||
                            newArr?.length - 1 === index
                        ) {
                            // return <BaseImage source={line1} style={{width: 34, height: 40}} />
                            isLast = true
                        }
                        return (
                            <View style={{height: 64, flexDirection: 'row'}}>
                                <View
                                    style={{
                                        width: 64,
                                        height: 64,
                                        paddingLeft: 32,
                                    }}
                                >
                                    {isLast ? (
                                        <BaseImage
                                            source={line1}
                                            style={{
                                                width: 34,
                                                height: 40,
                                                marginLeft: 2,
                                            }}
                                            resizeMode="cover"
                                        />
                                    ) : (
                                        <BaseImage
                                            source={line2}
                                            style={{
                                                width: 34,
                                                height: 65,
                                                marginRight: 0,
                                            }}
                                            resizeMode="cover"
                                        />
                                    )}
                                </View>
                                <View
                                    style={{
                                        flexDirection: 'column',
                                        flexShrink: 1,
                                        justifyContent: 'center',
                                        gap: 4,
                                        paddingHorizontal: 8,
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
                                        {i.name}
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
                                            }}
                                        >
                                            <View style={{width: 70}}>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    Mã
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    2104124
                                                </Text>
                                            </View>
                                            <View>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    {`ĐVT   `}
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    Cái
                                                </Text>
                                            </View>
                                            <View>
                                                <Text
                                                    style={styles.txtTitleItem}
                                                >
                                                    Tồn
                                                </Text>
                                                <Text
                                                    style={
                                                        styles.txtSubTitleItem
                                                    }
                                                >
                                                    98
                                                </Text>
                                            </View>
                                        </View>
                                        <View>
                                            <Text style={styles.txtPrice}>
                                                {formatCurrency(200000)}
                                            </Text>
                                            <View
                                                style={{flexDirection: 'row'}}
                                            >
                                                <BaseIcon
                                                    size={12}
                                                    source={icTicketSale}
                                                />
                                                <Text style={styles.oldPrice}>
                                                    300,000 ₫
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )
                    })}
                </View>
                {props.isPayment ? (
                    <>
                        <BaseTouchable>
                            <HStack
                                style={{
                                    justifyContent: 'space-between',
                                    marginTop: 8,
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.blue3,
                                    }}
                                >
                                    {`1 sản phẩm mua kèm`}
                                </Text>
                                <HStack>
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '500',
                                            color: Colors.orange,
                                            marginRight: 8,
                                        }}
                                    >
                                        {formatCurrency(10000)}
                                    </Text>
                                    <BaseIcon
                                        size={16}
                                        source={ic_arrow_right}
                                    />
                                </HStack>
                            </HStack>
                        </BaseTouchable>

                        <BaseTouchable>
                            <HStack
                                style={{
                                    paddingVertical: 8,
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: '400',
                                        color: Colors.orange,
                                    }}
                                >
                                    {`Chọn CTKM`}
                                </Text>
                                <BaseIcon size={16} source={ic_arrow_right} />
                            </HStack>
                        </BaseTouchable>
                    </>
                ) : (
                    <>
                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: '400',
                                color: Colors.blue3,
                                marginTop: 8,
                                marginLeft: 8,
                            }}
                        >
                            {`1 sản phẩm mua kèm:`}
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                padding: 8,
                            }}
                        >
                            <BaseImage style={{height: 40, width: 40}} />
                            <View
                                style={{
                                    marginLeft: 12,
                                    height: 40,
                                    justifyContent: 'center',
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 14,
                                        fontWeight: '600',
                                        color: Colors.text3,
                                    }}
                                >
                                    7 6 1 4 A1 Xi măng gắn Veneer
                                </Text>
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        marginTop: 4,
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '500',
                                            color: Colors.orange,
                                        }}
                                    >
                                        10,000 ₫
                                    </Text>
                                    <View
                                        style={{
                                            height: 3,
                                            width: 3,
                                            borderRadius: 3,
                                            backgroundColor: Colors.text2,
                                            marginHorizontal: 4,
                                        }}
                                    />
                                    <Text
                                        style={{
                                            fontSize: 12,
                                            fontWeight: '400',
                                            color: Colors.text2,
                                        }}
                                    >
                                        SL:
                                        <Text style={{color: Colors.text3}}>
                                            2
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </>
                )}
            </View>
        )
    }

    return (
        <BaseTouchable
            style={{alignSelf: 'stretch', marginTop: 16, marginHorizontal: 12}}
            activeOpacity={1}
        >
            <View style={styles.container}>{renderItem()}</View>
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
        borderRadius: 12,
        elevation: 1,
        shadowColor: Colors.black,
        shadowRadius: 1,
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
        right: 6,
        height: 20,
        width: 48,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.white,
    },
    descContainer: {
        flexGrow: 1,
        flex: 1,
        flexDirection: 'column',
        gap: 2,
        height: '100%',
        justifyContent: 'flex-start',
    },
    txtTitle: {
        color: Colors.text3,
        fontSize: 14,
        fontWeight: '500',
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
        fontSize: 12,
        fontWeight: '600',
    },
    txtAmount: {
        color: Colors.text2,
        fontSize: 12,
        fontWeight: '400',
    },
    txtPrice: {
        color: Colors.orange,
        fontSize: 14,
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
    oldPrice: {
        fontSize: 10,
        fontWeight: '400',
        color: 'gray',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
})

export default PaymentProductItemCard
