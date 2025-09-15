import {icArrowLeft} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet, View, FlatList} from 'react-native'
import VoucherItemCard from './VoucherItemCard'

const NormalSectionCard = () => {
    function handleRenderItem({item}: any) {
        return <VoucherItemCard onPress={() => alert(item.id)} />
    }

    return (
        <View style={styles.container}>
            <BaseTouchable customStyle={styles.titleSection}>
                <Text style={styles.txtTitleSection}>Voucher cực hot</Text>
                <BaseIcon size={24} source={icArrowLeft} />
            </BaseTouchable>
            <View style={styles.body}>
                <FlatList
                    data={[{id: 1}, {id: 2}, {id: 3}]}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 32,
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    txtTitleSection: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    body: {
        marginTop: 10,
        // backgroundColor: 'red'
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
    },
})
export default NormalSectionCard
