import {DATE_FORMAT} from '@/common';
import {format} from 'date-fns';
import {useEffect, useState} from 'react';
const useHistoryTab = (priceQuoteLog) => {
    const [data, setData] = useState<any>({
        listDate: [],
        listDescription: [],
        listTitle: [],
    });

    useEffect(() => {
        const listDate = [] as any[];
        const listDescription = [] as any[];
        const listTitle = [] as any[];
        priceQuoteLog?.forEach?.((element) => {
            const {statusName, createDate, message} = element;
            !!createDate &&
                listDate.push(format(new Date(createDate), DATE_FORMAT.long));
            !!message && listDescription.push(message);
            !!statusName && listTitle.push(statusName);
        });
        setData({
            listDate,
            listDescription,
            listTitle,
        });
    }, [priceQuoteLog]);

    const {listDate, listDescription, listTitle} = data;
    return {listDate, listDescription, listTitle};
};

export default useHistoryTab;
