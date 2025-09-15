import {HeightScreen, WidthScreen} from '@/common';

export const SQUARE_AMOUNT_HORIZONTAL = 10;
export const SQUARE_CONTAINER_SIZE = WidthScreen / SQUARE_AMOUNT_HORIZONTAL;
export const PADDING = 10;
export const SQUARE_SIZE = SQUARE_CONTAINER_SIZE - PADDING;
export const SQUARE_AMOUNT_VERTICAL =
    Math.floor(HeightScreen / SQUARE_CONTAINER_SIZE) - 3;
export const CANVAS_WIDTH = WidthScreen;
export const CANVAS_HEIGHT = SQUARE_AMOUNT_VERTICAL * SQUARE_CONTAINER_SIZE;
export const MAX_DISTANCE = Math.sqrt(CANVAS_WIDTH ** 2 + CANVAS_HEIGHT ** 2);
