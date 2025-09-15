import {Colors, Radius, Shadows, Spacing, getImageSource} from '@/common'
import {Authentication} from '@/core'
import {Text} from 'native-base'
import React, {FC, memo, useEffect, useState} from 'react'
import {StyleSheet, View, ViewStyle} from 'react-native'
import FastImage from 'react-native-fast-image'

interface Props {
    style?: ViewStyle
}

const CardInfo: FC<Props> = ({style}) => {
    const [dataUser, setDataUser] = useState<any>({})

    const {name, avatarImageUrl} = dataUser || {}

    useEffect(() => {
        setDataUser(Authentication.getAuthn() || {})
    }, [])

    return (
        <View style={[styles.containerCard, style]}>
            <FastImage
                source={getImageSource(avatarImageUrl)}
                style={styles.imageAvatar}
            />
            <View style={styles.content}>
                <Text style={styles.titleName}>{name}</Text>
            </View>
        </View>
    )
}

export default memo(CardInfo)

const styles = StyleSheet.create({
    content: {flex: 1, marginLeft: Spacing[2]},
    containerCard: {
        flexDirection: 'row',
        ...Shadows[1],
        backgroundColor: 'white',
        borderColor: 'white',
        borderWidth: 1,
        borderRadius: Radius.lg,
        padding: Spacing[4],
        margin: Spacing[5],
    },
    imageAvatar: {
        height: 100,
        aspectRatio: 1,
        borderRadius: Radius.md,
    },
    // lineInfoPlus: {
    //     alignSelf: 'center',
    //     width: 1,
    //     height: '50%',
    //     backgroundColor: Colors.gray[200],
    //     marginHorizontal: Spacing[1],
    // },
    // viewTitleLine: {
    //     alignSelf: 'center',
    //     alignItems: 'center',
    // },
    // icon: {
    //     width: 20,
    //     height: 20,
    //     marginRight: Spacing[2],
    // },
    titleName: {
        fontWeight: 'bold',
        color: Colors.primary[600],
    },
})
