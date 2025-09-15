import {imgLoudSpeaker} from '@/assets'
import {Colors, Spacing} from '@/common'
import {IconVector} from '@/components'
import {useTranslation} from '@/core'
import {Button, HStack, Text} from 'native-base'
import React, {FC, memo} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'

const PopupWarning: FC<any> = ({listName, onPressContinue, onClosePopup}) => {
    const {t} = useTranslation()

    return (
        <View>
            <FastImage source={imgLoudSpeaker} style={styles.icon} />
            <Text style={styles.text} bold>
                {t('product.havePromotion')}
            </Text>
            <Text style={styles.text}>{t('product.listPromotionApply')}</Text>
            {listName?.map?.((item: any, index: number) => {
                return <Text key={index}>{`${index + 1}) ${item}`}</Text>
            })}
            <Button style={styles.marginVertical} onPress={onPressContinue}>
                {t('continue')}
            </Button>
            <Button
                variant={'outline'}
                style={styles.marginVertical}
                onPress={onClosePopup}
            >
                <HStack>
                    <IconVector name="cart" color={Colors.primary[400]} />
                    <Text color={Colors.primary[400]}>{t('home.cart')}</Text>
                </HStack>
            </Button>
        </View>
    )
}

const styles = StyleSheet.create({
    icon: {width: 100, height: 100, alignSelf: 'center'},
    text: {textAlign: 'center', marginVertical: Spacing[2]},
    marginVertical: {marginVertical: Spacing[2]},
})

export default memo(PopupWarning)
