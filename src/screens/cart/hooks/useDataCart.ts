import {ProductTypeCode} from '@/core';
import {selectorHaveUnit, selectorNoUnit} from '@/ducks';
import {useSelector} from 'react-redux';

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode;

const CONFIG_SELECTOR = {
    [HAS_UNIT_PRICE]: selectorHaveUnit,
    [NO_UNIT_PRICE]: selectorNoUnit,
};

export const useDataCart = (dataName) => {
    const listCart = useSelector(CONFIG_SELECTOR[dataName] || []) as any[];
    return {listCart};
};
