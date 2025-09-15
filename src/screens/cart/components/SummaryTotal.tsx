import {Colors, Spacing, formatCurrency} from '@/common'
import {RefreshNumber} from '@/components'
import {Button, Checkbox, HStack, Text} from 'native-base'
import React, {FC, memo, useState} from 'react'
import {StyleSheet, View} from 'react-native'
import {ISummaryTotalProps} from '../types'
import {useTranslation} from '@/core'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'

const SummaryTotalTemp: FC<ISummaryTotalProps> = ({
    titleButton,
    totalAmount,
    disabled,
    onPress,
    setCheck,
    check,
    showTotalAmount,
}) => {
    const {t} = useTranslation()
    // const [check, setCheck] = useState(false)
    // const onCheckAll = (value) => {
    //     onPressSelectedAll(value)
    // }

    return (
        // <View style={[styles.container, style]}>
        //     <View style={styles.flex1}>
        //         {!!onPressSelectedAll && (
        //             <Checkbox
        //                 value=""
        //                 onChange={onCheckAll}
        //                 isChecked={isSelectAll}
        //             >
        //                 <Text>{t('payment.selectAll')}</Text>
        //             </Checkbox>
        //         )}
        //         {!!totalCartItem && (
        //             <Text>
        //                 {t('product.numberProduct').replace(
        //                     '{quantity}',
        //                     totalCartItem + '',
        //                 )}
        //             </Text>
        //         )}
        //         {!!showTotalAmount && (
        //             <HStack style={styles.viewAmount}>
        //                 <Text>{t('orderStatus.itemTotal')}</Text>
        //                 <RefreshNumber
        //                     formatter={formatCurrency}
        //                     style={{color: Colors.blue[700]}}
        //                     value={totalAmount}
        //                 />
        //             </HStack>
        //         )}
        //     </View>
        //     {/* {!!onPress && (
        //         <Button
        //             disabled={disabled}
        //             colorScheme={disabled ? 'gray' : 'primary'}
        //             onPress={onPress}
        //         >
        //             {titleButton}
        //         </Button>
        //     )} */}
        //     {!!onPress && (
        //         <BaseTouchable
        //             onPress={onPress}
        //             disabled={disabled}
        //             style={[
        //                 styles.btnPayment,
        //                 {backgroundColor: disabled ? 'gray' : Colors.orange},
        //             ]}
        //         >
        //             <Text style={styles.txtPayment}>{titleButton}</Text>
        //         </BaseTouchable>
        //     )}
        // </View>
        <View style={styles.btnBottom}>
            <View style={styles.left}>
                <Checkbox value="" onChange={setCheck} isChecked={check}>
                    <Text style={styles.txtSelectAll}>
                        {t('payment.selectAll')}
                    </Text>
                </Checkbox>
            </View>
            <View style={styles.right}>
                {showTotalAmount && (
                    <View style={styles.total}>
                        <Text style={styles.txtTotal}>{'Tổng'}</Text>
                        <RefreshNumber
                            formatter={formatCurrency}
                            style={{color: Colors.orange, marginRight: 16}}
                            value={totalAmount}
                        />
                    </View>
                )}
                {!!onPress && (
                    <BaseTouchable
                        onPress={onPress}
                        disabled={disabled}
                        style={[
                            styles.btnPayment,
                            {
                                backgroundColor: disabled
                                    ? 'gray'
                                    : Colors.orange,
                            },
                        ]}
                    >
                        <Text style={styles.txtPayment}>{titleButton}</Text>
                    </BaseTouchable>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing[4],
        paddingBottom: Spacing[4],
        paddingTop: Spacing[2],
        marginHorizontal: -Spacing[1],
    },
    viewAmount: {
        marginVertical: Spacing[3],
        alignItems: 'center',
    },
    flex1: {
        flex: 1,
    },
    btnPayment: {
        paddingHorizontal: 10,
        paddingVertical: 9,
        borderRadius: 12,
    },
    txtPayment: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
        color: Colors.white,
    },
    btnBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingBottom: 30,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.white,
        paddingTop: 14,
    },
    total: {
        alignItems: 'flex-end',
    },
    txtTotal: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginRight: 16,
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtSelectAll: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
    },
})

export const SummaryTotal = memo(SummaryTotalTemp)
