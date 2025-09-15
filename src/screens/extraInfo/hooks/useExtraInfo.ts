import {FastStore, axiosInstance, keyFastStore} from '@/core';
import {useEffect, useState} from 'react';

const useExtraInfo = ({code}) => {
    const [description, setDescription] = useState('');

    useEffect(() => {
        const orderInfo = FastStore.getCacheItem(keyFastStore.extraInfo);
        if (orderInfo?.[code]) {
            setDescription(orderInfo[code]);
            return;
        }

        axiosInstance.get('page-content').then(({response}) => {
            const value = response?.reduce?.((acc, item) => {
                acc[item.code] = item.content || '';
                return acc;
            }, {});
            if (value) {
                FastStore.setCacheItem(keyFastStore.extraInfo, value);
                setDescription(value?.[code]);
                return;
            }
        });
    }, []);

    return {description};
};

export default useExtraInfo;
