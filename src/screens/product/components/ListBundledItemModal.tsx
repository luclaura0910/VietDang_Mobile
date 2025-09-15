import React, {forwardRef, memo, useImperativeHandle, useRef} from 'react'
import BundleItemModal from './BundleItemModal'
import {View, Text} from 'react-native'
import {Colors} from '@/common'

const ListBundledItemModal = ({listBundle}, ref?: any) => {
    if (!listBundle || listBundle.length == 0) {
        return <></>
    }
    const listRef = useRef<any>({})

    const getListBundleSelected = () => {
        const listSelected: any[] = []
        Object.keys(listRef.current)?.forEach?.((item) => {
            const itemRef = listRef.current[item]
            const itemSelected = itemRef?.getSelectedBundle?.()
            if (itemSelected) listSelected.push(itemSelected)
        })
        return listSelected
    }

    useImperativeHandle(ref, () => ({getListBundleSelected}))

    return (
        <View>
            <Text
                style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: Colors.text3,
                    paddingVertical: 12,
                }}
            >
                Sản phẩm mua kèm
            </Text>
            {listBundle?.map?.((item, index) => {
                if (!item.subPost?.id) return null
                return (
                    <BundleItemModal
                        key={`list_bundle_${index}`}
                        ref={(ref) => {
                            listRef.current[item.subPost.id] = ref
                        }}
                        bundle={item}
                    />
                )
            })}
        </View>
    )
}

export default memo(forwardRef(ListBundledItemModal))
