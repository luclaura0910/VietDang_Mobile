import React from 'react'
import {View, Text, StyleSheet} from 'react-native'
import {Actionsheet} from 'native-base'
import {BaseImage, QuantityButton} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_close_modal} from '@/assets'
import {Colors, formatCurrency, showToast} from '@/common'
import {useTranslation} from 'react-i18next'
import {cartActions} from '@/ducks'
import {useDispatch} from 'react-redux'

interface ModalAddCartProps {
    isOpen: boolean
    onClose(): void
    params: any
}

const data = [
    {
        id: 1,
        value: Colors.blue,
    },
    {
        id: 2,
        value: Colors.green1,
    },
    {
        id: 3,
        value: Colors.black2,
    },
    {
        id: 4,
        value: Colors.white2,
    },
]

const ModalDatePicker = (props: ModalAddCartProps) => {
    const {isOpen, onClose, params} = props
    const dispatch = useDispatch()
    const {t} = useTranslation()

    const showError = ({error_message}) => {
        showToast({
            status: 'error',
            description: error_message || t('errNetwork'),
        })
    }

    const addToStore = (total) => {
        showToast({
            status: 'success',
            description: t('product.addItemToCartSuccess'),
        })
        dispatch(cartActions.updateTotal(total))
        onClose()
    }
    const onPressAdd = () => {
        // addProductToCart()
        //     .then((total) => addToStore(total))
        //     .catch(showError)
    }
    return (
        <View>
            <Actionsheet isOpen={isOpen} onClose={onClose}>
                <Actionsheet.Content>
                    <View style={styles.informationModal}>
                        <BaseImage
                            source={{
                                uri: '',
                            }}
                            style={styles.imgProductModal}
                        />
                        <BaseTouchable onPress={onClose}>
                            <BaseIcon source={ic_close_modal} size={20} />
                        </BaseTouchable>
                    </View>
                    <View style={styles.count}>
                        <Text style={styles.txtCount} numberOfLines={1}>
                            Số lượng
                        </Text>
                        <QuantityButton value={1} max={1 || 9999} />
                    </View>
                    <View style={styles.priceModal}>
                        <View style={styles.nameAndPriceModal}>
                            <Text style={styles.txtNameModal} numberOfLines={1}>
                                Tạm tính
                            </Text>
                            <Text style={styles.txtPriceModal}>1</Text>
                        </View>
                        <BaseTouchable
                            onPress={() => {
                                onPressAdd()
                            }}
                            customStyle={styles.btnAddToCartModal}
                        >
                            <Text style={styles.txtAddCartModal}>
                                Thêm vào giỏ hàng
                            </Text>
                        </BaseTouchable>
                    </View>
                </Actionsheet.Content>
            </Actionsheet>
        </View>
    )
}

const styles = StyleSheet.create({
    informationModal: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingBottom: 30,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
    },
    priceModal: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingTop: 30,
    },
    imgProductModal: {
        width: 70,
        height: 70,
        borderRadius: 4,
    },
    nameAndPrice: {
        flex: 1,
        marginLeft: 12,
    },
    nameAndPriceModal: {
        flex: 1,
    },
    txtNameModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 9,
    },
    txtPriceModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: Colors.orange,
        marginTop: 4,
    },
    txtColor: {
        marginLeft: 12,
        alignSelf: 'flex-start',
        marginTop: 31.5,
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    count: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        marginTop: 35.5,
        paddingBottom: 34,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor2,
        justifyContent: 'space-between',
    },
    txtCount: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    txtAddCartModal: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
        color: Colors.white,
    },
    btnAddToCartModal: {
        backgroundColor: Colors.orange,
        paddingHorizontal: 24,
        paddingVertical: 12.5,
        borderRadius: 12,
    },
})

export default ModalDatePicker
