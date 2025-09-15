import {Colors, Spacing} from '@/common';
import {Text} from 'native-base';
import React, {FC, memo} from 'react';
import {StyleSheet, View} from 'react-native';

interface Props {
    title?: string;
    value?: string;
    alignItems?: 'flex-start' | 'center';
}

const ContractInfo: FC<Props> = ({title, value, alignItems = 'center'}) => {
    return (
        <View style={{alignItems}}>
            <Text fontSize={'xs'} style={styles.title}>
                {title}
            </Text>
            <Text>{value}</Text>
        </View>
    );
};

export default memo(ContractInfo);

const styles = StyleSheet.create({
    title: {
        color: Colors.trueGray[400],
        marginBottom: Spacing[1],
    },
});
