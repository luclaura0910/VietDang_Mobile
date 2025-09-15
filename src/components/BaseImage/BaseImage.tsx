import { logoVD } from '@/assets'
import {getImageSource} from '@/common'
import {FastStore, keyFastStore} from '@/core'
import React, {FC, memo, useEffect, useMemo, useState} from 'react'
import {ActivityIndicator, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import FastImage, {FastImageProps, ImageStyle} from 'react-native-fast-image'

interface Props {
    source: any
    style?: ViewStyle | TextStyle | ImageStyle
    size?: number | "small" | "large" | undefined
    defaultImageUrl?: string
}

const BaseImage: FC<FastImageProps | Props> = memo((props: any) => {
    const [loading, setLoading] = useState(true)
    const defaultImage = FastStore.getCacheItem(keyFastStore.defaultImage)
    const defaultImageUrl = props?.defaultImageUrl ?? defaultImage?.find((item) => item.type === "LOGO")?.url ?? ''
    const [img, setImg] = useState({uri: props?.defaultImageUrl })
    const [isShowDefault, setIsShowDefault] = useState(false)

    const source = useMemo(() => {
        return getImageSource(props?.source, img)
    }, [props?.source, img])
    
    useEffect(() => {
        const timer = setTimeout(() => {
          if (loading) {
            setImg(logoVD)
            setLoading(false);
          }
        }, 5000);
    
        return () => clearTimeout(timer);
      }, [loading]);

    return (
        <>
            <FastImage
                {...props}
                source={isShowDefault ? getImageSource({uri: defaultImageUrl}): source }
                onLoadStart={() => {
                    setLoading(true)
                }}
                onLoadEnd={() => {
                    setLoading(false)
                }}
                onError={() => {
                    setIsShowDefault(true)
                }}
            />
            {loading && (
                <ActivityIndicator
                    color={'#1BB1E6'}
                    size={props?.size ?? 'large'}
                    style={[styles.loading, props?.style ?? {}, props?.loadingStyle]}
                />
            )}
        </>
    )
})

const styles = StyleSheet.create({
    loading: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
})

export {BaseImage}
