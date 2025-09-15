import {
    imgAnalytics,
    imgHistory,
    imgInsurance,
    imgNote,
    imgProductReturn,
    imgQuoteRequest,
    imgSampleShoppingCart,
    imgTracking,
    imgWatched,
} from '@/assets'
import {
    Colors,
    Radius,
    Sizes,
    Spacing,
    getImageSource,
    startFeature,
} from '@/common'
import {IconText} from '@/components'
import {useTranslation} from '@/core'
import {CODE_PAGE_CONTENTS} from '@/screens/extraInfo/utils'
import {ORDER_STATUS, TYPE_HISTORY} from '@/screens/managerSetting/types'
import {useNavigation} from '@react-navigation/native'
import {FlashList} from '@shopify/flash-list'
import {Text} from 'native-base'
import React, {FC, memo, useCallback} from 'react'
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native'
import {IFeature} from '../types'

const widthItem = Dimensions.get('screen').width / 4 - 16

const ListFeature: FC = () => {
    const keyExtractor = useCallback(
        (item, index) => `feature_${index}_${item.id}`,
        [],
    )

    const {t} = useTranslation()

    const ListShow = [
        {
            id: 1,
            title: t('home.careAbout'),
            listFeature: [
                {
                    id: 1,
                    title: t('home.watched'),
                    icon: imgWatched,
                    feature: 'Product',
                    params: {screen: 'Watched'},
                },
            ],
        },
        {
            id: 2,
            title: t('home.function'),
            listFeature: [
                {
                    id: 1,
                    title: t('home.waitPriceReport'),
                    icon: imgTracking,
                    feature: 'ManagerSetting',
                    params: {
                        screen: 'Quotation',
                        orderStatus: ORDER_STATUS.ChoBaoGia,
                    },
                },
                {
                    id: 2,
                    title: t('home.havePriceReport'),
                    icon: imgQuoteRequest,
                    feature: 'ManagerSetting',
                    params: {
                        screen: 'Quotation',
                        orderStatus: ORDER_STATUS.All,
                    },
                },
                {
                    id: 3,
                    title: t('home.statusOrder'),
                    icon: imgNote,
                    feature: 'ManagerSetting',
                    params: {screen: 'History', type: TYPE_HISTORY.InProgress},
                    isInHome: true,
                },
                {
                    id: 4,
                    title: t('home.historyOrder'),
                    icon: imgHistory,
                    feature: 'ManagerSetting',
                    params: {screen: 'History', type: TYPE_HISTORY.Done},
                },
                {
                    id: 5,
                    title: t('home.reportDebt'),
                    icon: imgAnalytics,
                    feature: 'Report',
                },
                {
                    id: 6,
                    title: t('home.sampleShoppingCart'),
                    icon: imgSampleShoppingCart,
                    feature: 'SampleShoppingCart',
                },
            ],
        },
        {
            id: 3,
            title: t('home.additionInfo'),
            listFeature: [
                {
                    id: 1,
                    title: t('home.insurance'),
                    icon: imgInsurance,
                    feature: 'ExtraInfo',
                    params: {code: CODE_PAGE_CONTENTS.WARRANTY},
                },
                {
                    id: 2,
                    title: t('home.returnRefund'),
                    icon: imgProductReturn,
                    feature: 'ExtraInfo',
                    params: {code: CODE_PAGE_CONTENTS.REFUND},
                },
            ],
        },
    ]

    const renderItem = ({item}) => {
        return (
            <FeatureButton
                icon={item.icon}
                title={item.title}
                feature={item.feature}
                params={item.params}
                isInHome={item.isInHome}
            />
        )
    }

    return (
        <>
            {ListShow.map((item) => {
                return (
                    <View key={`list_${item.id}`} style={styles.container}>
                        <Text style={styles.title}>{item.title}</Text>
                        <FlashList
                            data={item.listFeature as any}
                            numColumns={4}
                            renderItem={renderItem}
                            keyExtractor={keyExtractor}
                            estimatedItemSize={50}
                        />
                    </View>
                )
            })}
        </>
    )
}

const FeatureButton = ({icon, title, feature, params, isInHome}: IFeature) => {
    const {navigate} = useNavigation<any>()
    const onPress = () => {
        isInHome ? navigate(feature) : startFeature({feature, params})
    }

    return (
        <TouchableOpacity style={styles.buttonFeature} onPress={onPress}>
            <IconText
                styleViewImage={styles.viewIconFeature}
                styleImage={styles.iconFeature}
                image={getImageSource(icon)}
                text={title}
                styleText={styles.textFeature}
            />
        </TouchableOpacity>
    )
}

export default memo(ListFeature)

const styles = StyleSheet.create({
    title: {
        fontWeight: 'bold',
        marginVertical: Spacing[1],
    },
    buttonFeature: {width: widthItem, marginHorizontal: Spacing[1]},
    viewIconFeature: {
        borderWidth: 1,
        borderRadius: Radius['2xl'],
        borderColor: Colors.gray[200],
        padding: Spacing[2],
    },
    textFeature: {flexWrap: 'wrap'},
    iconFeature: {width: Sizes[10], height: Sizes[10]},
    container: {
        flex: 1,
        minHeight: 50,
        backgroundColor: Colors.white,
        marginVertical: Spacing[2],
        padding: Spacing[2],
    },
})
