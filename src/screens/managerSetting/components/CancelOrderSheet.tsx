import {icTrash} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List, VStack} from 'native-base'
import React from 'react'
import {FC, memo, useEffect, useState} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    Keyboard,
    KeyboardEvent,
    Platform,
    EmitterSubscription,
} from 'react-native'
import {TextInput} from 'react-native-gesture-handler'

interface Props {
    onPressClose?(): void
    onSendCancel?: (reason: string) => void
}

const useKeyboardBottomInset = () => {
    const [bottom, setBottom] = React.useState(0)
    const subscriptions = React.useRef<EmitterSubscription[]>([])
    React.useEffect(() => {
        subscriptions.current = [
            Keyboard.addListener('keyboardDidHide', (e) => setBottom(0)),
            Keyboard.addListener('keyboardDidShow', (e: KeyboardEvent) => {
                if (Platform.OS === 'android') {
                    setBottom(e.endCoordinates.height)
                } else {
                    setBottom(
                        Math.max(
                            e.startCoordinates?.height || 0,
                            e.endCoordinates.height,
                        ),
                    )
                }
            }),
        ]

        return () => {
            subscriptions.current.forEach((subscription) => {
                subscription.remove()
            })
        }
    }, [setBottom, subscriptions])

    return bottom
}

const CancelOrderSheet: FC<Props> = (props) => {
    const {onPressClose, onSendCancel} = props
    const [reason, setReason] = useState<string | undefined>()
    const keyboardBottom = useKeyboardBottomInset()

    return (
        <Actionsheet.Content
            style={styles.sheetContent}
            bottom={keyboardBottom}
        >
            <View style={[styles.sheetWrapper]}>
                <View
                    style={{
                        width: '100%',
                        alignItems: 'center',
                        marginBottom: 24,
                    }}
                >
                    <BaseIcon size={48} source={icTrash} />
                </View>
                <Text
                    style={{
                        color: Colors.text3,
                        fontSize: 14,
                        fontWeight: '600',
                        textAlign: 'center',
                        marginBottom: 24,
                    }}
                >
                    {`Bạn có chắc chắn muốn hủy\nđơn hàng này không?`}
                </Text>
                <View
                    style={{
                        height: 80,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor:
                            reason && reason.length > 0
                                ? Colors.border2
                                : '#DC3545',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        padding: 12,
                        marginTop: 4,
                    }}
                >
                    <TextInput
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                            flex: 1,
                            textAlignVertical: 'top', // Aligns the text to the top
                        }}
                        placeholder="Nhập lý do (Bắt buộc)"
                        placeholderTextColor={Colors.text5}
                        value={reason}
                        onChangeText={(text) => setReason(text)}
                        multiline // Ensures that the TextInput can handle multiple lines of text
                    />
                </View>
                {
                    <Text
                        style={[
                            styles.summaryText,
                            {
                                marginTop: 4,
                                fontWeight: '400',
                                color:
                                    reason && reason.length > 0
                                        ? 'transparent'
                                        : '#DC3545',
                            },
                        ]}
                    >
                        Vui lòng nhập lý do
                    </Text>
                }
                <VStack style={styles.addToCart}>
                    <BaseTouchable
                        style={styles.button}
                        onPress={() => {
                            onPressClose?.()
                        }}
                    >
                        <Text style={styles.cancelText}>Không</Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[styles.button, {backgroundColor: '#DC3545'}]}
                        onPress={() => {
                            if (reason && reason.length > 0) {
                                onSendCancel?.(reason!)
                            }
                        }}
                    >
                        <Text style={styles.confirmText}>Đồng ý</Text>
                    </BaseTouchable>
                </VStack>
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    button: {
        height: 42,
        flex: 1,
        backgroundColor: Colors.backgroundColor2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        marginHorizontal: 5, // Optional, to add some spacing between buttons
    },
    cancelText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text3, // Red color for cancel
    },
    confirmText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white, // Orange color for confirmation
    },
    addToCart: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        gap: 4,
        bottom: 0,
        position: 'absolute',
    },
    summaryText: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.text2,
    },
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 12,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 64,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
    },
})

export default memo(CancelOrderSheet)
