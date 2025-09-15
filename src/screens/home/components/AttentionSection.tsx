import {imgAllCategory} from '@/assets'
import {
    Colors,
    Radius,
    Spacing,
    WidthScreen,
    getImageSource,
    startFeature,
} from '@/common'
import {IconText, IconVector, Line, ParallaxHorizontal} from '@/components'
import {CategoryRealm, useTranslation} from '@/core'
import {Input, ScrollView} from 'native-base'
import React, {memo, useCallback, useEffect, useMemo, useState} from 'react'
import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import FastImage from 'react-native-fast-image'
import {TYPE_PROMOTION, getDisplayGroup, getMainPano} from '../helper'

const PAGE_HEIGHT = WidthScreen * 0.6

const ID_DEFAULT = -1

const AttentionSection = () => {
    const [displayGroup, setDisplayGroup] = useState<any>([])
    const [listMainPano, setListMainPano] = useState<any>([1])
    const {t} = useTranslation()

    const ALL_CATEGORY = useMemo(
        () => ({
            id: ID_DEFAULT,
            name: t('home.category'),
            avatarImage: {
                url: imgAllCategory,
            },
        }),
        [],
    )

    useEffect(() => {
        getDisplayGroup((displayGroup) => {
            displayGroup.unshift(ALL_CATEGORY)
            setDisplayGroup(displayGroup)
        })
        getMainPano().then((listMainPano) => {
            setListMainPano(listMainPano)
        })
    }, [])

    const gotoProductScreen = ({
        nameScreen = 'ListProduct',
        title,
        ...props
    }: any) => {
        startFeature({
            feature: 'Product',
            params: {
                title,
                screen: nameScreen,
                ...props,
            },
        })
    }

    const onPressInput = useCallback(() => {
        gotoProductScreen({nameScreen: 'SearchProduct'})
    }, [])

    const onPressCategory = useCallback((item: CategoryRealm) => {
        if (item.id === ID_DEFAULT) gotoProductScreen({nameScreen: 'Category'})
        else {
            gotoProductScreen({
                title: item.name,
                displayGroupId: item.id,
            })
        }
    }, [])

    const onPressPano = useCallback((item) => {
        const {linkUrl} = item || {}

        if (item?.panoType?.code === TYPE_PROMOTION.LINK && linkUrl) {
            Linking.canOpenURL(linkUrl)
                .then(() => Linking.openURL(linkUrl))
                .catch(() => {})
        }
    }, [])

    const renderAttention = ({item}) => {
        return <PanoItem item={item} onPressPano={onPressPano} />
    }

    const renderCategory = useCallback((item: CategoryRealm, index) => {
        return (
            <DisplayGroupItem
                key={`display_${index}`}
                index={index}
                item={item}
                onPressCategory={onPressCategory}
            />
        )
    }, [])


    return (
        <>
            {/* <ActivityItemCard /> */}
            <TouchableOpacity onPress={onPressInput} activeOpacity={0.8}>
                <Input
                    pointerEvents="none"
                    variant="filled"
                    placeholder={t('home.placeHolderSearch')}
                    marginLeft={Spacing[1]}
                    marginRight={Spacing[1]}
                    InputLeftElement={IconLeftInput}
                    editable={false}
                />
            </TouchableOpacity>
            {!!listMainPano?.length && (
                <ParallaxHorizontal
                    data={listMainPano}
                    width={WidthScreen}
                    height={PAGE_HEIGHT}
                    autoPlay={true}
                    pagingEnabled={true}
                    snapEnabled={true}
                    renderItem={renderAttention}
                    enableProgress={false}
                    style={styles.carousel}
                />
            )}
            <ScrollView
                horizontal
                bounces={false}
                style={styles.viewCategory}
                showsHorizontalScrollIndicator={false}
            >
                {displayGroup?.map?.(renderCategory)}
            </ScrollView>
            <Line.Horizontal height={10} backgroundColor={Colors.gray[100]} />
        </>
    )
}

const PanoItem = memo<any>(({item, onPressPano}) => {
    const onPress = () => {
        onPressPano(item)
    }

    return (
        <TouchableOpacity onPress={onPress} style={styles.attentionView}>
            <FastImage
                source={getImageSource(item?.image?.url)}
                style={styles.imageAttention}
            />
        </TouchableOpacity>
    )
})

const DisplayGroupItem = memo<any>(({item, onPressCategory}) => {
    const onPress = () => {
        onPressCategory?.(item)
    }

    return (
        <TouchableOpacity style={styles.displayGroupView} onPress={onPress}>
            <IconText
                styleImage={styles.imageCategory}
                text={item.name}
                image={item.avatarImage?.url}
            />
        </TouchableOpacity>
    )
})

const IconLeftInput = (
    <IconVector
        name="search"
        type="FontAwesome"
        size={20}
        style={{marginLeft: Spacing[1]}}
    />
)

export default memo(AttentionSection)

const styles = StyleSheet.create({
    carousel: {
        marginTop: -5,
        marginBottom: -20,
    },
    viewCategory: {
        marginHorizontal: Spacing[2],
        flexDirection: 'row',
    },
    imageCategory: {
        width: 30,
        height: 30,
    },
    imageAttention: {
        width: WidthScreen,
        height: PAGE_HEIGHT,
        borderRadius: Radius['3xl'],
    },
    displayGroupView: {
        marginHorizontal: Spacing[2],
        marginTop: Spacing[3],
    },
    attentionView: {
        height: PAGE_HEIGHT,
    },
})
