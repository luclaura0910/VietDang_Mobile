import React, {memo, useCallback, useEffect, useState} from 'react';
import {Button as RNButton, FlatList, Text, View} from 'react-native';
import {buildNumber, buildVersion} from '../../../appVersion.json';
import {CategoryRealm, FastStore, axiosInstance, saveRealm} from '@/core';

const SettingScreen = memo(() => {
    const data = [];
    // const [data, setData] = useState([]);
    const [textFastStore, setTextFastStore] = useState<
        string | undefined | null
    >('chua co');

    useEffect(() => {
        // AlbumRealm.getRealm((albums) => {
        //     setData(albums);
        // });
        getFastStore();
    }, []);

    const getDataFromBE = () => {
        axiosInstance.get('/albums').then(() => {
            // AlbumRealm.saveArray(data);
        });
    };

    const key = useCallback((_, index) => `list_${index}`, []);

    const clearAllData = () => {};

    const changePhoto = () => {
        saveRealm(CategoryRealm.TAG, {
            id: 1,
            name: 'vu manh tung',
            description: 'string',
            type: 'string',
            avatarImage: {},
        });
    };

    const getFastStore = async () => {
        setTextFastStore(FastStore.getString('test'));
    };

    const setItem = async () => {};

    const renderItem = ({item}) => {
        return (
            <View>
                <Text>{item.title}</Text>
                <Text>{item.userId}</Text>
            </View>
        );
    };

    return (
        <View>
            <Text>{buildVersion}</Text>
            <Text>{buildNumber}</Text>
            <Text>{textFastStore}</Text>
            <View>
                <RNButton title="Get Albums" onPress={getDataFromBE} />
                <RNButton title="Change Photo" onPress={changePhoto} />
            </View>
            <RNButton title="setItem" onPress={setItem} />
            <RNButton title="Clear all Data" onPress={clearAllData} />
            <FlatList data={data} renderItem={renderItem} keyExtractor={key} />
        </View>
    );
});

SettingScreen.displayName = 'HomeScreen';
export default SettingScreen;
