import {pickBy} from 'lodash'
import {Platform} from 'react-native'
import {
    Permission,
    RESULTS,
    checkMultiple,
    openSettings,
    requestMultiple,
} from 'react-native-permissions'

export const checkAndRequestPermission = async (
    iosPermission: Permission[] = [],
    androidPermission: Permission[] = [],
) => {
    const permissions = Platform.select({
        ios: iosPermission,
        android: androidPermission,
    }) as Permission[]
    let countPermissionGranted = 0
    await checkMultiple(permissions).then(async (result: any) => {
        const listDeny = Object.keys(
            pickBy(
                result,
                (value) => ![RESULTS.GRANTED, RESULTS.LIMITED].includes(value),
            ),
        ) as Permission[]
        countPermissionGranted = permissions.length - listDeny.length
        if (listDeny.length) {
            await requestMultiple(listDeny).then((resultDeny: any) => {
                const listAccept = Object.keys(
                    pickBy(resultDeny, (value) =>
                        [RESULTS.GRANTED, RESULTS.LIMITED].includes(value),
                    ),
                ) as Permission[]
                countPermissionGranted += listAccept.length
            })
        }
    })
    return countPermissionGranted === permissions.length
}

export const openSettingPhone = () => {
    openSettings()
}
