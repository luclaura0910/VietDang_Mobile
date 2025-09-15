import {
    add,
    Canvas,
    Circle,
    LinearGradient,
    vec,
    sub,
    Fill,
    useLoop,
    mix,
    BackdropFilter,
    Blur,
    useComputedValue,
} from '@shopify/react-native-skia';
import React, {useMemo} from 'react';
import {SafeAreaView, useWindowDimensions} from 'react-native';

const Glassmorphism = () => {
    const {width, height} = useWindowDimensions();
    const c = vec(width / 2, height / 2);
    const r = c.x - 32;
    const rect = useMemo(
        () => ({x: 0, y: c.y, width, height: c.y}),
        [c.y, width],
    );

    const progress = useLoop({duration: 2000});
    const start = useComputedValue(
        () => sub(c, vec(0, mix(progress.current, r, r / 2))),
        [progress],
    );
    const end = useComputedValue(
        () => add(c, vec(0, mix(progress.current, r, r / 2))),
        [],
    );
    const radius = useComputedValue(
        () => mix(progress.current, r, r / 2),
        [progress],
    );

    return (
        <SafeAreaView style={styles.container}>
            <Canvas style={styles.flex1}>
                <Fill color="#ffffff" />
                <Circle c={c} r={radius}>
                    <LinearGradient
                        start={start}
                        end={end}
                        colors={['#FFF723', '#E70696']}
                    />
                </Circle>
                <BackdropFilter filter={<Blur blur={10} />} clip={rect}>
                    <Fill color="#FFFFFF01" />
                </BackdropFilter>
            </Canvas>
        </SafeAreaView>
    );
};

const styles = {
    container: {flex: 1, backgroundColor: '#ffffff'},
    flex1: {flex: 1},
};

export default Glassmorphism;
