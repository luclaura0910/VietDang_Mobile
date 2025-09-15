import {Colors, Radius, Shadows, Spacing} from '@/common';
import {countBy} from 'lodash';
import {Circle, FlatList, Text} from 'native-base';
import React, {FC, memo, useCallback, useMemo} from 'react';
import {RefreshControl, StyleSheet, TouchableOpacity} from 'react-native';
import {getAllCartFromBE} from './helper';
import {useDataCart} from './hooks/useDataCart';
import {IListCategoryProps} from './types';

const ListCategoryInCart: FC<IListCategoryProps> = ({keyName, onPress}) => {
    const keyExtractor = useCallback((_, index) => `${keyName}_${index}`, []);

    const {listCart} = useDataCart(keyName);

    const listButton = useMemo(
        () => Object.entries(countBy(listCart, 'categoryName')),
        [listCart],
    );

    const onPressCategory = (categoryName) => {
        onPress?.({categoryName, productTypeName: keyName});
    };

    const renderItem = ({item: [categoryName, value]}) => (
        <ButtonCategory
            categoryName={categoryName}
            value={value}
            onPressCategory={onPressCategory}
        />
    );

    const renderRefresh = useMemo(
        () => (
            <RefreshControl refreshing={false} onRefresh={getAllCartFromBE} />
        ),
        [],
    );

    return (
        <FlatList
            data={listButton}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            refreshControl={renderRefresh}
        />
    );
};

const ButtonCategory = ({categoryName, onPressCategory, value}) => {
    const onPress = () => {
        onPressCategory?.(categoryName);
    };

    return (
        <TouchableOpacity onPress={onPress} style={styles.viewItem}>
            <Text style={styles.title}>{categoryName}</Text>
            <Circle size={5} bg="red.500">
                <Text fontSize={'xs'} style={styles.quantity}>
                    {value}
                </Text>
            </Circle>
        </TouchableOpacity>
    );
};

export default memo(ListCategoryInCart);

const styles = StyleSheet.create({
    viewItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: Spacing[2],
        margin: Spacing[2],
        ...Shadows[2],
        borderRadius: Radius.md,
    },
    title: {marginHorizontal: Spacing[3]},
    quantity: {
        color: Colors.white,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
