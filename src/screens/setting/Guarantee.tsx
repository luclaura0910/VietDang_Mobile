import React, {memo, useState, useEffect} from 'react'
import {StyleSheet, View, Text} from 'react-native'
import Header from './components/Header'
import {Colors, rootNavigation} from '@/common'
import ChipSelectionControl from '../home/components/ChipSelectionControl'
import {getDisplayGroup} from '../home/helper'

const Guarantee = () => {
    const [displayGroup, setDisplayGroup] = useState<any>([])

    useEffect(() => {
        getDisplayGroup((displayGroup) => {
            setDisplayGroup(displayGroup)
        })
    }, [])

    const renderItemContent = (title, content) => {
        return (
            <View style={styles.itemContent}>
                <View style={styles.period} />
                <View style={styles.itemContentRight}>
                    <Text style={styles.txtTitle}>
                        {title}
                        <Text style={styles.txtContent}>{content}</Text>
                    </Text>
                </View>
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <Header
                title="Bảo hành"
                onPressGoBack={() => rootNavigation.current?.goBack?.()}
            />
            <View style={styles.body}>
                <ChipSelectionControl
                    multiSelect={false}
                    data={displayGroup}
                    disable={true}
                />
                <View style={styles.content}>
                    {renderItemContent(
                        'Panasonic: ',
                        `12 tháng kể từ ngày mua (có chứng minh hóa đơn đỏ), 24 tháng kể từ ngày xuất xưởng/sản xuất`,
                    )}
                    {renderItemContent('K Line: ', `Bảo hành 04 khay`)}
                    {renderItemContent(
                        'Henry Schein: ',
                        `Chưa có, em đang setup`,
                    )}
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
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        color: Colors.orange,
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
        backgroundColor: Colors.orange,
        marginRight: 12,
        marginLeft: 12,
        marginTop: 8,
    },
    itemContentRight: {
        flex: 1,
    },
})

export default memo(Guarantee)
