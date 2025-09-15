import {icArrowLeft, imgFlashSale} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {StyleSheet, View, FlatList} from 'react-native'
import FlashSaleItemCard from './FlashSaleItemCard'
import {BaseImage} from '@/components'
import CountDown from './CountDownTime'
import { Colors } from '@/common'

const SpecialSectionCard = () => {
    function handleRenderItem() {
        return <FlashSaleItemCard />
    }

    return (
        <View style={styles.container}>
            <BaseTouchable customStyle={styles.titleSection}>
                <View style={styles.titleLeft}>
                    <BaseImage
                        source={imgFlashSale}
                        style={styles.imgFlashSale}
                    />
                    <CountDown
                        size={10}
                        until={1000}
                        onFinish={() => null}
                        digitStyle={styles.digitStyle}
                        digitTxtStyle={styles.digitTxtStyle}
                        showSeparator={false}
                        timeToShow={['H', 'M', 'S']}
                        timeLabels={{m: null, s: null}}
                    />
                </View>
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
export default SpecialSectionCard
