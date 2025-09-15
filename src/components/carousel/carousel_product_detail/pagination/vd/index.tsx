import React from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import type { SharedValue } from "react-native-reanimated";

import type { DotStyle } from "./PaginationItem";
import { PaginationItem } from "./PaginationItem";

/*
import React from 'react';
import {
  Animated,
  StyleSheet,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
export interface SlidingBorderProps {
  data: Array<Object>;
  scrollX: Animated.Value;
  dotSize?: number;
  borderPadding?: number;
  containerStyle?: ViewStyle;
  dotStyle?: ViewStyle;
  dotContainerStyle?: ViewStyle;
  slidingIndicatorStyle?: ViewStyle;
}

const SlidingBorder = ({
  scrollX,
  data,
  dotSize,
  containerStyle,
  dotStyle,
  dotContainerStyle,
  slidingIndicatorStyle,
  borderPadding,
}: SlidingBorderProps) => {
  const { width } = useWindowDimensions();

  const defaultProps = {
    dotSize: dotSize || 24,
    borderPadding: borderPadding || -5,
  };
  const inputRange = [-width, 0, width];
  const translateX = scrollX.interpolate({
    inputRange,
    outputRange: [
      -defaultProps.dotSize + defaultProps.borderPadding,
      0,
      defaultProps.dotSize + defaultProps.borderPadding,
    ],
  });

  return (
    <View
      style={[
        { height: defaultProps.dotSize },
        styles.container,
        containerStyle,
      ]}
    >
      <Animated.View
        style={[
          {
            width: defaultProps.dotSize + defaultProps.borderPadding,
            height: defaultProps.dotSize + defaultProps.borderPadding,
            borderRadius:
              (defaultProps.dotSize + defaultProps.borderPadding) / 2,
          },
          styles.slidingIndicatorStyle,
          // eslint-disable-next-line react-native/no-inline-styles
          {
            position: 'absolute',
            transform: [{ translateX }],
          },
          slidingIndicatorStyle,
        ]}
      />
      {data.map((_item, index) => {
        return (
          <View
            key={index}
            style={[
              {
                width: defaultProps.dotSize + defaultProps.borderPadding,
              },
              styles.dotContainerStyle,
              dotContainerStyle,
            ]}
          >
            <View
              style={[
                {
                  width: defaultProps.dotSize / 2,
                  height: defaultProps.dotSize / 2,
                  borderRadius: defaultProps.dotSize / 4,
                },
                styles.dotStyle,
                dotStyle,
              ]}
            />
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  dotStyle: {
    backgroundColor: '#347af0',
  },
  dotContainerStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  slidingIndicatorStyle: {
    borderWidth: 1,
    borderColor: '#347af0',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});

export default SlidingBorder;

*/

export interface VDProps<T extends {} = {}> {
  progress: SharedValue<number>
  horizontal?: boolean
  data: Array<T>
  renderItem?: (item: T, index: number) => React.ReactNode
  containerStyle?: StyleProp<ViewStyle>
  dotStyle?: DotStyle
  activeDotStyle?: DotStyle
  size?: number
  onPress?: (index: number) => void
}

export const VD = <T extends {}>(props: VDProps<T>) => {
  const {
    activeDotStyle,
    dotStyle,
    progress,
    horizontal = true,
    data,
    size,
    containerStyle,
    renderItem,
    onPress,
  } = props;

  if (
    typeof size === "string" ||
    typeof dotStyle?.width === "string" ||
    typeof dotStyle?.height === "string"
  )
    throw new Error("size/width/height must be a number");

  return (
    <View
      style={[
        {
          justifyContent: "space-between",
          alignSelf: "center",
        },
        horizontal
          ? {
            flexDirection: "row",
          }
          : {
            flexDirection: "column",
          },
        containerStyle,
      ]}
    >
      {data.map((item, index) => {
        return (
          <TouchableWithoutFeedback
            key={index}
            onPress={() => onPress?.(index)}
          >
            <PaginationItem
              index={index}
              size={size}
              count={data.length}
              dotStyle={dotStyle}
              animValue={progress}
              horizontal={!horizontal}
              activeDotStyle={activeDotStyle}
            >
              {renderItem?.(item, index)}
            </PaginationItem>
          </TouchableWithoutFeedback>
        );
      })}
    </View>
  );
};
