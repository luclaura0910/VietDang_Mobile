import {
    Canvas,
    Group,
    SweepGradient,
    runTiming,
    useTouchHandler,
    useValue,
    vec,
} from '@shopify/react-native-skia';
import React, {FC, memo} from 'react';
import {StyleSheet, View} from 'react-native';
import Round_item from './components/round_item';
import {
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    PADDING,
    SQUARE_AMOUNT_HORIZONTAL,
    SQUARE_AMOUNT_VERTICAL,
    SQUARE_CONTAINER_SIZE,
    SQUARE_SIZE,
} from './constants';

const GridMagnification: FC<any> = () => {
    const touchedPoint = useValue<{x: number; y: number} | null>(null);

    const progress = useValue(0);

    const onTouchHandler = useTouchHandler({
        onStart: (event) => {
            runTiming(progress, 1, {duration: 300});
            touchedPoint.current = {x: event.x, y: event.y};
        },
        onActive: (event) => {
            touchedPoint.current = {x: event.x, y: event.y};
        },
        onEnd: () => {
            runTiming(progress, 0, {duration: 300});
            touchedPoint.current = null;
        },
    });

    return (
        <View style={styles.container}>
            <Canvas
                style={{width: CANVAS_WIDTH, height: CANVAS_HEIGHT}}
                onTouch={onTouchHandler}
            >
                <Group>
                    {new Array(SQUARE_AMOUNT_HORIZONTAL).fill(0).map((_, i) => {
                        return new Array(SQUARE_AMOUNT_VERTICAL)
                            .fill(0)
                            .map((_, j) => {
                                return (
                                    <Round_item
                                        point={touchedPoint}
                                        key={`${i}-${j}`}
                                        x={
                                            i * SQUARE_CONTAINER_SIZE +
                                            PADDING / 2
                                        }
                                        y={
                                            j * SQUARE_CONTAINER_SIZE +
                                            PADDING / 2
                                        }
                                        progress={progress}
                                        width={SQUARE_SIZE}
                                        height={SQUARE_SIZE}
                                    />
                                );
                            });
                    })}
                    <SweepGradient
                        c={vec(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2)}
                        colors={['cyan', 'magenta', 'yellow', 'cyan']}
                    />
                </Group>
            </Canvas>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default memo(GridMagnification);
