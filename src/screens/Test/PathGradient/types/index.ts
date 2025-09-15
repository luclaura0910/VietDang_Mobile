import {SkPaint, SkPath, SkiaValue, Vector} from '@shopify/react-native-skia';

export interface ILine {
    p1: Vector;
    p2: Vector;
    length: number;
    paint: SkPaint;
}

export interface GradientAlongPathProps {
    path: SkPath;
    totalLength: number;
    lines: ILine[];
    progress: SkiaValue<number>;
}
