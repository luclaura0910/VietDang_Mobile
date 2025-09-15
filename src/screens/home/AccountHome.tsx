import {Spacing} from '@/common'
import {Button} from 'native-base'
import React, {memo, useCallback} from 'react'
import {StyleSheet} from 'react-native'
import {FlashList} from '@shopify/flash-list'
import {Authentication, useTranslation} from '@/core'
import {VersionApp} from '@/components'
import {CardInfo, ListButtonSetting, ListFeature} from './components'

const LIST_ITEM = [CardInfo, ListButtonSetting, ListFeature]

const AccountHome = () => {
    const keyExtractor = useCallback((_, index) => `section_${index}`, [])
    const {t} = useTranslation()

    const renderItem = ({item: Component}) => {
        return <Component />
    }

    const renderFooter = () => {
        return (
            <>
                <VersionApp />
                <Button
                    style={styles.buttonLogout}
                    onPress={Authentication.logout}
                >
                    {t('logout')}
                </Button>
            </>
        )
    }

    return (
        <FlashList
            data={LIST_ITEM}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ListFooterComponent={renderFooter}
            showsVerticalScrollIndicator={false}
            bounces={false}
            estimatedItemSize={100}
        />
    )
}

export default memo(AccountHome)

const styles = StyleSheet.create({
    buttonLogout: {
        marginVertical: Spacing[40],
        alignSelf: 'center',
        width: '50%',
    },
})
