import {imgLogoStraumann} from '@/assets'
import {Colors} from '@/common'
import {FastImageAutoHeight} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Pano} from '@/types/pano.interface'
import React from 'react'
import {Text, StyleSheet, View, Image} from 'react-native'

interface FavoriteBrandItemProps {
    onPress?(): void
    title?: string
    logo?: string
}

const FavoriteBrandItem = (props: FavoriteBrandItemProps) => {
    const {logo = imgLogoStraumann, onPress} = props
    return (
        <BaseTouchable
            customStyle={styles.container}
            onPress={onPress}
        >
            <View style={styles.brand}>
                <FastImageAutoHeight source={logo} style={styles.logoBrand} />
            </View>
        </BaseTouchable>
    )
}
const styles = StyleSheet.create({
    container: {
        marginRight: 15,
        width: 148,
        height: 52,
    },
    brand: {
        width: 148,
        height: 52,
        justifyContent: 'center',
        alignItems: 'center',
        
    },
    logoBrand: {
        width: 148,
        borderWidth: 1,
        borderRadius: 12,
        borderColor: Colors.backgroundColor2,
        height: 50,
        resizeMode: 'cover'
    },
})
export default FavoriteBrandItem
