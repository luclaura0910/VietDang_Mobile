import React, { memo } from 'react';
import { Image, ImageProps, ImageStyle, StyleProp } from 'react-native';
import isEqual from 'react-fast-compare';
interface Props extends ImageProps {
    size: number;
    customStyle?: StyleProp<ImageStyle>;
}

const BaseIcon = (props: Props) => {
    return (
        <Image
            style={[props.customStyle, { width: props.size, height: props.size }]}
            resizeMode={'contain'}
            {...props}
        />
    );
};

export default memo(BaseIcon, isEqual);
