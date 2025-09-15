import React, {useState} from 'react'

import {IconVector} from '@/components'
import {Alert, HStack, Text, Toast, VStack} from 'native-base'
import {useMemo} from 'react'
import {Colors, Sizes, Spacing} from '../../constants/theme'
import {PropsAlert} from './types'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {ic_search_orange, ic_toast_error, ic_toast_success} from '@/assets'
import BaseIcon from '@/components/baseIcon/BaseIcon'

export const CONFIG_BACKGROUND = {
    success: {
        background: Colors.white,
        colorIcon: Colors.green[700],
    },
    warning: {
        background: Colors.orange[400],
        colorIcon: Colors.orange[700],
    },
    error: {
        background: Colors.red[400],
        colorIcon: Colors.red[700],
    },
    info: {
        background: Colors.blue[400],
        colorIcon: Colors.blue[700],
    },
    default: {
        background: Colors.gray[400],
        colorIcon: Colors.gray[700],
    },
}

export const CONFIG_ALERT_ICON = {
    success: {
        alertIcon: ic_toast_success,
    },
    warning: {
        alertIcon: ic_toast_error,
    },
    error: {
        alertIcon: ic_toast_error,
    },
    info: {
        alertIcon: ic_toast_error,
    },
    default: {
        alertIcon: ic_toast_error,
    },
}

const MAX_LINE = 3

const ToastRN = ({
    id,
    status,
    title,
    description,
    isClosable = true,
    ...props
}: PropsAlert) => {
    const {background, colorIcon} = useMemo(
        () =>
            CONFIG_BACKGROUND[status || 'default'] || CONFIG_BACKGROUND.default,
        [status],
    )

    const {alertIcon} = useMemo(
        () =>
            CONFIG_ALERT_ICON[status || 'default'] || CONFIG_ALERT_ICON.default,
        [status],
    )

    const [max_line, setMaxLine] = useState(MAX_LINE)

    const handlePress = () => {
        setMaxLine(undefined)
    }

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={handlePress}
            disabled={!description}
        >
            <Alert
                maxWidth="95%"
                alignSelf="center"
                status={status}
                backgroundColor={props.backgroundColor || background}
                {...props}
            >
                <HStack justifyContent="space-between" width={'100%'}>
                    {!!status && (
                        // <Alert.Icon
                        //     flex={1}
                        //     // mt="1"
                        //     marginRight={Spacing[1]}
                        //     color={colorIcon}
                        // />
                        <BaseIcon
                            source={alertIcon}
                            size={20}
                            customStyle={{marginRight: 12}}
                        />
                    )}

                    <VStack flex={1} marginRight={Spacing[1]}>
                        {!!title && (
                            <Text
                                flex={1}
                                fontSize="md"
                                fontWeight={'bold'}
                                numberOfLines={1}
                            >
                                {title}
                            </Text>
                        )}
                        {!!description && (
                            <Text
                                fontSize="xs"
                                numberOfLines={max_line}
                                flex={1}
                            >
                                {description}
                            </Text>
                        )}
                    </VStack>
                    {!!status ||
                        (props.hideDetail && (
                            <Text style={styles.txtWatch}>Xem</Text>
                        ))}
                </HStack>
            </Alert>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    txtWatch: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        color: Colors.orange,
        textDecorationLine: 'underline',
    },
})

export default ToastRN
