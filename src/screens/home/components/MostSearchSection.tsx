import {icArrowLeft, imgFlashSale} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {StyleSheet, View, FlatList, Text} from 'react-native'
import { Colors } from '@/common'
import SearchProductItemCard from './SearchProductItemCard'

const MostSearchSection = () => {
    function handleRenderItem() {
        return <SearchProductItemCard sold/>
    }

    return (
        <View style={styles.container}>
            <BaseTouchable customStyle={styles.titleSection}>
                <Text style={{fontSize: 14, fontWeight: '600', color: Colors.text3}}>
                    Tìm kiếm nhiều nhất
                </Text>
                <BaseIcon size={24} source={icArrowLeft} />
            </BaseTouchable>
            <View style={styles.body}>
                <FlatList
                    data={[
                        {id: 1},
                        {id: 2},
                        {id: 3},
                        {id: 4},
                        {id: 5},
                        {id: 6},
                    ]}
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
        marginTop: 16,
        paddingBottom: 32,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    imgFlashSale: {
        height: 26,
        width: 122,
        resizeMode: 'contain',
        marginRight: 20,
    },
    body: {
        marginTop: 10,
        // backgroundColor: 'red'
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
    },
    titleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    digitStyle: {
        backgroundColor: Colors.text3,
    },
    digitTxtStyle: {
        color: Colors.white
    }
})
export default MostSearchSection
