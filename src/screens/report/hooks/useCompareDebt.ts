import {DATE_FORMAT} from '@/common';
import {
    endOfMonth,
    format,
    formatDistance,
    parse,
    startOfMonth,
} from 'date-fns';
import {useEffect, useMemo, useState} from 'react';
import {syncDebtCustomer} from '../helper';

const {normal} = DATE_FORMAT;

export const useCompareDebt = () => {
    const [fromDate, setFromDate] = useState<string>(
        format(startOfMonth(new Date()), normal),
    );
    const [toDate, setToDate] = useState<string>(
        format(endOfMonth(new Date()), normal),
    );
    const [data, setData] = useState<any[]>([]);

    const distance = useMemo(
        () =>
            formatDistance(
                parse(fromDate, normal, new Date()),
                parse(toDate, normal, new Date()),
            ),
        [fromDate, toDate],
    );

    useEffect(() => {
        syncDebtCustomer(
            parse(fromDate, normal, new Date()).toISOString(),
            parse(toDate, normal, new Date()).toISOString(),
        )
            .then(({response}) => {
                if (!response?.length) return;
                const list = response?.map?.((item) => ({
                    ...item,
                    fromDate,
                    toDate,
                }));
                setData(list);
            })
            .catch(() => {});
    }, [distance]);

    return {data, fromDate, toDate, setFromDate, setToDate};
};

export default useCompareDebt;
