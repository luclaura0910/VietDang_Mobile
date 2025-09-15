import {Colors, Spacing} from '@/common';
import {FlashList} from '@shopify/flash-list';
import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {useHistoryDetailTab} from '../hooks';
import DetailItemHistory from './DetailItemHistory';

const HistoryDetailTab = ({orderId}) => {
    const {listData} = useHistoryDetailTab(orderId);

    const renderItem = ({item}) => {
        return <DetailItemHistory detailItem={item} />;
    };

    return (
        <View style={styles.container}>
            <FlashList
                data={listData}
                renderItem={renderItem}
                estimatedItemSize={50}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: Spacing[2],
        paddingHorizontal: Spacing[6],
        backgroundColor: Colors.trueGray[100],
    },
});

export default memo<any>(HistoryDetailTab);
