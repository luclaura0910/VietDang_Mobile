import {ic_close_modal, ic_edit_profile} from '@/assets'
import {Colors, HeightScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet} from 'native-base'
import React, {FC, memo, useEffect, useRef, useState} from 'react'
import {
    StyleSheet,
    Text,
    View,
    TouchableWithoutFeedback,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
} from 'react-native'
import {TextInput} from 'react-native-gesture-handler'
import {getDocumentNote, updateNote} from '../helper'
import {Authentication} from '@/core'

interface Props {
    notesData: {list: any[]; type: string}[] | null
    onPressClose?(): void
    type: 'customer' | 'sale'
    documentId: number
    reload: () => void
}

const OrderNoteSheet: FC<Props> = (props) => {
    const {notesData, onPressClose, type, documentId, reload} = props

    const [internalNote, setInternalNote] = useState<string | null>(null)
    const [accountingNote, setAccountingNote] = useState<string | null>(null)
    const [customerNote, setCustomerNote] = useState<string | null>(null)

    const [noteCart, setNoteCart] = useState<string | null>(null)
    const [notePick, setNotePick] = useState<string | null>(null)
    const [showSelectTime, setShowSelectTime] = useState(false)
    const [editType, setEditType] = useState<string | null>(null)

    useEffect(() => {
        let internal = null
        let accounting = null
        let customer = null
        notesData?.forEach((item: any) => {
            // Chỉnh sửa logic với customer còn lại Giữ logic cũ
            if (type === 'customer' && item && item.type === 'INTERNAL') {
                const filterNotePick = item?.list?.find?.(
                    (i) => i.isCartNotes,
                )?.cartNotes
                const latestNotePick =
                    filterNotePick?.[filterNotePick.length - 1]?.value || ''

                const filterNoteCart = item?.list?.filter?.(
                    (i) => !i.isCartNotes,
                )
                const latestNoteCart =
                    filterNoteCart?.[filterNoteCart.length - 1]?.value
                setNoteCart(latestNoteCart)
                setNotePick(latestNotePick)
            }

            // Logic for sale
            const filteredItem = item.list?.filter((i) => !i.isCartNotes)
            const itemToAdd =
                filteredItem?.[filteredItem.length - 1]?.value || ''
            if (item.type == 'ACCOUNTING') {
                accounting = itemToAdd
            } else if (item.type == 'INTERNAL') {
                internal = itemToAdd
            } else {
                customer = itemToAdd
            }
        })
        if (type === 'sale') {
            setInternalNote(internal)
            setAccountingNote(accounting)
            setCustomerNote(customer)
        } else {
            setInternalNote(internal)
            setAccountingNote(accounting)
            setCustomerNote(customer)
        }
    }, [notesData])

    useEffect(() => {
        if (Authentication.getAuthn().accountType !== 'CUSTOMER') {
            onLoadNote()
        }
    }, [])

    const openEditNote = async (
        type: 'customer' | 'internal' | 'accounting',
    ) => {
        await setEditType(type)
        await setTimeout(() => {
            setShowSelectTime(true)
        }, 200)
    }

    const onLoadNote = () => {
        getDocumentNote(documentId, 'WAREHOUSE').then((res) => {
            if (res?.response?.length > 0) {
                setCustomerNote(res?.response?.[res.response.length - 1]?.value)
            }
        })
        getDocumentNote(documentId, 'INTERNAL').then((res) => {
            if (res?.response?.length > 0) {
                setInternalNote(res?.response?.[res.response.length - 1]?.value)
            }
        })
        getDocumentNote(documentId, 'ACCOUNTING').then((res) => {
            if (res?.response?.length > 0) {
                setAccountingNote(
                    res?.response?.[res.response.length - 1]?.value,
                )
            }
        })
    }

    const onSaveNote = (note: string) => {
        let TYPE = ''
        if (editType === 'customer') {
            TYPE = 'WAREHOUSE'
            setCustomerNote(note)
        } else if (editType === 'internal') {
            TYPE = 'INTERNAL'
            setInternalNote(note)
        } else {
            TYPE = 'ACCOUNTING'
            setAccountingNote(note)
        }
        updateNote({
            documentId: documentId,
            documentNoteType: TYPE,
            note,
        })
    }

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={[styles.sheetWrapper, {gap: 10}]}>
                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Ghi chú</Text>
                        <BaseTouchable
                            onPress={() => {
                                onPressClose?.()
                            }}
                            customStyle={styles.closeButton}
                        >
                            <BaseIcon source={ic_close_modal} size={24} />
                        </BaseTouchable>
                    </View>
                    <View>
                        {type === 'sale' && (
                            <>
                                <View style={styles.summaryColumn}>
                                    <Text style={[styles.summaryText]}>
                                        Ghi chú cho nội bộ
                                    </Text>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.summaryPrice,
                                                {
                                                    color: Colors.text3,
                                                    fontWeight: customerNote
                                                        ? '500'
                                                        : '200',
                                                },
                                            ]}
                                        >
                                            {customerNote || 'Không có ghi chú'}
                                        </Text>
                                        <BaseTouchable
                                            style={{
                                                paddingVertical: 10,
                                                paddingHorizontal: 10,
                                            }}
                                            onPress={() => {
                                                openEditNote('customer')
                                            }}
                                        >
                                            <BaseIcon
                                                size={16}
                                                source={ic_edit_profile}
                                            />
                                        </BaseTouchable>
                                    </View>
                                </View>
                                <View style={styles.summaryColumn}>
                                    <Text style={[styles.summaryText]}>
                                        Ghi chú cho kế toán
                                    </Text>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.summaryPrice,
                                                {
                                                    color: Colors.text3,
                                                    fontWeight: accountingNote
                                                        ? '500'
                                                        : '200',
                                                },
                                            ]}
                                        >
                                            {accountingNote ||
                                                'Không có ghi chú'}
                                        </Text>
                                        <BaseTouchable
                                            style={{
                                                paddingVertical: 10,
                                                paddingHorizontal: 10,
                                            }}
                                            onPress={() => {
                                                openEditNote('accounting')
                                            }}
                                        >
                                            <BaseIcon
                                                size={16}
                                                source={ic_edit_profile}
                                            />
                                        </BaseTouchable>
                                    </View>
                                </View>
                                <View style={styles.summaryColumn}>
                                    <Text style={[styles.summaryText]}>
                                        Ghi chú cho khách hàng
                                    </Text>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.summaryPrice,
                                                {
                                                    color: Colors.text3,
                                                    fontWeight: internalNote
                                                        ? '500'
                                                        : '200',
                                                },
                                            ]}
                                        >
                                            {internalNote || 'Không có ghi chú'}
                                        </Text>
                                        <BaseTouchable
                                            style={{
                                                paddingVertical: 10,
                                                paddingHorizontal: 10,
                                            }}
                                            onPress={() => {
                                                openEditNote('internal')
                                            }}
                                        >
                                            <BaseIcon
                                                size={16}
                                                source={ic_edit_profile}
                                            />
                                        </BaseTouchable>
                                    </View>
                                </View>
                            </>
                        )}
                        {type === 'customer' && (
                            <>
                                <View style={styles.summaryColumn}>
                                    <Text style={[styles.summaryText]}>
                                        Ghi chú soạn hộ
                                    </Text>
                                    <Text
                                        style={[
                                            styles.summaryPrice,
                                            {
                                                color: Colors.text3,
                                                fontWeight: customerNote
                                                    ? '500'
                                                    : '200',
                                            },
                                        ]}
                                    >
                                        {notePick ?? 'Không có ghi chú'}
                                    </Text>
                                </View>
                                <View style={styles.summaryColumn}>
                                    <Text style={[styles.summaryText]}>
                                        Ghi chú đơn hàng
                                    </Text>
                                    <Text
                                        style={[
                                            styles.summaryPrice,
                                            {
                                                color: Colors.text3,
                                                fontWeight: internalNote
                                                    ? '500'
                                                    : '200',
                                            },
                                        ]}
                                    >
                                        {noteCart ?? 'Không có ghi chú'}
                                    </Text>
                                </View>
                            </>
                        )}
                    </View>
                </View>
            </TouchableWithoutFeedback>
            <EditNoteSheet
                type={editType}
                showSelectTime={showSelectTime}
                setShowSelectTime={setShowSelectTime}
                customerNote={customerNote}
                internalNote={internalNote}
                accountingNote={accountingNote}
                onSaveNote={onSaveNote}
                reload={reload}
            />
        </Actionsheet.Content>
    )
}

interface EditNoteSheetProps {
    type: 'internal' | 'customer' | 'accounting' | null
    showSelectTime: boolean
    setShowSelectTime: (value: boolean) => void
    customerNote: string | null
    internalNote: string | null
    accountingNote: string | null
    onSaveNote: (note: string) => void
    reload: () => void
}

const EditNoteSheet = (props: EditNoteSheetProps) => {
    const {
        type,
        showSelectTime,
        setShowSelectTime,
        customerNote,
        internalNote,
        accountingNote,
        onSaveNote,
        reload,
    } = props
    const noteRef = useRef('')
    useEffect(() => {
        if (type === 'customer') {
            noteRef.current = customerNote || ''
        } else if (type === 'internal') {
            noteRef.current = internalNote || ''
        } else if (type === 'accounting') {
            noteRef.current = accountingNote || ''
        }
    }, [type])
    const handleSave = () => {
        const valueInput = noteRef.current || ''
        onSaveNote(valueInput)
        setShowSelectTime(false)
        reload()
    }
    return (
        <Actionsheet
            isOpen={showSelectTime}
            onClose={() => {
                setShowSelectTime(false)
            }}
        >
            <Actionsheet.Content style={styles.sheetContent}>
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View
                        style={[
                            styles.sheetWrapper,
                            {gap: 10, paddingBottom: HeightScreen},
                        ]}
                    >
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>Sửa ghi chú</Text>
                            <BaseTouchable
                                onPress={() => {
                                    setShowSelectTime(false)
                                }}
                                customStyle={styles.closeButton}
                            >
                                <BaseIcon source={ic_close_modal} size={24} />
                            </BaseTouchable>
                        </View>
                        <TextInput
                            placeholder="Nhập ghi chú"
                            style={styles.noteInput}
                            multiline
                            numberOfLines={5}
                            defaultValue={noteRef.current}
                            onChangeText={(text) => {
                                noteRef.current = text
                            }}
                        />
                    </View>
                </TouchableWithoutFeedback>
                <View style={styles.bottomButtonContainer}>
                    <BaseTouchable
                        onPress={() => {
                            handleSave()
                        }}
                        customStyle={[
                            styles.bottomButton,
                            {backgroundColor: Colors.orange},
                        ]}
                    >
                        <Text
                            style={[
                                styles.bottomButtonText,
                                {color: Colors.white},
                            ]}
                        >
                            Lưu
                        </Text>
                    </BaseTouchable>
                </View>
            </Actionsheet.Content>
        </Actionsheet>
    )
}

const styles = StyleSheet.create({
    bottomButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
    },
    bottomButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text3,
    },
    noteInput: {
        borderWidth: 1,
        borderColor: Colors.gray2,
        borderRadius: 8,
        padding: 8,
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text2,
        height: 100,
    },
    summaryColumn: {
        flexDirection: 'column',
        marginTop: 12,
        paddingHorizontal: 8,
    },
    summaryText: {
        fontSize: 12,
        fontWeight: '400',
        color: Colors.text2,
        lineHeight: 18,
    },
    summaryPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.text3,
        lineHeight: 21,
        maxWidth: 200,
        marginTop: 4,
    },
    container: {
        flex: 1,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 200,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        gap: 12,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
        width: '100%',
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: Colors.text3,
        lineHeight: 30,
        marginLeft: 8,
    },
    closeButton: {
        padding: 8,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contentContainerStyle: {
        paddingBottom: 100,
    },
    bottomButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(OrderNoteSheet)
