import React, {memo, useState, useEffect} from 'react'
import {StyleSheet, View, Text} from 'react-native'
import Header from './components/Header'
import {Colors, rootNavigation} from '@/common'
import ChipSelectionControl from '../home/components/ChipSelectionControl'
import {getDisplayGroup} from '../home/helper'

const Refund = () => {
    const [displayGroup, setDisplayGroup] = useState<any>([])

    useEffect(() => {
        getDisplayGroup((displayGroup) => {
            setDisplayGroup(displayGroup)
        })
    }, [])

    const renderItemContent = (title) => {
        return (
            <View style={styles.itemContent}>
                <View style={styles.period} />
                <View style={styles.itemContentRight}>
                    <Text style={styles.txtContent}>{title}</Text>
                </View>
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <Header
                title="Trà hàng/Hoàn tiền"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <View style={styles.body}>
                <ChipSelectionControl
                    multiSelect={false}
                    data={displayGroup}
                    disable={true}
                />
                <View style={styles.content}>
                    {renderItemContent('Đổi/ trả miễn phí trong vòng 7 ngày kể từ ngày giao hàng nếu do lỗi từ nhà sản xuất')}
                    {renderItemContent('Đổi size các loại khí cụ chỉnh nha Henry Schein (Nếu còn seal).')}
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
    },
    content: {
        flex: 1,
        backgroundColor: Colors.white,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        marginTop: 16,
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    txtContent: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.gray5,
    },
    itemContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    period: {
        width: 4,
        height: 4,
        borderRadius: 4,
        backgroundColor: Colors.gray5,
        marginRight: 12,
        marginLeft: 12,
        marginTop: 8,
    },
    itemContentRight: {
        flex: 1,
    },
})

export default memo(Refund)
