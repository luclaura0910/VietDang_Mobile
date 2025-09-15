/* eslint-disable no-unused-vars */
import { StyleProp, ViewStyle } from "react-native";

export type AnimationConfig = {
    easing?: (value: number) => number;
    duration?: number;
    delay?: number;
    scale?: number;
};

export type StarRatingProps = {
    rating: number;
    onChange: (rating: number) => void;
    minRating?: number;
    color?: string;
    emptyColor?: string;
    maxStars?: number;
    starSize?: number;
    enableHalfStar?: boolean;
    enableSwiping?: boolean;
    style?: StyleProp<ViewStyle>;
    starStyle?: StyleProp<ViewStyle>;
    animationConfig?: AnimationConfig;
    testID?: string;
};

export type StarDisplayProps = {
    rating: number;
    color?: string;
    emptyColor?: string;
    maxStars?: number;
    starSize?: number;
    style?: StyleProp<ViewStyle>;
    starStyle?: StyleProp<ViewStyle>;
    testID?: string;
};