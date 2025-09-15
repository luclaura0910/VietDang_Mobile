import {Colors} from '@/common';
import utils from '../assets/utils';
import React, {useMemo} from 'react';
import {
    Animated,
    Dimensions,
    Platform,
    StatusBar,
    StyleSheet,
} from 'react-native';
import Image from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';

const {width: screenWidth} = Dimensions.get('window');

const getHeightResize = () => {
    const ratio = 1125 / 462; // imgW / imgH;
    return Math.round(screenWidth / ratio);
};

const IOS = getHeightResize(); // utils.getDefaultHeaderHeight() * 3 + 6;
const ANDROID =
    utils.getDefaultHeaderHeight() * 2 +
    12 +
    (StatusBar?.currentHeight || 0) * 2;
const AnimationBar = Animated.createAnimatedComponent(LinearGradient);

const DEFAULT_COLORS_BAR = [Colors.gray[100], Colors.gray[100]];

const NavigationBar = (props) => {
    const {
        colors,
        source,
        start = {x: 0, y: 0},
        end = {x: 1, y: 1},
        style,
        blur = false,
    } = props || {};
    const headerBar = source;

    const opacity = useMemo(() => ({opacity: blur ? 0.9 : 1}), [blur]);

    return Array.isArray(colors) ? (
        <AnimationBar
            start={start}
            end={end}
            colors={colors}
            style={[styles.container, opacity, style]}
        />
    ) : (
        <AnimationBar
            start={start}
            end={end}
            colors={DEFAULT_COLORS_BAR}
            pointerEvents="box-none"
            style={styles.imgContainer}
        >
            {!!headerBar && (
                <Image source={headerBar} style={styles.headerBar} />
            )}
        </AnimationBar>
    );
};
export default NavigationBar;

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        flex: 1,
    },
    headerBar: {
        flex: 1,
        position: 'absolute',
        top: 0,
        width: '100%',
        height: Platform.OS === 'ios' ? IOS : ANDROID,
        resizeMode: 'cover',
    },
    imgContainer: {
        flex: 1,
        backgroundColor: Colors.white,
        overflow: 'hidden',
    },
});
