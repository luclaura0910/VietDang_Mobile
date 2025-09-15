import {imgUs, imgVn} from '@/assets'
import {LANGUAGE, Sizes, showPopup} from '@/common'
import {FastStore, i18n, keyFastStore, useTranslation} from '@/core'
import {Button, Switch, Text} from 'native-base'
import React, {FC} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'
import {useMMKVStorage} from 'react-native-mmkv-storage'

const NationalFlag = ({source}) => {
    return <FastImage source={source} style={styles.nationalFlag} />
}

const SwitchLanguage: FC<any> = () => {
    const [language, setLanguage] = useMMKVStorage(
        keyFastStore.language,
        FastStore,
        LANGUAGE.VI,
    )

    const onValueChange = (value) => {
        const languageChange = value ? LANGUAGE.EN : LANGUAGE.VI
        showPopup({
            renderContent: PopupWarn,
            setLanguage,
            languageChange,
        })
    }

    return (
        <View style={styles.container}>
            <NationalFlag source={imgVn} />
            <Switch
                onValueChange={onValueChange}
                isChecked={language === LANGUAGE.EN}
                marginRight={2}
                colorScheme={'emerald'}
            />
            <NationalFlag source={imgUs} />
        </View>
    )
}

const PopupWarn: any = ({onClosePopup, setLanguage, languageChange}) => {
    const {t} = useTranslation()

    const changeLanguage = () => {
        setLanguage(languageChange)
        FastStore.setString(keyFastStore.language, languageChange)
        i18n.changeLanguage(languageChange)
        onClosePopup?.()
    }

    return (
        <>
            <Text marginBottom={'1'}>
                {t('setting.changeLanguageQuestion')}
            </Text>
            <View style={styles.content}>
                <Button width={'20'} onPress={changeLanguage}>
                    {t('agree')}
                </Button>
                <Button width={'20'} onPress={onClosePopup}>
                    {t('cancel')}
                </Button>
            </View>
        </>
    )
}

export default SwitchLanguage

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    container: {flexDirection: 'row', alignItems: 'center'},
    nationalFlag: {
        width: Sizes[8],
        height: Sizes[5],
        marginRight: 2,
    },
})
