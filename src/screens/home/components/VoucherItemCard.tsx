import {imgVoucher} from '@/assets'
import {Colors} from '@/common'
import {BaseImage} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet, View} from 'react-native'

interface VoucherItemCardProps {
    key?: number
    onPress?(): void
    title?: string
    date?: string
    price?: string
    percent?: string
}

const VoucherItemCard = (props: VoucherItemCardProps) => {
    const {
        title = 'Giảm 15% toàn ngành',
        date = 'Hạn sử dụng: 15/10/2024',
        price = 'Đơn tối thiểu 5,000,000đ',
        percent = '15',
        onPress,
    } = props
    return (
        <BaseTouchable
            key={props.key}
            customStyle={styles.container}
            onPress={onPress}
        >
            <View>
                <BaseImage source={imgVoucher} style={styles.imgVoucher} />
                <Text style={styles.txtPercent}>{percent}%</Text>
            </View>
            <View style={styles.right}>
                <Text style={styles.txtTitle}>{title}</Text>
                <Text style={styles.txtPrice}>{date}</Text>
                <Text style={styles.txtDate}>{price}</Text>
            </View>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: Colors.grey_fund_3,
        width: 236,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 0.5,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
        marginRight: 16,
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    right: {
        flex: 1,
        paddingLeft: 12,
        paddingVertical: 12,
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    txtPrice: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 12,
    },
    txtDate: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 4,
    },
    txtPercent: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
        color: Colors.white,
        transform: [{rotate: '-90deg'}],
        position: 'absolute',
        alignSelf: 'center',
        top: 30,
    },
    imgVoucher: {
        height: 97,
        width: 48,
        resizeMode: 'contain',
    },
})
export default VoucherItemCard
