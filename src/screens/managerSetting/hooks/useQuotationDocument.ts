import {debounce} from 'lodash';
import {useState, useEffect, useCallback, useRef} from 'react';
import {getContracts, getQuotations, INIT_PARAM_GET_CONTRACTS, INIT_PARAM_GET_QUOTATIONS, PAGE_SIZE} from '../helpers';

const operators = {
    '>=': function (a, b) {
        return a >= b;
    },
    '<': function (a, b) {
        return a < b;
    },
};

export const useQuotationDocument = () => {
    const [data, setData] = useState([]);
    const onEndReachedCalledDuringMomentum = useRef(true);
    const [filterValue, setFilterKeep] = useState<any>({
        ...INIT_PARAM_GET_QUOTATIONS,
    });
    const isEndList = useRef<any>(false);

    const debounceGetQuotations = useCallback(debounce(getQuotations, 300), []);

    const setFilter = useCallback((filterChange) => {
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }));
    }, []);

    useEffect(() => {
        debounceGetQuotations(filterValue, (items) => {
            if (items?.length < PAGE_SIZE) isEndList.current = true;
            /*
            let list = []
            if (type === TYPE_HISTORY.InProgress) {
                list = items.filter((item) =>
                    operators['<'](item.numberStatus, item.totalNumberStatus),
                );
            } else {
                list = items.filter((item) =>
                    operators['>='](item.numberStatus, item.totalNumberStatus),
                );
            }
                */
            // setData((prev) => [...prev, ...list]);
            setData(items ?? [])
        });
    }, [filterValue]);

    const onEndReached = () => {
        if (isEndList.current || onEndReachedCalledDuringMomentum.current) return;
        setFilter({page: filterValue.page + 1});
        onEndReachedCalledDuringMomentum.current = true;
    };

    const onMomentumScrollBegin = () => {
        onEndReachedCalledDuringMomentum.current = false;
    };

    return {data, onEndReached, onMomentumScrollBegin, setFilterKeep, filterValue};
};

export default useQuotationDocument;
