import {Spacing} from '@/common';
import {FlashList} from '@shopify/flash-list';
import React, {FC, memo, useCallback} from 'react';
import {StyleSheet} from 'react-native';
import SampleCartItem from './components/SampleCartItem';
import {useListSampleCart} from './hooks';

const ListSampleCart: FC<any> = ({onShowDetailSampleCart, isMy = false}) => {
    const {list, confirmCloneCart} = useListSampleCart(isMy);

    const keyExtractor = useCallback((_, index) => `listSample${index}`, []);

    const renderItem = useCallback(({item}) => {
        return (
            <SampleCartItem
                item={item}
                isMy={isMy}
                onPressDetail={onShowDetailSampleCart}
                confirmCloneCart={confirmCloneCart}
            />
        );
    }, []);

    return (
        <FlashList
            contentContainerStyle={styles.container}
            keyExtractor={keyExtractor}
            data={list}
            renderItem={renderItem}
            estimatedItemSize={50}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: Spacing[2],
        paddingTop: Spacing[2],
        paddingBottom: Spacing[4],
    },
});

export default memo(ListSampleCart);
