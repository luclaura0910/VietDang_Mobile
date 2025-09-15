import {Spacing, getImageSource} from '@/common'
import {Button, HStack, Text} from 'native-base'
import {InterfaceButtonProps} from 'native-base/lib/typescript/components/primitives/Button/types'
import React, {FC} from 'react'
import {StyleSheet, View} from 'react-native'
import FastImage from 'react-native-fast-image'

interface IButtonProps extends InterfaceButtonProps {
    title?: string
}

interface Props {
    title?: string
    content?: string
    image?: any
    buttons?: IButtonProps[]
    styleImage?: any
    [key: string]: any
}

const AlertPopup: FC<Props> = ({
    onClosePopup,
    title,
    content,
    buttons,
    image,
    styleImage,
}) => {
    const onPressButton = (index) => () => {
        onClosePopup?.()
        // @ts-ignore
        buttons?.[index]?.onPress?.()
    }

    return (
        <View>
            {!!image && (
                <FastImage
                    source={getImageSource(image)}
                    style={[styles.image, styleImage]}
                />
            )}
            {!!title && (
                <Text textAlign={'center'} bold marginBottom={'2'}>
                    {title}
                </Text>
            )}
            {!!content && (
                <Text textAlign={'center'} marginBottom={'2'}>
                    {content}
                </Text>
            )}
            <HStack>
                {!!buttons?.length &&
                    buttons?.map?.((item, index) => {
                        const {title, style, colorScheme, ...props} = item || {}
                        return (
                            <Button
                                key={index}
                                colorScheme={colorScheme}
                                style={[styles.button, style as any]}
                                {...props}
                                onPress={onPressButton(index)}
                            >
                                {title}
                            </Button>
                        )
                    })}
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    button: {flex: 1, marginHorizontal: Spacing[1]},
    image: {
        width: 50,
        height: 50,
        alignSelf: 'center',
        marginBottom: Spacing[2],
    },
})

export {AlertPopup}
