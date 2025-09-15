import React, {forwardRef, memo, useImperativeHandle, useRef} from 'react';
import BundleItem from './BundleItem';

const ListBundledItem = ({listBundle}, ref?: any) => {
    const listRef = useRef<any>({});

    const getListBundleSelected = () => {
        const listSelected: any[] = [];
        Object.keys(listRef.current)?.forEach?.((item) => {
            const itemRef = listRef.current[item];
            const itemSelected = itemRef?.getSelectedBundle?.();
            if (itemSelected) listSelected.push(itemSelected);
        });
        return listSelected;
    };

    useImperativeHandle(ref, () => ({getListBundleSelected}));

    return (
        <>
            {listBundle?.map?.((item, index) => {
                if (!item.subPost?.id) return null;
                return (
                    <BundleItem
                        key={`list_bundle_${index}`}
                        ref={(ref) => {
                            listRef.current[item.subPost.id] = ref;
                        }}
                        bundle={item}
                    />
                );
            })}
        </>
    );
};

export default memo(forwardRef(ListBundledItem));
