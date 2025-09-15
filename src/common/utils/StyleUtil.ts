import {isEmpty} from 'lodash';

export const mergeStyle = (style) => {
    return isEmpty(style)
        ? {}
        : Array.isArray(style)
        ? style.reduce((obj, item) => (obj = {...obj, ...item}), {})
        : style;
};
