import {Colors, FontSizes, Radius, Spacing} from '@/common';
import React from 'react';
import {Text} from 'native-base';

export const TextCombo = (props) => (
    <TextPostType style={styles.textCombo} {...props} />
);

export const TextGroup = (props) => (
    <TextPostType style={styles.textGroup} {...props} />
);

const TextPostType = ({children, ...props}) => (
    <Text {...props}>{children}</Text>
);

const styles = {
    textCombo: {
        backgroundColor: Colors.blue,
        fontSize: FontSizes['2xs'],
        marginVertical: Spacing[1],
        padding: Spacing[1],
        borderRadius: Radius.md,
        overflow: 'hidden',
        color: Colors.white,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
    },
    textGroup: {
        backgroundColor: Colors.gold_06,
        fontSize: FontSizes['2xs'],
        marginVertical: Spacing[1],
        padding: Spacing[1],
        borderRadius: Radius.md,
        overflow: 'hidden',
        color: Colors.white,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
    },
};

export const Post_Type_Config = {
    COMBO: TextCombo,
    GROUP: TextGroup,
};
