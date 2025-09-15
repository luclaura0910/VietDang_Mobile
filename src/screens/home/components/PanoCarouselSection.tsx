import React, {memo, useEffect, useState} from 'react'
import {
    StyleSheet,
    View,
    Text,
    Dimensions,
    Image,
    ActivityIndicator,
    Linking,
} from 'react-native'
import {Colors, Spacing} from '@/common'
import {getMainPano, getPano} from '../helper'
import Carousel from 'react-native-snap-carousel'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {useTranslation} from 'react-i18next'

const {width: screenWidth} = Dimensions.get('window')
const ITEM_WIDTH = screenWidth - 50

const PanoCarouselSection = () => {
    const [pano, setPano] = useState([])
    const [loading, setLoading] = useState(true)
    const {t} = useTranslation()

    useEffect(() => {
        fetchPanoImages()
    }, [])

    const fetchPanoImages = async () => {
        try {
            setLoading(true)
            const result = await getPano()
            if (result.response.items?.length > 0) {
                console.log(result.response.items)
                const panoData =
                    result.response.items?.filter(
                        (item) =>
                            item.panoStatus === 'PUBLISHING' && item.visible,
                    ) || []
                setPano(panoData)
            }
        } catch (error) {
            console.error('Error fetching pano images:', error)
        } finally {
            setLoading(false)
        }
    }

    const renderItem = ({item}) => {
        if (!item) return null
        return (
            <BaseTouchable
                onPress={() => {
                    if (item.linkUrl) {
                        Linking.openURL(item.linkUrl)
                    }
                }}
                customStyle={styles.carouselItem}
            >
                <Image
                    source={{uri: item.image.url}}
                    style={styles.carouselImage}
                    resizeMode="cover"
                />
                <Text numberOfLines={2} style={styles.txtTitle}>
                    {item.name}
                </Text>
            </BaseTouchable>
        )
    }

    if (loading) {
        return (
            <View style={[styles.container, styles.loadingContainer]}>
                <ActivityIndicator size="large" color={Colors.primary[500]} />
            </View>
        )
    }

    if (pano.length === 0) {
        return null
    }

    return (
        <View style={styles.container}>
            <View style={styles.titleSection}>
                <Text style={styles.txtTitleSection}>{t('Hoạt Động')}</Text>
            </View>
            <Carousel
                data={pano}
                renderItem={renderItem}
                sliderWidth={screenWidth}
                itemWidth={ITEM_WIDTH}
                autoplay={true}
                loop={true}
                autoplayInterval={5000}
                enableMomentum={false}
                lockScrollWhileSnapping={true}
                activeSlideAlignment="center"
            />
        </View>
    )
}

const styles = StyleSheet.create({
    txtTitle: {
        marginTop: 12,
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '500',
        color: '#121212',
    },
    container: {
        backgroundColor: Colors.backgroundColor4,
        borderRadius: 16,
        marginTop: 8,
        paddingBottom: 16,
    },
    loadingContainer: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 12,
    },
    txtTitleSection: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    carouselItem: {
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: Colors.white,
        height: 222,
        padding: 12,
        width: screenWidth - 50,
        marginHorizontal: 12,
        marginLeft: 0,
    },
    carouselImage: {
        width: '100%',
        height: 144,
        borderRadius: 12,
    },
})

export default memo(PanoCarouselSection)
