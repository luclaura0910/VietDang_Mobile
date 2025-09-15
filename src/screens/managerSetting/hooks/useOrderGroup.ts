import {useLayoutEffect, useState} from 'react';
import {getItemOrderGroup} from '../helpers';

export const useOrderGroup = (orderGroupId) => {
    const [data, setData] = useState<any>({});

    useLayoutEffect(() => {
        getItemOrderGroup(orderGroupId).then(({response}) => setData(response));
    }, []);

    return {data};
};

export default useOrderGroup;
