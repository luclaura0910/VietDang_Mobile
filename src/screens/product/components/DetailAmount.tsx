import {Colors, Spacing, formatCurrency} from '@/common';
import {HStack, Text} from 'native-base';
import React, {FC, memo} from 'react';
import {StyleSheet, View} from 'react-native';
import BannerText from './BannerText';

interface DetailAmountProps {
    amount?: number;
    promotionAmount?: number;
    percentPromotion?: number;
}

const DetailAmount: FC<DetailAmountProps> = ({
    amount,
    promotionAmount,
    percentPromotion,
}) => {
    return (
        <HStack alignItems={'center'} style={styles.container}>
            <View style={styles.marginRight}>
                <Text fontSize={'2xl'} style={styles.amount}>
                    {promotionAmount
                        ? formatCurrency(promotionAmount)
                        : formatCurrency(amount)}
                </Text>
                {!!promotionAmount && (
                    <Text fontSize={'xl'} style={styles.amountPromotion}>
                        {formatCurrency(amount)}
                    </Text>
                )}
            </View>
            {!!percentPromotion && (
                <BannerText
                    text={`-${Math.round(percentPromotion)}%`}
                    fill={Colors.black}
                />
            )}
        </HStack>
    );
};

export default memo(DetailAmount);

const styles = StyleSheet.create({
    container: {marginVertical: Spacing[2]},
    amount: {
        fontWeight: 'bold',
        color: Colors.red[600],
        marginBottom: Spacing[1],
    },
    marginRight: {marginRight: Spacing[3]},
    amountPromotion: {
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
    },
});
