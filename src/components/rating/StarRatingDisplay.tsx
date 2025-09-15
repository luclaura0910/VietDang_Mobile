import { Colors } from '@/common';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import StarIcon from './StarIcon';
import {StarDisplayProps} from './types';
import {getStars} from './utils';

const { [500]: defaultColor } = Colors.amber;

const StarRatingDisplay = ({
    rating,
    maxStars = 5,
    starSize = 32,
    color = defaultColor,
    emptyColor = color,
    style,
    starStyle,
    testID,
}: StarDisplayProps) => {
    return (
        <View style={[styles.starRating, style]} testID={testID}>
            {getStars(rating, maxStars).map((starType, i) => {
                return (
                    <View key={i} style={starStyle}>
                        <StarIcon
                            type={starType}
                            size={starSize}
                            color={starType === 'empty' ? emptyColor : color}
                        />
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    starRating: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
    },
});

export default StarRatingDisplay;
