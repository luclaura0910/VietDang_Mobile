import {Colors} from '@/common'
import React, {memo} from 'react'
import {StyleSheet, View, Text} from 'react-native'

interface ProductSummaryCardProps {
    titleCard?: string
    title1?: string
    value1?: string
    title2?: string
    value2?: string
    title3?: string
    value3?: string
    title4?: string
    value4?: string
}

const ProductSummaryCard = (props: ProductSummaryCardProps) => {
    const {
        titleCard = '',
        title1 = '',
        value1 = '',
        title2 = '',
        value2 = '',
        title3 = '',
        value3 = '',
        title4 = '',
        value4 = '',
    } = props
    const rowSummaryCard = (title, value) => {
        return (
            <View style={styles.rowSummaryCard}>
                <Text numberOfLines={1} style={styles.txtTitle}>
                    {title}
                </Text>
                <Text numberOfLines={1} style={styles.txtValue}>
                    {value}
                </Text>
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <Text style={styles.txtProductDescription}>{titleCard}</Text>
            <View style={styles.border} />
            {rowSummaryCard(title1, value1)}
            {rowSummaryCard(title2, value2)}
            {rowSummaryCard(title3, value3)}
            {rowSummaryCard(title4, value4)}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.white,
        paddingHorizontal: 12,
        paddingVertical: 12,
        marginTop: 24,
        backgroundColor: 'rgba(228, 228, 228, 0.5)',
    },
    txtProductDescription: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    border: {
        height: 1,
        backgroundColor: Colors.white,
        width: '100%',
        marginTop: 16,
    },
    rowSummaryCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.text2,
    },
    txtValue: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
})

export default memo(ProductSummaryCard)
