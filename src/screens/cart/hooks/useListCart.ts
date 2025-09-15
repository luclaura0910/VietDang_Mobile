import {groupBy} from 'lodash';
import {useEffect, useState} from 'react';

export const useListCart = (listCart) => {
    const [expandList, setExpandList] = useState<any>([]);

    useEffect(() => {
        const format = groupBy(listCart, 'categoryName');
        setExpandList(
            Object.keys(format).map((key) => ({
                title: key,
                listCart: format[key],
            })),
        );
    }, [listCart]);

    return {expandList};
};

export default useListCart;
