import {Colors} from '@/common'
import {BaseImage} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {Text, StyleSheet} from 'react-native'

interface ActivityItemCardProps {
    key?: number
    onPress?(): void
    image?: string
    date?: string
    title?: string
}

const ActivityItemCard = (props: ActivityItemCardProps) => {
    const {
        image = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREMxHx08APQ5I2LGeYjvdF6IClBsCHLlvBBQ&s',
        onPress,
        date = '12-01-2024',
        title = 'Tái tạo và xử lý biến chứng trong implant',
    } = props
    return (
        <BaseTouchable
            key={props.key}
            customStyle={[styles.container]}
            onPress={onPress}
        >
            <BaseImage source={{uri: image}} style={styles.imgCard} />
            <Text style={styles.txtDate}>{date}</Text>
            <Text numberOfLines={1} style={styles.txtTitle}>{title}</Text>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        width: 331,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
        backgroundColor: Colors.white,
        marginRight: 16,
    },
    imgCard: {
        height: 144,
        width: '100%',
        borderRadius: 12,
    },
    txtDate: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
        marginTop: 12,
        color: Colors.text2
    },
    txtTitle: {
        fontSize: 14,
        fontWeight: '500', 
        lineHeight: 21,
        marginTop: 4,
        color: Colors.text3
    }
})
export default ActivityItemCard
