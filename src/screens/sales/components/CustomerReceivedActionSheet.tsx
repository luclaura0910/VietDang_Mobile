import {
    dotLine,
    icAddImage,
    icCalendar,
    icCart,
    icDelivery,
    icProgress,
    ic_calendar_new,
    ic_close_modal,
    ic_edit_profile,
} from '@/assets'
import {Colors, formatDate, WidthScreen} from '@/common'
import {BaseImage} from '@/components'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet, List, VStack} from 'native-base'
import {FC, memo, useEffect, useState} from 'react'
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    FlatList,
    Alert,
    Modal,
    TouchableOpacity,
    Image,
} from 'react-native'
import {launchImageLibrary} from 'react-native-image-picker' // Importing the image picker
import SelectTimeSheet from './SelectTimeSheet'
import {updateCustomerReceived} from '../helper'
import {getStaffDetail} from '@/screens/setting/helpers'

interface Props {
    idDocument: number
    onClose: () => void
    onUpdated: () => void
    isDisabled: boolean
}

const CustomerReceivedActionSheet: FC<Props> = (props) => {
    const {documentInfo} = props
    const [imageUri, setImageUri] = useState<string | null>(null) // State to hold the image URI
    const [showSelectTime, setShowSelectTime] = useState(false)
    const [date, setDate] = useState<string | null>(null)
    const [isImageModalVisible, setImageModalVisible] = useState(false)
    const [ratioImage, setRatioImage] = useState(1)
    const [editable, setEditable] = useState(true)

    useEffect(() => {
        if (
            documentInfo?.receivedDeliveryImage &&
            documentInfo?.receivedDeliveryImage.url &&
            !imageUri
        ) {
            setImageUri(documentInfo?.receivedDeliveryImage.url)
        }
        if (documentInfo?.completedDeliveryDate && !date) {
            setDate(documentInfo?.completedDeliveryDate)
        }
        getStaffDetail().then((res) => {
            const role = res.staffType.code
            if (
                role == 'SALE' &&
                documentInfo?.receivedDeliveryImage &&
                documentInfo?.completedDeliveryDate
            ) {
                setEditable(false)
            }
        })
    }, [documentInfo])

    const selectImage = () => {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            quality: 0.5,
            maxWidth: 1024,
            maxHeight: 1024,
        }

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker')
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error)
            } else if (response.assets) {
                setImageUri(response.assets[0].uri) // Set the selected image URI
            }
        })
    }

    const renderSelectTimeSheet = () => {
        return (
            <Actionsheet
                isOpen={showSelectTime}
                onClose={() => {
                    setShowSelectTime(false)
                }}
            >
                <SelectTimeSheet
                    onSelectDate={(date) => {
                        setDate(date)
                        setShowSelectTime(false)
                    }}
                    onClose={() => {
                        setShowSelectTime(false)
                    }}
                />
            </Actionsheet>
        )
    }

    const handleConfirm = () => {
        if (!date) {
            Alert.alert('Thông báo', 'Vui lòng chọn ngày nhận được')
            return
        }
        if (!imageUri) {
            Alert.alert('Thông báo', 'Vui lòng chọn ảnh')
            return
        }
        updateCustomerReceived(
            {uri: imageUri, name: 'image.jpg', type: 'image/jpeg'},
            date ? new Date(date).toISOString() : '',
            props.idDocument,
        )
            .then(() => {
                Alert.alert('Thông báo', 'Cập nhật thành công')
                props.onClose()
                props.onUpdated()
            })
            .catch((err) => {
                Alert.alert(
                    'Thông báo',
                    'Ngày nhận hàng phải lớn hơn ngày giao hàng và nhỏ hơn ngày hiện tại',
                )
                // Alert.alert('Thông báo', 'Cập nhật thành công')
                // props.onClose()
            })
    }

    const renderImageModal = () => (
        <Modal
            visible={isImageModalVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setImageModalVisible(false)}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                onPress={() => setImageModalVisible(false)} // Close modal on background press
            >
                <View style={styles.modalContent}>
                    <BaseImage
                        source={{uri: imageUri}}
                        style={[styles.fullImage, {aspectRatio: ratioImage}]} // Full-screen image style
                    />
                </View>
            </TouchableOpacity>
        </Modal>
    )

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={[styles.sheetWrapper]}>
                <View
                    style={{
                        width: '100%',
                        alignItems: 'center',
                        marginBottom: 24,
                    }}
                >
                    <BaseIcon size={48} source={icDelivery} />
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
                    Khách hàng đã nhận được hàng
                </Text>
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
                    ]}
                >
                    Ngày nhận được <Text style={{color: 'red'}}>*</Text>
                </Text>
                <BaseTouchable
                    style={{
                        height: 46,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: Colors.border2,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: 12,
                        marginTop: 4,
                    }}
                    disabled={!editable}
                    onPress={() => setShowSelectTime(true)}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: date ? Colors.text3 : Colors.text2,
                        }}
                    >
                        {date
                            ? formatDate(date, 'dd/MM/yyyy')
                            : 'Chọn ngày nhận được'}
                    </Text>
                    <BaseIcon size={16} source={icCalendar} />
                </BaseTouchable>
                <Text
                    style={[
                        styles.summaryText,
                        {marginTop: 12, fontWeight: '500'},
                    ]}
                >
                    Thêm ảnh <Text style={{color: 'red'}}>*</Text>
                </Text>

                {imageUri ? ( // Display the selected image if available
                    <BaseTouchable
                        style={{
                            width: '100%',
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            Image.getSize(
                                imageUri,
                                (srcWidth, srcHeight) => {
                                    setRatioImage(srcWidth / srcHeight)

                                    setImageModalVisible(true)
                                },
                                (error) => {
                                    console.log('error:', error)
                                },
                            )
                        }}
                    >
                        <View style={{width: 191, height: 161}}>
                            <BaseImage
                                source={{uri: imageUri}}
                                style={{
                                    width: 191,
                                    height: 161,
                                    borderRadius: 12,
                                    marginTop: 4,
                                }}
                            />
                            <BaseTouchable
                                style={{
                                    position: 'absolute',
                                    top: 6,
                                    right: 2,
                                    height: 32,
                                    width: 32,
                                    backgroundColor: '#EAEAEA',
                                    borderRadius: 16,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    opacity:
                                        props.isDisabled || !editable ? 0 : 1,
                                }}
                                disabled={props.isDisabled || !editable}
                                onPress={selectImage}
                            >
                                <View>
                                    <BaseIcon
                                        size={16}
                                        source={ic_edit_profile}
                                    />
                                </View>
                            </BaseTouchable>
                        </View>
                    </BaseTouchable>
                ) : (
                    <BaseTouchable
                        style={{
                            height: 74,
                            width: 74,
                            borderRadius: 8,
                            marginTop: 4,
                            backgroundColor: Colors.backgroundColor2,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                        onPress={selectImage} // Trigger image selection on press
                    >
                        <BaseIcon size={32} source={icAddImage} />
                    </BaseTouchable>
                )}
                <VStack style={styles.addToCart}>
                    <BaseTouchable
                        style={styles.button}
                        onPress={() => {
                            props.onClose()
                        }}
                    >
                        <Text style={styles.cancelText}>Đóng</Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[
                            styles.button,
                            {
                                backgroundColor: Colors.orange,
                                opacity:
                                    props.isDisabled || !editable ? 0.5 : 1,
                            },
                        ]}
                        disabled={props.isDisabled || !editable}
                        onPress={handleConfirm}
                    >
                        <Text style={styles.confirmText}>Đồng ý</Text>
                    </BaseTouchable>
                </VStack>
            </View>
            {renderImageModal()}
            {renderSelectTimeSheet()}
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
        paddingBottom: 200,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
    },
    fullImage: {
        width: '100%',
        height: 'auto', // Maintain aspect ratio
        // Default aspect ratio, dynamically calculated for the image
        resizeMode: 'contain', // Preserve original aspect ratio and fit within the modal
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)', // Semi-transparent black background
        justifyContent: 'center',
        alignItems: 'center', // Center content horizontally and vertically
    },
    modalContent: {
        width: '90%', // Fit within 90% of screen width
        height: '90%', // Fit within 90% of screen height
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default memo(CustomerReceivedActionSheet)
