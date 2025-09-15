import {checkAndRequestPermission, showPopup} from '@/common'
import {PermissionAlertPopup} from '@/components'
import {useTranslation} from '@/core'
import {IRenderContentPopup} from '@/types'
import {isEmpty} from 'lodash'
import {Button} from 'native-base'
import React, {FC, memo} from 'react'
import {launchImageLibrary} from 'react-native-image-picker'
import {PERMISSIONS} from 'react-native-permissions'

const PopupSelectedImage: FC<IRenderContentPopup> = ({
    onClosePopup,
    onImageSelected,
}) => {
    const {t} = useTranslation()
    const onPressSelectedLocal = async () => {
        const isGranted = await checkAndRequestPermission(
            [PERMISSIONS.IOS.PHOTO_LIBRARY],
            [PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE],
        )
        isGranted ? openDocument() : showDenyPermission()
    }

    const showDenyPermission = () => {
        showPopup({renderContent: PermissionAlertPopup})
    }

    const openDocument = () => {
        launchImageLibrary({mediaType: 'photo', selectionLimit: 1})
            .then(openImageLocal)
            .catch(onClosePopup)
    }

    const openImageLocal = ({assets: [image]}: any) => {
        !isEmpty(image) && onImageSelected?.(image)
        onClosePopup?.()
    }

    return (
        <>
            <Button
                onPress={onPressSelectedLocal}
                colorScheme={'blue'}
                borderRadius={'xl'}
            >
                {t('sampleCart.selectImageLibrary')}
            </Button>
        </>
    )
}

export default memo(PopupSelectedImage)
