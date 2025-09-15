import {Text, View} from 'react-native';
import React from 'react';
import {Button} from 'native-base';
import {axiosInstance} from '@/core';
import screen2 from './screen2';
import {startFeature} from '@/common';

const screen1 = (prop) => {
    const onPop = () => {
        prop.navigator?.pop?.();
    };

    const onDismiss = () => {
        prop.navigator?.dismiss?.({title: 'Confirm'});
    };

    const onPush = () => {
        prop.navigator?.push({
            screen: screen2,
            options: {
                title: 'Day la My Profile 2',
            },
        });
    };

    const startPayment = () => {
        startFeature({
            feature: 'Cart',
            params: {item: 'payment'},
            onResult: (test) => alert(JSON.stringify(test)),
        });
    };

    const callApi = () => {
        axiosInstance
            .get('/photosSai')
            .then(() => {})
            .catch(() => {});
    };

    return (
        <View>
            <Text>screen1 my profile</Text>
            <Button onPress={onPop}>{textPop}</Button>
            <Button onPress={onDismiss}>{textDismiss}</Button>
            <Button onPress={callApi}>{textCallApi}</Button>
            <Button onPress={onPush}>{textOnPush}</Button>
            <Button onPress={startPayment}>{textStartPayment}</Button>
        </View>
    );
};

const textPop = 'pop';
const textDismiss = 'dismiss';
const textCallApi = 'call Api';
const textOnPush = 'onPush';
const textStartPayment = 'startPayment';

export default screen1;
