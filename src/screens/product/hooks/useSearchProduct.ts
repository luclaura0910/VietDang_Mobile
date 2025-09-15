import {debounce} from 'lodash';
import {useEffect, useRef, useState} from 'react';
import {suggestPost} from '../helper';
import {FastStore, keyFastStore} from '@/core';

const useSearchProduct = () => {
    const inputRef = useRef<any>();

    const [listSuggestText, setListSuggestText] = useState<string[]>([]);
    const [listSuggest, setListSuggest] = useState<any[]>([]);

    const [textSearch, setText] = useState<string>('');

    const setTextSearch = debounce(setText, 400, {
        leading: false,
        trailing: true,
    });

    useEffect(() => {
        inputRef?.current?.focus();
        setListSuggest([1, 2, 3]);
    }, []);

    useEffect(() => {
        if (textSearch.length > 0) {
            suggestPost(textSearch)?.then(({items}: any) => {
                setListSuggestText(items?.slice?.(0, 5) || []);
            });
        } else {
            setListSuggestText(getRecentText());
        }
    }, [textSearch]);

    const getRecentText = () => {
        return (FastStore.getArray(keyFastStore['product.recentSearch']) ||
            []) as string[];
    };

    const saveTextSearch = (q) => {
        const list = [...new Set([q, ...getRecentText()])].splice(0, 4);
        FastStore.setArray(keyFastStore['product.recentSearch'], list);
    };

    return {
        inputRef,
        textSearch,
        setTextSearch,
        listSuggestText,
        listSuggest,
        saveTextSearch,
    };
};

export default useSearchProduct;
