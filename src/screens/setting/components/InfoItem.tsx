import {
    StyleSheet,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import React, {FC, useMemo} from 'react';
import {Text} from 'native-base';
import {Colors, Spacing} from '@/common';

interface Props {
    style?: ViewStyle;
    styleValue?: TextStyle;
    title?: string;
    value?: string;
    onPress?: any;
}

const InfoItem: FC<Props> = ({
    style,
    styleValue,
    title = '',
    value = '',
    onPress,
}) => {
    const Comp = useMemo(() => (onPress ? TouchableOpacity : View) as any, []); 

    return (
        <Comp onPress={onPress} style={[styles.container, style]}>
            <Text fontSize={'xs'} color={Colors.gray[400]}>
                {title}
            </Text>
            <Text style={styleValue} bold>
                {value}
            </Text>
        </Comp>
    );
};

export default InfoItem;

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        width: '100%',
        padding: Spacing[2],
    },
});
