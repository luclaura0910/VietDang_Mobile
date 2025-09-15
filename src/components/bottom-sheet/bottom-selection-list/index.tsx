import {Colors, Radius, Sizes, Spacing, showBottomPopup} from '@/common'
import {useTranslation} from '@/core'
import {IRenderContentPopup} from '@/types'
import {FlatList, Text} from 'native-base'
import React, {
    FC,
    ForwardRefRenderFunction,
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import {IconVector} from '../../icon-vector'
import {
    IPropsBottomSelectionList,
    IPropsPopupBottomSelectionList,
} from '../types'

const BottomSelectionList: FC<IPropsBottomSelectionList> = ({
    data = [],
    selectedValue = [],
    isMulti = false,
    placeholder = '',
    onSelected,
}) => {
    const [label, setLabel] = useState('')
    const bottomRef = useRef<any>(null)
    const {t} = useTranslation()

    useEffect(() => {
        if (selectedValue.length === 1) {
            const item = data.find((item) => item.value === selectedValue[0])
            setLabel(item?.label || '')
            return
        }

        if (selectedValue.length === 0 && !!placeholder) {
            setLabel(placeholder)
            return
        }

        setLabel(
            t('selectedItem').replace('{number}', selectedValue.length + ''),
        )
    }, [selectedValue])

    const renderContent = ({onClosePopup}: IRenderContentPopup) => (
        <BottomPopup
            ref={bottomRef}
            data={data}
            isMulti={isMulti}
            onClosePopup={onClosePopup}
            selectedValue={selectedValue}
        />
    )

    const onPress = () => {
        showBottomPopup({
            renderContent,
            callbackOnClose,
        })
    }

    const callbackOnClose = () => {
        onSelected?.(bottomRef.current?.getSelectedItem?.())
    }

    const onClear = () => {
        setLabel(placeholder)
        onSelected?.([])
    }

    if (data.length === 0) return null

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <Text marginRight={Spacing[1]}>{label}</Text>
            {label !== placeholder && (
                <IconVector
                    name="close"
                    size={Sizes[5]}
                    onPress={onClear}
                    color={Colors.red[400]}
                />
            )}
            <IconVector name="chevron-down" size={Sizes[5]} />
        </TouchableOpacity>
    )
}

const BottomPopup: ForwardRefRenderFunction<
    any,
    IPropsPopupBottomSelectionList
> = memo(
    forwardRef(({data, selectedValue = [], isMulti, onClosePopup}, ref) => {
        // eslint-disable-next-line no-unused-vars
        const [_, setRender] = useState(0)
        const selectedRef = useRef(selectedValue)

        const keyExtractor = useCallback(
            (_, index) => `selection_item_${index}`,
            [],
        )

        const setSelected = (arr) => {
            selectedRef.current = arr
            setRender((prev) => ++prev)
        }

        const onPressSelection = useCallback((value) => {
            if (selectedRef.current.includes?.(value)) {
                setSelected(
                    selectedRef.current.filter?.((item) => item !== value),
                )
            } else {
                const newList = isMulti
                    ? [...selectedRef.current, value]
                    : [value]
                setSelected(newList)
            }

            if (!isMulti) onClosePopup?.()
        }, [])

        const getSelectedItem = () => {
            return selectedRef.current
        }

        useImperativeHandle(ref, () => ({getSelectedItem}))

        const renderSelection = ({item}) => {
            return (
                <SelectionItem
                    label={item.label}
                    value={item.value}
                    isSelect={selectedRef.current?.includes?.(item.value)}
                    onPressSelection={onPressSelection}
                />
            )
        }

        return (
            <View style={styles.containerPopup}>
                <FlatList
                    data={data}
                    renderItem={renderSelection}
                    keyExtractor={keyExtractor}
                />
            </View>
        )
    }),
)

const SelectionItem = memo(
    ({label, value, isSelect, onPressSelection}: any) => {
        const onPress = () => {
            onPressSelection(value)
        }

        const backgroundColor = useMemo(
            () => ({
                backgroundColor: isSelect ? Colors.green[400] : 'transparent',
            }),
            [isSelect],
        )

        return (
            <TouchableOpacity
                style={[styles.viewItem, backgroundColor]}
                onPress={onPress}
            >
                <Text>{label}</Text>
                {!!isSelect && (
                    <IconVector
                        name="check"
                        size={Sizes[5]}
                        color={Colors.green[800]}
                    />
                )}
            </TouchableOpacity>
        )
    },
)

const styles = StyleSheet.create({
    container: {
        width: 'auto',
        flexDirection: 'row',
        alignSelf: 'flex-start',
        paddingVertical: Spacing[2],
        paddingHorizontal: Spacing[2],
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.gray[300],
        borderRadius: Radius.md,
        margin: Spacing[1],
    },
    containerPopup: {
        minHeight: 300,
        width: '100%',
        alignSelf: 'flex-start',
    },
    viewItem: {
        width: '100%',
        marginVertical: Spacing[1],
        justifyContent: 'space-between',
        flexDirection: 'row',
        padding: Spacing[2],
        borderWidth: 1,
        borderRadius: Radius.xl,
        borderColor: Colors.gray[400],
    },
})

export {BottomSelectionList}
