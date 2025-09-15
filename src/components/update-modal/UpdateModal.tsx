import React from 'react'
import {
    Modal,
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Linking,
    Platform,
} from 'react-native'
import {update} from '@/assets/images'

interface UpdateModalProps {
    visible: boolean
    isForceUpdate: boolean
    version: string
    onUpdate: () => void
    onLater?: () => void
}

const {width, height} = Dimensions.get('window')

export const UpdateModal: React.FC<UpdateModalProps> = ({
    visible,
    isForceUpdate,
    version,
    onUpdate,
    onLater,
}) => {
    const openAppStore = () => {
        // You should replace these URLs with your actual app store URLs
        const iosUrl = 'https://apps.apple.com/us/app/dentgo/id6686409528'
        const androidUrl =
            'https://play.google.com/store/apps/details?id=com.vietdang'

        const storeUrl = Platform.OS === 'ios' ? iosUrl : androidUrl

        Linking.openURL(storeUrl).catch((err) => {
            console.error('Error opening app store:', err)
        })

        // onUpdate()
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <View style={styles.imageContainer}>
                        <Image
                            source={update}
                            style={styles.updateImage}
                            resizeMode="contain"
                        />
                    </View>

                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>
                            Đã có phiên bản cập nhật mới nhất!
                        </Text>

                        {/* <Text style={styles.message}>
                            {isForceUpdate
                                ? `Phiên bản ${version} đã có sẵn. Bạn cần cập nhật để tiếp tục sử dụng ứng dụng.`
                                : `Phiên bản ${version} đã có sẵn. Bạn có muốn cập nhật không?`}
                        </Text> */}

                        <TouchableOpacity
                            style={[
                                styles.button,
                                styles.updateButton,
                                isForceUpdate && styles.fullWidthButton,
                            ]}
                            onPress={openAppStore}
                        >
                            <Text style={styles.updateButtonText}>
                                {isForceUpdate ? 'Cập nhật ngay' : 'Cập nhật'}
                            </Text>
                        </TouchableOpacity>
                        {!isForceUpdate && onLater && (
                            <TouchableOpacity
                                style={[styles.button, styles.laterButton]}
                                onPress={onLater}
                            >
                                <Text style={styles.laterButtonText}>
                                    Để sau
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    container: {
        backgroundColor: 'white',
        borderRadius: 16,
        width: width,
        maxWidth: width,
        // overflow: 'hidden',
        // elevation: 10,
        // shadowColor: '#000',
        // shadowOffset: {
        //     width: 0,
        //     height: 5,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 10,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        alignItems: 'center',
        paddingTop: 30,
        paddingBottom: 20,
    },
    updateImage: {
        width: 240,
        height: 240,
    },
    contentContainer: {
        padding: 24,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12,
        color: '#333',
    },
    message: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 24,
        color: '#666',
        lineHeight: 22,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    button: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
        marginTop: 8,
    },
    laterButton: {
        backgroundColor: 'transparent',
    },
    laterButtonText: {
        color: '#5f6368',
        fontSize: 16,
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
    updateButton: {
        backgroundColor: '#F68B1E',
    },
    updateButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
})
