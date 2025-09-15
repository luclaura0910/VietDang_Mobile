import {
    Colors,
    FontSizes,
    HeightScreen,
    Radius,
    Spacing,
    WidthScreen,
    showBottomPopup,
} from '@/common'
import {useTranslation} from '@/core'
import {IRenderContentPopup} from '@/types'
import {Button, HStack, Text} from 'native-base'
import React, {FC, memo} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import PromotionComponent from './PromotionComponent'

const HeightPopup = HeightScreen * 0.7

interface Props {
    unitPrice?: number
    unitPricePromotions?: any[]
    listPromotions?: any[]
    title?: string
    productItem
}

const ListActivePromotions: FC<Props> = ({
    unitPrice,
    unitPricePromotions,
    listPromotions,
    title,
    productItem,
}) => {
    const {t} = useTranslation()

    const onPressShow = () => showBottomPopup({renderContent})

    if (!listPromotions?.length) return null

    const renderContent = ({onClosePopup}: IRenderContentPopup) => {
        return (
            <View style={styles.containerPopup}>
                <PromotionComponent
                    style={styles.marginBottom30}
                    unitPrice={unitPrice}
                    unitPricePromotions={unitPricePromotions}
                    listPromotions={listPromotions}
                    productItem={productItem}
                />
                <Button style={styles.buttonClose} onPress={onClosePopup}>
                    {t('close')}
                </Button>
            </View>
        )
    }

    return (
        <HStack style={styles.content}>
            <View style={styles.titleContent}>
                {title ? (
                    <Text>{title}</Text>
                ) : (
                    <Text>
                        {t('product.promotionPlaceholder').replace(
                            '{number}',
                            listPromotions?.length + '' || '0',
                        )}
                    </Text>
                )}
            </View>
            <TouchableOpacity style={styles.button} onPress={onPressShow}>
                <Text style={styles.textColors}>{t('product.view')}</Text>
            </TouchableOpacity>
        </HStack>
    )
}

export default memo(ListActivePromotions)

const styles = StyleSheet.create({
    content: {
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        marginVertical: Spacing[3],
        padding: Spacing[2],
    },
    titleContent: {
        flex: 1,
        paddingRight: Spacing[2],
    },
    button: {
        backgroundColor: 'blue',
        paddingHorizontal: Spacing[3],
        paddingVertical: Spacing[2],
        borderRadius: Radius.md,
    },
    textColors: {
        fontWeight: 'bold',
        color: Colors.white,
        fontSize: FontSizes['xs'],
    },
    containerPopup: {
        height: HeightPopup,
        width: WidthScreen,
    },
    buttonClose: {
        position: 'absolute',
        bottom: 0,
        left: 20,
        right: 20,
    },
    marginBottom30: {
        marginBottom: 30,
    },
})
