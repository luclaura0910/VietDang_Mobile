import {Colors, Radius, Spacing} from '@/common';
import React, {FC, memo, useMemo} from 'react';
import {Text, StyleSheet, TouchableOpacity} from 'react-native';

interface Props {
    isSelected?: boolean;
    text?: string;
    // eslint-disable-next-line no-unused-vars
    onChangeValue?: (isSelected: boolean) => void;
}

const ButtonSelected: FC<Props> = ({
    isSelected = false,
    text = '',
    onChangeValue,
}) => {
    const colorMain = useMemo(
        () => (isSelected ? Colors.primary[600] : Colors.black),
        [isSelected],
    );

    const onPress = () => {
        onChangeValue?.(!isSelected);
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.container, {borderColor: colorMain}]}
        >
            <Text style={[styles.text, {color: colorMain}]}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: Spacing[1],
        paddingHorizontal: Spacing[2],
        borderRadius: Radius.xl,
        borderWidth: 1,
        margin: Spacing[1],
    },
    text: {fontSize: 14, textAlign: 'center'},
});

export default memo(ButtonSelected);
