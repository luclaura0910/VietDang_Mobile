import {dismiss} from '@/common'
import {cloneDeep, get, isEmpty, merge} from 'lodash'
import {Button, Text} from 'native-base'
import React, {useMemo} from 'react'
import {Navigation, useTranslation} from '@/core'
import {StyleSheet, View} from 'react-native'
import AllFeature from './AllFeature'

const FeatureStack = (props) => {
    const feature = get(props, 'route.params.feature', '')
    const {t} = useTranslation()

    const AppComponent = useMemo(() => {
        const {Screen, ...PropsScreen} = AllFeature[feature] || {}
        let ScreenComp = Screen?.()
        if (typeof ScreenComp === 'object') {
            ScreenComp = ScreenComp.default
        }
        return {ScreenComp, PropsScreen}
    }, [feature])

    if (!isEmpty(AppComponent) && AppComponent.ScreenComp) {
        const {ScreenComp, PropsScreen} = AppComponent
        const optionsProps = get(PropsScreen, 'options', {})
        const options = merge(cloneDeep(optionsProps), {
            title: t(optionsProps?.title) || optionsProps?.title || '',
        })
        return (
            <Navigation
                {...props}
                {...PropsScreen}
                options={options}
                screen={ScreenComp}
            />
        )
    } else {
        return (
            <View style={styles.containerDev}>
                <Text>{t('feature.inDeveloper')}</Text>
                <Button marginTop={2} onPress={dismiss}>
                    {t('feature.goBack')}
                </Button>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    containerDev: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
})

export default FeatureStack
