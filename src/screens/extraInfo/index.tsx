import {Spacing} from '@/common'
import {INavigatorProps} from '@/types'
import {ScrollView, Text} from 'native-base'
import React, {FC, memo} from 'react'
import {StyleSheet} from 'react-native'
import {useExtraInfo} from './hooks'
import {HTMLView} from '@/components'
import {useTranslation} from '@/core'

const ExtraInfo: FC<INavigatorProps> = ({params}) => {
    const {description} = useExtraInfo(params)
    const {t} = useTranslation()
    return (
        <ScrollView style={styles.container}>
            {description ? (
                <HTMLView source={{html: description}} />
            ) : (
                <Text>{t('extraInfo.noInfo')}</Text>
            )}
        </ScrollView>
    )
}

export default memo(ExtraInfo)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: Spacing[2],
    },
})
