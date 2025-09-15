import {Radius, Spacing, WidthScreen, getImageSource} from '@/common';
import {Text} from 'native-base';
import React, {FC, memo} from 'react';
import {StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import FastImage, {ImageStyle} from 'react-native-fast-image';

const CATEGORY_WIDTH = WidthScreen / 4 - 10;

interface Props {
    style?: ViewStyle;
    image?: any;
    styleText?: TextStyle;
    styleImage?: ImageStyle;
    styleViewImage?: ViewStyle;
    text?: string | null;
}

const IconText: FC<Props> = memo(
    ({style, image, text, styleText, styleImage, styleViewImage}) => {
        return (
            <View style={[styles.container, style]}>
                <View style={styleViewImage}>
                    <FastImage
                        resizeMode="cover"
                        source={getImageSource(image)}
                        style={[styles.imageCategory, styleImage]}
                    />
                </View>
                {!!text && (
                    <Text
                        fontSize={'sm'}
                        style={[styles.styleText, styleText]}
                        numberOfLines={2}
                    >
                        {text}
                    </Text>
                )}
            </View>
        );
    },
);

export {IconText};

const styles = StyleSheet.create({
    container: {flex: 1, alignItems: 'center', marginVertical: Spacing['1.5']},
    imageCategory: {
        width: CATEGORY_WIDTH,
        height: CATEGORY_WIDTH,
        borderRadius: Radius.md,
    },
    styleText: {
        textAlign: 'center',
        marginTop: Spacing[2],
        maxWidth: CATEGORY_WIDTH,
    },
});
