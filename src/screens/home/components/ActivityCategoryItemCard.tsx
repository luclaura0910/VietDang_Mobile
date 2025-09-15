import {imgActivityCategoryItem} from '@/assets'
import { Colors } from '@/common'
import {BaseImage} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Dimensions, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

interface ActivityCategoryItemCardProps {
    imageBackground?: string
    title?: string
    onPress?(): void
    customStyle?: StyleProp<ViewStyle>;
    item: any
}
const {width: screenWidth} = Dimensions.get('window');
const ActivityCategoryItemCard = (props: ActivityCategoryItemCardProps) => {
    const {
        imageBackground = imgActivityCategoryItem,
        onPress,
        item,
        customStyle
    } = props
    return (
        <BaseTouchable customStyle={[styles.container, customStyle]} onPress={onPress}>
            <BaseImage
                source={imageBackground}
                style={styles.imgActivityCategoryItem}
            />
            <LinearGradient
                colors={[
                    'rgba(200, 200, 200, 0.6)', // Màu xám đậm hơn với độ trong suốt 60%
                    'rgba(200, 200, 200, 0.8)', // Màu xám đậm hơn với độ trong suốt 80%
                    'rgba(200, 200, 200, 1)', // Màu xám đậm hơn hoàn toàn không trong suốt
                ]}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.subTitle}
            >
                <Text style={styles.txtTitle}>{item?.title}</Text>
            </LinearGradient>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        width: (screenWidth-48)/3,
        height: 180,
        borderRadius: 12,
        paddingHorizontal: 12,
        marginRight: 12,
    },
    imgActivityCategoryItem: {
        width: (screenWidth-48)/3,
        height: 180,
        borderRadius: 12,
    },
    subTitle: {
        alignItems: 'center',
        width: (screenWidth-48)/3,
        borderRadius: 12,
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: 0,
        borderWidth: 1,
        borderColor: 'white',
    },
    txtTitle: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '600',
        color: Colors.text3,
    },
})
export default ActivityCategoryItemCard
