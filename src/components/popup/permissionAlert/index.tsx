import {Spacing, openSettingPhone} from '@/common'
import {IRenderContentPopup} from '@/types'
import {Button, HStack, Text, View} from 'native-base'
import React, {FC, memo} from 'react'
import {StyleSheet} from 'react-native'

const PermissionAlertTemp: FC<IRenderContentPopup> = ({onClosePopup}) => {
    const onPressConfirm = () => {
        openSettingPhone()
        onClosePopup?.()
    }

    return (
        <View>
            <Text textAlign={'center'}>
                Bạn cần vào setting cấp quyền để sử dụng tiếp
            </Text>
            <HStack>
                <Button style={styles.button} onPress={onPressConfirm}>
                    Thêm quyền
                </Button>
                <Button style={styles.button} onPress={onClosePopup}>
                    Hủy
                </Button>
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    button: {flex: 1, marginHorizontal: Spacing[1]},
})

export const PermissionAlertPopup = memo(PermissionAlertTemp)
