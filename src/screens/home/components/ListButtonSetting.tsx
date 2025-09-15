import {startFeature} from '@/common'
import {SelectionItem} from '@/components'
import {useTranslation} from '@/core'
import React, {FC, memo} from 'react'

const ListButtonSetting: FC = () => {
    const {t} = useTranslation()

    const LIST_BUTTON = [
        {
            title: t('home.loginInfo'),
            screen: 'LoginInfo',
        },
        {
            title: t('home.generalInfo'),
            screen: 'GeneralInfo',
        },
        {
            title: t('home.helpCenter'),
            screen: 'HelpCenter',
        },
        {
            title: t('home.generalSetting'),
            screen: 'GeneralSettings',
        },
    ]

    const startScreen = (screen) => () => {
        startFeature({
            feature: 'Setting',
            params: {screen},
        })
    }

    return (
        <>
            {LIST_BUTTON.map(({title, screen}) => {
                return (
                    <SelectionItem
                        key={`button_${screen}`}
                        style={styles.selectItem}
                        title={title}
                        onPress={startScreen(screen)}
                    />
                )
            })}
        </>
    )
}

const styles = {
    selectItem: {backgroundColor: 'white'},
}

export default memo(ListButtonSetting)
