import {debounce} from 'lodash';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
    getDocumentByStatus,
    INIT_PARAM_GET_DOCUMENT,
    PAGE_SIZE,
} from '../helpers';

const useReportPrice = ({...paramFilter}) => {
    const [listData, setListData] = useState<any>([]);
    const isEndList = useRef<any>(false);
    const onEndReachedCalledDuringMomentum = useRef(true);
    const [filterValue, setFilterKeep] = useState({
        ...INIT_PARAM_GET_DOCUMENT,
        ...paramFilter,
    });

    const debounceGetDocument = useCallback(
        debounce(getDocumentByStatus, 300),
        [],
    );

    useEffect(() => {
        debounceGetDocument(filterValue, (list) => {
            if (list?.length < PAGE_SIZE) isEndList.current = true;
            setListData((listDataPrev) => [...listDataPrev, ...list]);
        });
    }, [filterValue]);

    const onRefresh = () => {
        isEndList.current = false;
        setListData([]);
        setFilter({page: 0});
    }

    const setFilter = useCallback((filterChange) => {
        setFilterKeep((prev) => ({
            ...prev,
            ...filterChange,
        }));
    }, []);

    const onEndReached = () => {
        if (isEndList.current || onEndReachedCalledDuringMomentum.current) return;
        setFilter({page: filterValue.page + 1});
        onEndReachedCalledDuringMomentum.current = true;
    };

    const onMomentumScrollBegin = () => {
        onEndReachedCalledDuringMomentum.current = false;
    };

    return {listData, onRefresh, onEndReached, setListData, onMomentumScrollBegin};
};

export default useReportPrice;
