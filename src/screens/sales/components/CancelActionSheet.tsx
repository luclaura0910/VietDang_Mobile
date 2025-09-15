import {ic_calendar_new, ic_close_modal} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, HStack, List} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from 'react-native'

interface Props {
    onClose?(): void
    onConfirm?: (text: string) => void
}

const SelectActionListCartSheet: FC<Props> = (props) => {
    const [text, setText] = useState('')
    const [valid, setValid] = useState(true)
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10, height: '100%'}]}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Huỷ đơn hàng</Text>
                    <BaseTouchable
                        onPress={() => {
                            props.onClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>
                <Text
                    style={{fontSize: 14, fontWeight: '500', color: '#121212'}}
                >
                    Bạn có chắc chắn muốn hủy đơn ?
                </Text>
                <Text
                    style={{fontSize: 12, fontWeight: '500', color: '#605F5F'}}
                >
                    Lý do <Text style={{color: '#DC3545'}}>(*)</Text>
                </Text>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderColor: Colors.border2,
                        borderWidth: 1,
                        borderRadius: 12,
                        padding: 12,
                        height: 130,
                    }}
                >
                    <TextInput
                        style={{
                            minHeight: 50,
                            flexGrow: 1,
                            textAlign: 'left',
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start',
                            flex: 1,
                        }}
                        multiline
                        onChangeText={(text) => {
                            if (!valid) {
                                setValid(true)
                            }
                            setText(text)
                        }}
                        value={text}
                        placeholder="Nhập"
                    />
                </View>
                {!valid && (
                    <Text
                        style={{
                            color: '#DC3545',
                            fontSize: 12,
                            fontWeight: '400',
                        }}
                    >
                        Vui lòng nhập lý do hủy
                    </Text>
                )}
                <HStack
                    style={{
                        alignItems: 'center',
                        backgroundColor: Colors.white,
                        justifyContent: 'space-between',
                    }}
                >
                    <BaseTouchable
                        style={[
                            styles.button,
                            {
                                backgroundColor: Colors.orange,
                                borderRadius: 12,
                            },
                        ]}
                        onPress={() => {
                            if (text.length > 0) {
                                props.onConfirm?.(text)
                            } else {
                                setValid(false)
                            }
                        }}
                    >
                        <Text style={styles.confirmText}>Xác nhận</Text>
                    </BaseTouchable>
                </HStack>
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12, // Optional, to add some spacing between buttons
    },
    txtTitle: {
        color: '#121212',
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 21,
    },
    buttonContainer: {
        height: 45,
        width: '100%',
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        justifyContent: 'center',
        paddingLeft: 12,
        borderColor: '#F5F5F5',
        backgroundColor: '#F5F5F5',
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
        paddingBottom: 0,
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

export default memo(SelectActionListCartSheet)
