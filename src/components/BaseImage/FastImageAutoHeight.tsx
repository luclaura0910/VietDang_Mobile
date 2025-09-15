import {getImageSource} from '@/common';
import React, {FC, memo, useEffect, useState} from 'react';
import {
    ActivityIndicator,
    Image,
    ImageStyle,
    StyleSheet,
    TextStyle,
    ViewStyle,
} from 'react-native';
import FastImage, {FastImageProps} from 'react-native-fast-image';

interface Props {
    source: any;
    style?: ViewStyle | TextStyle | ImageStyle;
}

const FastImageAutoHeight: FC<FastImageProps | Props> = memo((props: any) => {
    const [aspectRatio, setAspectRatio] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect((): any => {
        const {source, style} = props;
        const {width, height} = (style as any) || {};
        if (height) return !!width && setAspectRatio(width / height);
        let sourceFormat = getImageSource(source);
        if (typeof sourceFormat !== 'string' && sourceFormat.uri) {
            sourceFormat = sourceFormat.uri;
        }
        if (!sourceFormat) return;

        Image.getSize(sourceFormat, (widthImage, heightImage) => {
            setAspectRatio(widthImage / heightImage);
        });
    }, [props.source]);

    if (!aspectRatio) return null;

    return (
        <>
            <FastImage
                {...props}
                source={getImageSource(props?.source)}
                style={[props.style, {aspectRatio}]}
                onLoadStart={() => {
                    setLoading(true);
                }}
                onLoadEnd={() => {
                    setLoading(false);
                }}
            />
            {loading && (
                <ActivityIndicator
                    color={'#1BB1E6'}
                    size={'large'}
                    style={styles.loading}
                />
            )}
        </>
    );
});

const styles = StyleSheet.create({
    loading: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
});

export {FastImageAutoHeight};
