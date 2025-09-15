import {imgBio} from '@/assets'
import {
    Colors,
    DATE_FORMAT,
    Radius,
    Spacing,
    formatDate,
    getImageSource,
    showPopup,
} from '@/common'
import {AlertPopup, IconVector, SampleTabBar} from '@/components'
import {useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {HStack, Text, View} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {StyleSheet} from 'react-native'
import FastImage from 'react-native-fast-image'
import {SceneMap, TabView} from 'react-native-tab-view'
import {CartItemV2, SummaryTotal} from '../cart/components'
import {useSampleCartDetail} from './hooks'

const PRODUCT = 'PRODUCT'
const INFO = 'INFO'

const InfoComp = ({title, rightComp}) => {
    return (
        <HStack style={styles.viewInfo}>
            <Text style={styles.infoLeft}>{title}</Text>
            <View style={styles.infoRight}>{rightComp}</View>
        </HStack>
    )
}

const DetailSampleCart: FC<INavigatorProps> = (props) => {
    const [index, setIndex] = useState(0)
    const {
        cartItems,
        isMy,
        cartSample,
        onDeleteSampleCart,
        updateQuantityCloud,
        totalAmount,
    } = useSampleCartDetail(props)
    const {t} = useTranslation()
    const {navigator} = props || {}

    const {
        description,
        avatarImage,
        remindDate,
        totalCartItem = 0,
    } = cartSample || {}

    const headerRight = () => (
        <IconVector
            style={styles.iconTop}
            type="AntDesign"
            name="delete"
            color={Colors.gray[400]}
            onPress={onPressDelete}
        />
    )

    useEffect(() => {
        if (!isMy) return
        navigator?.setOptions?.({
            headerRight,
            headerTitle: () => (
                <Text style={styles.titleStyle}>{cartSample.name}</Text>
            ),
        })
    }, [])

    const routes = useMemo(
        () => [
            {key: PRODUCT, title: t('product')},
            {key: INFO, title: t('managerSetting.info')},
        ],
        [],
    )

    const onPressDelete = useCallback(() => {
        showPopup({
            renderContent: ({onClosePopup}) => {
                return (
                    <AlertPopup
                        title={t('sampleCart.deleteSampleCartTitle')}
                        image={imgBio}
                        content={t('sampleCart.deleteSampleCartContent')}
                        buttons={[
                            {
                                title: t('agree'),
                                onPress: () => {
                                    onDeleteSampleCart().then(() => {
                                        navigator?.pop?.()
                                    })
                                    onClosePopup?.()
                                },
                            },
                            {
                                title: t('cancel'),
                                onPress: onClosePopup,
                            },
                        ]}
                    />
                )
            },
        })
    }, [])

    const keyExtractor = useCallback((item) => `Cart_${item.cartItemId}`, [])

    const onChangeQuantity = useCallback(({cartItemId, quantity}) => {
        updateQuantityCloud?.(cartItemId, quantity)
    }, [])

    const renderItem = useCallback(({item}) => {
        return (
            <CartItemV2
                cartItem={item}
                typeScreen={isMy ? 'update' : 'view'}
                onChangeQuantity={onChangeQuantity}
            />
        )
    }, [])

    const renderProduct = useCallback(() => {
        return (
            <FlashList
                contentContainerStyle={styles.container}
                bounces={false}
                data={cartItems}
                showsVerticalScrollIndicator={false}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                estimatedItemSize={100}
            />
        )
    }, [cartItems])

    const renderDescription = useCallback(() => {
        return description ? (
            <>
                <Text>{t('sampleCart.note')}</Text>
                <Text>{description}</Text>
            </>
        ) : null
    }, [description])

    const renderRemindDate = useCallback(() => {
        const date = remindDate ? formatDate(remindDate, DATE_FORMAT.long) : ''
        return date ? (
            <InfoComp
                title={t('sampleCart.alertDay')}
                rightComp={
                    !!date && (
                        <HStack>
                            <IconVector name={'calendar'} />
                            <Text>{date}</Text>
                        </HStack>
                    )
                }
            />
        ) : null
    }, [remindDate])

    const renderInfo = useCallback(() => {
        return (
            <View style={{backgroundColor: Colors.white, padding: Spacing[4]}}>
                {renderDescription()}
                {renderRemindDate()}
                <Text>{t('sampleCart.themeImage')}</Text>
                <FastImage
                    source={getImageSource(avatarImage)}
                    style={styles.image}
                />
            </View>
        )
    }, [description])

    const renderScene = SceneMap({
        [PRODUCT]: renderProduct,
        [INFO]: renderInfo,
    })

    return (
        <>
            <TabView
                style={styles.tabView}
                navigationState={{index, routes}}
                onIndexChange={setIndex}
                renderScene={renderScene}
                renderTabBar={SampleTabBar}
                lazy={true}
            />
            <SummaryTotal
                titleButton={t('continue')}
                totalAmount={totalAmount}
                totalCartItem={totalCartItem}
            />
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing[5],
    },
    tabView: {
        flex: 1,
    },
    image: {
        height: 100,
        aspectRatio: 176 / 100,
        borderRadius: Radius['2xl'],
    },
    viewInfo: {marginVertical: Spacing[2]},
    infoLeft: {flex: 0.4},
    infoRight: {flex: 0.6},
    iconTop: {marginRight: Spacing[2]},
    titleStyle: {fontSize: 16, fontWeight: 'bold', color: Colors.primary[500]},
})

export default memo(DetailSampleCart)
