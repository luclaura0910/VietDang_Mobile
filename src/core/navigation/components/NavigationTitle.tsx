import {Colors} from '@/common';
import {Text} from 'native-base';
import React from 'react';
import {StyleSheet, View} from 'react-native';

const NavigationTitle = ({title, subTitle, titleStyle, subTitleStyle}) => (
    <View style={styles.container}>
        <View>
            <Text
                fontWeight="medium"
                color={Colors.black}
                style={[styles.titleStyle, titleStyle]}
            >
                {title}
            </Text>
            {subTitle && (
                <Text
                    style={[styles.subTitle, subTitleStyle]}
                    color={Colors.black}
                >
                    {subTitle}
                </Text>
            )}
        </View>
    </View>
);

export default NavigationTitle;

const styles = StyleSheet.create({
    container: {flexDirection: 'row', alignItems: 'center'},
    titleStyle: {fontSize: 14},
    subTitle: {fontSize: 12},
});
