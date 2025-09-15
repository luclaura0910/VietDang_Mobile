import {showToast, startFeature} from '@/common';
import {CategoryRealm, axiosInstance, clearRealm, saveArrayRealm} from '@/core';
import {Button, Text} from 'native-base';
import React, {memo, useCallback} from 'react';
import {FlatList, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

const isEqual = (prevProps, nextProps) =>
    prevProps.item?.name === nextProps.item?.name;

const Item = memo(({item}: {item: CategoryRealm}) => {
    return (
        <View>
            {/* <Image source={{uri: url}} style={{width: 100, height: 100}} /> */}
            <Text>{item.name}</Text>
            {/* <Text>{item.albumId}</Text>
            <Text>{item.title}</Text> */}
        </View>
    );
}, isEqual);

const GET_DATA = 'Get Data';
const TOAST = 'Toast';
const PUSH = 'PushFeature';
const CLEAR = 'Clear';

const HomeScreenTest = memo(() => {
    const data = [];

    const getDataFromBE = () => {
        axiosInstance
            .get('/category')
            .then(({response}) => {
                if (response.length)
                    saveArrayRealm(CategoryRealm.TAG, response);
            })
            .catch(() => {});
    };

    const key = useCallback((item) => `list_${item.name}`, []);

    // const onDataLocal = (data: []) => {
    //     setData([...data]);
    // };

    const toastText = () => {
        showToast({
            title: 'successes',
        });
    };

    const pushFeature = () => {
        startFeature({
            feature: 'MyProfile',
            onResult: (test) => alert(JSON.stringify(test)),
        });
    };

    const clearData = () => {
        clearRealm(CategoryRealm.TAG);
    };

    const renderItem = ({item}) => {
        return <Item item={item} />;
    };

    return (
        <SafeAreaView style={styles.container}>
            <Button onPress={getDataFromBE}>{GET_DATA}</Button>
            <Button onPress={toastText}>{TOAST}</Button>
            <Button onPress={pushFeature}>{PUSH}</Button>
            <Button onPress={clearData}>{CLEAR}</Button>
            <FlatList data={data} renderItem={renderItem} keyExtractor={key} />
        </SafeAreaView>
    );
});

const styles = {
    container: {flex: 1, backgroundColor: 'white'},
};

Item.displayName = 'Item';
HomeScreenTest.displayName = 'HomeScreenTest';
export default HomeScreenTest;
