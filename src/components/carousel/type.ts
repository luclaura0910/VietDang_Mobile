import {TCarouselProps} from 'react-native-reanimated-carousel';

interface CarouselProps {
    color?: string;
    width: number;
    height: number;
    enableProgress?: boolean;
    isAutoPlay?: boolean;
}

export type ICarouselProps = TCarouselProps & CarouselProps;
