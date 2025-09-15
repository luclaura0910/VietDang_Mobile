/* eslint-disable no-unused-vars */
import {ViewProps} from 'react-native';

export interface SliderProps extends ViewProps {
    min: number;
    max: number;
    minRange?: number;
    step: number;
    low?: number;
    high?: number;
    allowLabelOverflow?: boolean;
    disableRange?: boolean;
    disabled?: boolean;
    floatingLabel?: boolean;
    onValueChanged: (low: number, high: number, byUser: boolean) => void;
    onSliderTouchStart?: (low: number, high: number) => void;
    onSliderTouchEnd?: (low: number, high: number) => void;
}

export interface InProps {
    low: number;
    high: number;
    min: number;
    max: number;
    step: number;
}
