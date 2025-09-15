import {PostTypeCode} from '@/core';

export const getListBundle = (subItems) => {
    const listBundle = subItems?.filter?.(
        (item) => item.postType?.code === PostTypeCode.SUB_OPTION,
    );
    const listOther = subItems
        ?.filter?.((item) => item.postType?.code !== PostTypeCode.SUB_OPTION)
        ?.reduce?.((arr, item) => {
            if (item.subCartItems && item.subCartItems?.length > 0)
                arr = [...arr, ...item.subCartItems];
            return arr;
        }, []);

    return listOther?.length > 0
        ? [...listBundle, ...getListBundle(listOther)]
        : listBundle;
};

export const useListBundle = (subCartItems) => {
    const listBundle = getListBundle(subCartItems);

    const listSubPosts = subCartItems?.filter?.(
        (item) => item.postType?.code !== PostTypeCode.SUB_OPTION,
    );

    return {listBundle, listSubPosts};
};
