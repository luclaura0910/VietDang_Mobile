import {ic_alert, ic_calendar_new, ic_close_modal} from '@/assets'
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
    selectedItem: string
    onConfirm?(): void
}

const ConfirmActionSheet: FC<Props> = (props) => {
    const [text, setText] = useState('')
    const renderText = () => {
        switch (props.selectedItem) {
            case 'DONG_BO':
                return 'Đồng bộ đơn hàng này sang S1/SAP?'
            case 'REWRITE_ORDER':
                return 'Bạn có chắc chắn muốn soạn hộ lại đơn hàng?'
            case 'REFUSE_ORDER':
                return 'Bạn có chắc chắn muốn từ chối đơn hàng này?'
            case 'ACCEPT_ORDER':
                return 'Bạn có chắc chắn muốn đồng ý hộ khách hàng đơn hàng này?'
            case 'RESET_NOTIFICATION_SETTINGS':
                return 'Bạn có chắc chắn muốn khôi phục cài đặt mặc định?'
        }
    }
    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper, {gap: 10}]}>
                <View
                    style={{
                        alignItems: 'center',
                        width: '100%',
                        marginVertical: 12,
                    }}
                >
                    <BaseIcon size={48} source={ic_alert} />
                </View>
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: '500',
                        color: '#121212',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                    }}
                >
                    {renderText()}
                </Text>
                <View
                    style={{
                        flexDirection: 'row',
                        paddingTop: 12,
                        gap: 12,
                        marginTop: 12,
                    }}
                >
                    <BaseTouchable
                        style={[
                            styles.bottomButton,
                            {backgroundColor: Colors.backgroundColor2},
                        ]}
                        onPress={() => {
                            props.onClose?.()
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '500',
                                color: Colors.text3,
                            }}
                        >
                            Không
                        </Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[
                            styles.bottomButton,
                            {backgroundColor: Colors.orange},
                        ]}
                        onPress={() => {
                            props.onConfirm?.()
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '500',
                                color: Colors.white,
                            }}
                        >
                            Đồng ý
                        </Text>
                    </BaseTouchable>
                </View>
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

export default memo(ConfirmActionSheet)
