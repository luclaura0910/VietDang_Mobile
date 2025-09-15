import {Colors, Spacing} from '@/common';
import React, {FC} from 'react';
import {View} from 'react-native';

interface Props {
    backgroundColor?: string;
    height?: number;
    width?: number;
    [key: string]: any;
}

const Horizontal: FC<Props> = ({
    backgroundColor = Colors.primary[600],
    height = 1,
}) => {
    return (
        <View
            style={[
                styles.horizontal,
                {
                    height,
                    backgroundColor,
                },
            ]}
        />
    );
};

const Vertical: FC<Props> = ({
    backgroundColor = Colors.primary[600],
    width = 1,
}) => {
    return (
        <View
            style={[
                styles.vertical,
                {
                    width,
                    backgroundColor,
                },
            ]}
        />
    );
};

const Line: FC<Props> & {Horizontal} & {Vertical} = (props) => (
    <Horizontal {...props} />
);

Line.Horizontal = Horizontal;
Line.Vertical = Vertical;

const styles = {
    horizontal: {width: '100%', marginVertical: Spacing[1]},
    vertical: {height: '100%', marginVertical: Spacing[1]},
};

export {Line};

export default Line;
