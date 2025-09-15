import {ic_close_modal, icTrash} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet} from 'native-base'
import {FC, memo} from 'react'
import {View, Text, StyleSheet, Image} from 'react-native'

interface Props {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    itemName?: string
}

const DeleteConfirmationSheet: FC<Props> = ({
    isOpen,
    onClose,
    onConfirm,
    itemName,
}) => {
    return (
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <Actionsheet.Content style={styles.sheetContent}>
                <View style={styles.sheetWrapper}>
                    <Image
                        source={icTrash}
                        style={{
                            height: 48,
                            width: 48,
                            marginBottom: 16,
                            marginTop: 8,
                        }}
                    />
                    <View style={styles.contentContainer}>
                        <Text style={styles.messageText}>
                            Bạn có chắc chắn muốn xóa giỏ hàng?
                        </Text>
                    </View>

                    <View style={styles.buttonContainer}>
                        <BaseTouchable
                            customStyle={[styles.button, styles.cancelButton]}
                            onPress={onClose}
                        >
                            <Text style={styles.cancelButtonText}>Không</Text>
                        </BaseTouchable>

                        <BaseTouchable
                            customStyle={[styles.button, styles.deleteButton]}
                            onPress={() => {
                                onConfirm()
                                onClose()
                            }}
                        >
                            <Text style={styles.deleteButtonText}>Đồng ý</Text>
                        </BaseTouchable>
                    </View>
                </View>
            </Actionsheet.Content>
        </Actionsheet>
    )
}

const styles = StyleSheet.create({
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 16,
        backgroundColor: 'white',
    },
    sheetWrapper: {
        paddingBottom: 20,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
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
    contentContainer: {
        marginBottom: 24,
        alignItems: 'center',
    },
    messageText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text3,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 8,
    },
    itemNameText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.orange,
        textAlign: 'center',
        marginBottom: 8,
    },
    warningText: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.text2,
        textAlign: 'center',
        lineHeight: 21,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    button: {
        flex: 1,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: Colors.gray[100],
        borderWidth: 1,
        borderColor: Colors.gray[200],
    },
    deleteButton: {
        backgroundColor: '#F68B1E',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text3,
    },
    deleteButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.white,
    },
})

export default memo(DeleteConfirmationSheet)
